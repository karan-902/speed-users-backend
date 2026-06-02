import { prisma } from "../../../lib/prisma";
import { cartItemSelectObj } from "../../constants/select.constants";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { checkoutExpiredAt, now } from "../../utils";

import { EMPTY_CART_ERROR } from "./checkout.constants";
import {
    ICreateCheckoutSession,
    ICreateCheckoutSessionResponseData,
} from "./checkout.types";
import { CheckoutUtilities } from "./checkout.utitlities";

export class CheckoutServices {
    private static async validateUserCart(user_id: string) {
        const cart = await prisma.cart_items.findFirst({
            where: { user_id },
        });

        if (!cart) {
            throw new BadRequestExpection(404, EMPTY_CART_ERROR);
        }
        return cart;
    }

    private static async getValidatedAddress(
        address_id: string,
        user_id: string,
    ) {
        const address = await prisma.address.findFirst({
            where: { id: address_id, user_id },
        });

        if (address) {
            return CheckoutUtilities.buildAddressResponse(address);
        }
    }

    static async createCheckoutSession(
        payload: ICreateCheckoutSession,
    ): Promise<ICreateCheckoutSessionResponseData | undefined> {
        try {
            const userId = payload.user_id;
            await this.validateUserCart(payload.user_id);
            const addressSnapshot = await this.getValidatedAddress(
                payload.address_id,
                userId,
            );

            const [rawTotal, cartItems] = await prisma.$transaction([
                prisma.$queryRaw<[{ grand_total: number }]>`
               SELECT SUM(ci.quantity * p.price) AS grand_total
              FROM cart_items ci 
            JOIN products p ON p.id = ci.product_id
              WHERE ci.user_id = ${userId};`,
                prisma.cart_items.findMany({
                    where: { user_id: userId },
                    select: cartItemSelectObj,
                }),
            ]);

            const grandTotal = Number(rawTotal[0]?.grand_total || 0);
            const createdCheckoutSession =
                await prisma.checkout_sessions.create({
                    data: {
                        user_id: userId,
                        items: {
                            create: cartItems.map((item) => ({
                                product_id: item.products.id,
                                name: item.products.name,
                                price: item.products.price,
                                quantity: item.quantity,
                            })),
                        },
                        total_amount: grandTotal,
                        final_amount: grandTotal,
                        payment_method: payload.payment_method,
                        address_id: String(addressSnapshot?.id),
                        address_snapshot: {
                            create: {
                                full_name: String(addressSnapshot?.full_name),
                                phone: BigInt(Number(addressSnapshot?.phone)),
                                address_line: String(
                                    addressSnapshot?.address_line,
                                ),
                                city: String(addressSnapshot?.city),
                                state: String(addressSnapshot?.state),
                                pincode: Number(addressSnapshot?.pincode),
                                country: String(addressSnapshot?.country),
                            },
                        },
                        created_at: now(),
                        updated_at: now(),
                        expires_at: checkoutExpiredAt(),
                    },
                });

            return createdCheckoutSession;
        } catch (error) {
            console.error(error);
        }
    }
}
