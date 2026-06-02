import { prisma } from "../../../lib/prisma";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { TPaginatedPayload } from "../../utils/index.types";
import IndexUtilities from "../../utils/index.utilities";
import {
    PRODUCT_NOT_FOUND,
    productSelectObj,
    productsSelectObj,
} from "./product.constants";
import {
    IProductGetPayload,
    IProductResponseData,
    IProductsResponseData,
    ProductFilterQuery,
} from "./product.types";

export default class ProductServices {
    static async getProducts({
        ending_before,
        limit,
        type,
        search,
        min_price,
        max_price,
        category_id,
        in_stock,
    }: IProductGetPayload): Promise<IProductsResponseData[] | undefined> {
        try {
            const where = {
                visibility: true,
                ...(type === "featured" && { spotlight: true }),
                ...(search && { name: { contains: search } }),
                ...(category_id && { category_id }),
                ...(in_stock && { stock: { gt: 0 } }),
                ...((min_price !== undefined || max_price !== undefined) && {
                    price: {
                        ...(min_price !== undefined && { gte: min_price }),
                        ...(max_price !== undefined && { lte: max_price }),
                    },
                }),
                ...(ending_before && { created_at: { lt: ending_before } }),
            };
            const products = await prisma.products.findMany({
                take: limit + 1,
                where,
                orderBy: { created_at: "desc" },
                select: productsSelectObj,
            });
            return products;
        } catch (error) {
            console.error(error);
        }
    }
    static async getProductById({
        product_id,
    }: {
        product_id: string;
    }): Promise<IProductResponseData | null> {
        try {
            const product = await prisma.products.findUnique({
                where: { id: product_id, visibility: true },

                select: productSelectObj,
            });

            return product;
        } catch (error: any) {
            console.error(error);
            throw new BadRequestExpection(404, PRODUCT_NOT_FOUND);
        }
    }
}
