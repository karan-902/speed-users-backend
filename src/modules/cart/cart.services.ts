import { prisma } from "../../../lib/prisma";
import { Prisma } from "../../../generated/prisma/client";
import { cartItemSelectObj } from "../../constants/select.constants";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { now } from "../../utils";
import { TUserId } from "../../utils/index.types";
import {
    TCartDetailResponseData,
    TCartItemResponseData,
    TWarning,
} from "./cart.types";
import {
    CART_ITEM_LIMIT_EXCEEDED_ERROR,
    CART_NOT_FOUND_ERROR,
    ITEM_ALREADY_IN_CART_ERROR,
    ITEM_LOW_STOCK_WARNING,
    ITEM_NOT_FOUND_IN_CART_ERROR,
    ITEM_OUT_OF_STOCK_ERROR,
    ITEM_QUANTITY_EXCEEDS_STOCK_ERROR,
    LOW_STOCK_THRESHOLD,
} from "./cart.constants";
import {
    BAD_CONFLICT,
    BAD_REQUEST,
    NOT_FOUND,
    SERVER_ERROR,
} from "../../constants/errorType.constants";
import {
    PRODUCT_NOT_FOUND,
    PRODUCTS_NOT_FOUND,
} from "../products/product.constants";

export class CartService {
    static async create(
        userId: string,
        productId: string,
        quantity: number,
    ): Promise<TCartItemResponseData | undefined | null> {
        try {
            let item;
            let warning: TWarning | undefined;
            const foundedProduct = await prisma.products.findUnique({
                where: { id: productId },
            });
            if (!foundedProduct)
                throw new BadRequestExpection(NOT_FOUND, PRODUCT_NOT_FOUND);
            if (foundedProduct.stock === 0) {
                throw new BadRequestExpection(
                    BAD_CONFLICT,
                    ITEM_OUT_OF_STOCK_ERROR,
                );
            }
            if (quantity > foundedProduct.stock) {
                throw new BadRequestExpection(
                    BAD_CONFLICT,
                    ITEM_QUANTITY_EXCEEDS_STOCK_ERROR,
                );
            }
            if (foundedProduct.stock <= LOW_STOCK_THRESHOLD) {
                warning = {
                    type: "LOW_STOCK",
                    message: ITEM_LOW_STOCK_WARNING,
                    remaining_stock: foundedProduct.stock,
                };
            }
            const existingItem = await prisma.cart_items.findFirst({
                where: { user_id: userId, product_id: productId },
            });
            if (existingItem) {
                if (existingItem.quantity + quantity > 10) {
                    throw new BadRequestExpection(
                        BAD_REQUEST,
                        CART_ITEM_LIMIT_EXCEEDED_ERROR,
                    );
                }
                item = await prisma.cart_items.update({
                    where: {
                        id: existingItem.id,
                        product_id: existingItem.product_id,
                    },
                    data: {
                        quantity: existingItem.quantity + quantity,
                        updated_at: now(),
                    },
                    select: cartItemSelectObj,
                });
            } else {
                if (quantity > 10) {
                    throw new BadRequestExpection(
                        BAD_REQUEST,
                        CART_ITEM_LIMIT_EXCEEDED_ERROR,
                    );
                }
                item = await prisma.cart_items.create({
                    data: {
                        user_id: userId,
                        product_id: productId,
                        quantity,
                        created_at: now(),
                        updated_at: now(),
                    },
                    select: cartItemSelectObj,
                });
            }

            return {
                products: item.products,
                quantity: item.quantity,
                warning,
            };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2002") {
                    throw new BadRequestExpection(
                        BAD_CONFLICT,
                        ITEM_ALREADY_IN_CART_ERROR,
                    );
                }
                if (error.code === "P2025") {
                    throw new BadRequestExpection(
                        NOT_FOUND,
                        ITEM_NOT_FOUND_IN_CART_ERROR,
                    );
                }
                throw new BadRequestExpection(SERVER_ERROR, error.message);
            }

