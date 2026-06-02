import { prisma } from "../../../lib/prisma";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { now, stripe } from "../../utils";
import Stripe from "stripe";
import {
    CHECKOUT_SESSION_EXPIRED,
    CHECKOUT_SESSION_NOT_ACTIVE,
    CHECKOUT_SESSION_NOT_FOUND,
    ORDERS_NOT_FOUND,
} from "./orders.constants";
import { ICreateOrder, IOrdersPageData } from "./orders.types";
import { ordersSelectObj } from "../../constants/select.constants";
import { webHookStripeKey } from "../../configuration/env.configuration";

export default class OrderServices {
    static async placeOrder(session: ICreateOrder) {
        const createOrder = await prisma.$transaction(async (tx) => {
            const { items } = session;
            const productIds = items.map((item) => item.product_id);
            const products = await tx.products.findMany({
                where: { id: { in: productIds } },
                select: { id: true, name: true, stock: true },
            });
            for (const item of items) {
                const product = products.find((p) => p.id === item.product_id);
                if (!product || product.stock < item.quantity) {
                    throw new BadRequestExpection(
                        400,
                        `${item.name} is out of stock`,
                    );
                }
            }

            const orderEntry = await tx.orders.create({
                data: {
                    user_id: session.user_id,
                    checkout_session_id: session.id,
                    address_id: session.address_id!,
                    total_amount: session.final_amount,
                    payment_method: session.payment_method,
                    status: "CONFIRMED",
                    payment_status: "SUCCESS",
                    paid_at: now(),
                    created_at: now(),
                    updated_at: now(),
                    order_items: {
                        createMany: {
                            data: items.map((item) => ({
                                product_id: item.product_id,
                                quantity: item.quantity,
                                price: item.price,
                                created_at: now(),
                            })),
                        },
                    },
                },
            });

            await Promise.all(
                items.map((item) =>
                    tx.products.update({
                        where: { id: item.product_id },
                        data: { stock: { decrement: item.quantity } },
                    }),
                ),
            );
            await tx.cart_items.deleteMany({
                where: { user_id: session.user_id },
            });

            await tx.checkout_sessions.update({
                where: { id: session.id },
                data: {
                    session_status: "COMPLETED",
                    payment_status: "SUCCESS",
                    updated_at: now(),
                },
            });
            return orderEntry;
        });

        return createOrder;
    }
    static async buildPaymentIntent({
        user_id,
        checkout_session_id,
    }: {
        checkout_session_id: string;
        user_id: string;
    }) {
        const session = await prisma.checkout_sessions.findUnique({
            where: {
                id: checkout_session_id,
                user_id,
            },
        });
        if (!session)
            throw new BadRequestExpection(404, CHECKOUT_SESSION_NOT_FOUND);
        if (session.session_status !== "ACTIVE")
            throw new BadRequestExpection(400, CHECKOUT_SESSION_NOT_ACTIVE);
        if (session.expires_at < now()) {
            await prisma.checkout_sessions.update({
                where: { id: checkout_session_id },
                data: { session_status: "EXPIRED" },
            });
            throw new BadRequestExpection(400, CHECKOUT_SESSION_EXPIRED);
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount: session.final_amount * 100,
            currency: session.currency.toLowerCase(),
            automatic_payment_methods: { enabled: true },
            metadata: {
                checkout_session_id: session.id,
                user_id: session.user_id,
            },
        });
        await prisma.checkout_sessions.update({
            where: {
                id: checkout_session_id,
            },
            data: {
                payment_intent_id: paymentIntent.id,
                updated_at: now(),
            },
        });
        return {
            client_secret: paymentIntent.client_secret,
        };
    }
    static async handleStripeWebhook(rawBody: Buffer, signature: string) {
        let event: Stripe.Event;

        try {
            event = stripe.webhooks.constructEvent(
                rawBody,
                signature,
                webHookStripeKey,
            );

            if (event.type === "payment_intent.succeeded") {
                const paymentIntent = event.data.object as Stripe.PaymentIntent;
                const checkout_session_id =
                    paymentIntent.metadata.checkout_session_id;
                const session = await prisma.checkout_sessions.findUnique({
                    where: { id: checkout_session_id },
                    include: { items: true, address_snapshot: true },
                });
                if (!session || session.session_status === "COMPLETED") return;

                await OrderServices.placeOrder(session);
            }
            if (event.type === "payment_intent.payment_failed") {
                const paymentIntent = event.data.object as Stripe.PaymentIntent;
                const checkout_session_id =
                    paymentIntent.metadata.checkout_session_id;
                await prisma.checkout_sessions.update({
                    where: { id: checkout_session_id },
                    data: { payment_status: "FAILED" },
                });
            }
        } catch (err: any) {
            console.error("[webhook] signature verification failed:", err);

            throw new BadRequestExpection(400, "Invalid webhook signature");
        }
    }
    static async getOrderedProducts(
        user_id: string,
    ): Promise<IOrdersPageData | undefined> {
        try {
            const [aggregate, orders] = await prisma.$transaction([
                prisma.orders.aggregate({
                    where: { user_id },
                    _count: { _all: true },
                    _sum: { total_amount: true },
                }),
                prisma.orders.findMany({
                    where: { user_id },
                    select: ordersSelectObj,
                    orderBy: { created_at: "desc" },
                }),
            ]);
            return {
                total_orders: aggregate._count._all,
                total_spend: aggregate._sum.total_amount ?? 0,
                orders,
            };
        } catch (error) {}
    }
}