            throw error;
        }
    }

    static async getDetails({
        user_id,
    }: TUserId): Promise<TCartDetailResponseData | undefined | null> {
        try {
            const [totalItems, [{ grand_total }], cartItems] =
                await prisma.$transaction([
                    prisma.cart_items.count({
                        where: { user_id },
                    }),
                    prisma.$queryRaw<[{ grand_total: number }]>`
                SELECT SUM(ci.quantity * p.price) AS grand_total
                FROM cart_items ci 
                JOIN products p ON p.id = ci.product_id
                WHERE ci.user_id = ${user_id};`,
                    prisma.cart_items.findMany({
                        where: { user_id },
                        select: cartItemSelectObj,
                    }),
                ]);
            if (!totalItems && !grand_total && cartItems.length == 0)
                return null;

            return {
                total_items: totalItems,
                grand_total: grand_total,
                items: cartItems,
            };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2025") {
                    throw new BadRequestExpection(NOT_FOUND, "Cart not found");
                }
                throw new BadRequestExpection(SERVER_ERROR, error.message);
            }
            if (error instanceof Prisma.PrismaClientValidationError) {
                throw new BadRequestExpection(
                    BAD_REQUEST,
                    "Invalid data provided for cart lookup",
                );
            }
            throw error;
        }
    }

    static async updateQuantity(
        userId: string,
        productId: string,
        quantity: number,
    ): Promise<TCartItemResponseData | null> {
        try {
            const existingItem = await prisma.cart_items.findFirst({
                where: { user_id: userId, product_id: productId },
            });
            if (!existingItem)
                throw new BadRequestExpection(
                    NOT_FOUND,
                    ITEM_NOT_FOUND_IN_CART_ERROR,
                );

            if (quantity === 0) {
                await prisma.cart_items.delete({
                    where: { id: existingItem.id },
                });
                return null;
            }

            if (quantity > 10)
                throw new BadRequestExpection(
                    BAD_REQUEST,
                    CART_ITEM_LIMIT_EXCEEDED_ERROR,
                );

            const product = await prisma.products.findUnique({
                where: { id: productId },
            });
            if (!product)
                throw new BadRequestExpection(NOT_FOUND, PRODUCT_NOT_FOUND);

            if (quantity > product.stock)
                throw new BadRequestExpection(
                    BAD_CONFLICT,
                    ITEM_QUANTITY_EXCEEDS_STOCK_ERROR,
                );

            const updatedItem = await prisma.cart_items.update({
                where: { id: existingItem.id },
                data: { quantity, updated_at: now() },
                select: cartItemSelectObj,
            });

            const warning: TWarning | undefined =
                product.stock <= LOW_STOCK_THRESHOLD
                    ? {
                          type: "LOW_STOCK",
                          message: ITEM_LOW_STOCK_WARNING,
                          remaining_stock: product.stock,
                      }
                    : undefined;

            return {
                products: updatedItem.products,
                quantity: updatedItem.quantity,
                warning,
            };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2025")
                    throw new BadRequestExpection(
                        NOT_FOUND,
                        ITEM_NOT_FOUND_IN_CART_ERROR,
                    );
                throw new BadRequestExpection(SERVER_ERROR, error.message);
            }
            if (error instanceof Prisma.PrismaClientValidationError)
                throw new BadRequestExpection(
                    BAD_REQUEST,
                    "Invalid data provided",
                );
            throw error;
        }
    }
    static async delete(
        userId: string,
        productId: string,
        quantity: number,
    ): Promise<null | undefined> {
        try {
            let where;
            if (userId && productId) {
                where = { user_id: userId, product_id: productId };
            } else {
                where = { user_id: userId };
            }
            const { count } = await prisma.cart_items.deleteMany({
                where,
            });
            if (count === 0) {
                throw new BadRequestExpection(
                    BAD_REQUEST,
                    ITEM_NOT_FOUND_IN_CART_ERROR,
                );
            }

            return null;
        } catch (error) {
            if (error instanceof BadRequestExpection) throw error;
            throw error;
        }
    }
}
