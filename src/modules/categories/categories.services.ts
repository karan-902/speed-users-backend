import { prisma } from "../../../lib/prisma";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { productsSelectObj } from "../products/product.constants";
import { IProductsResponseData } from "../products/product.types";
import { ICategoriesResponseData } from "./categories.types";
import { CATEGORIES_NOT_FOUND, CATEGORY_NOT_FOUND } from "./categories.constants";

export default class CategoriesServices {
    static async getCategories(): Promise<
        ICategoriesResponseData[] | undefined
    > {
        try {
            const categories = await prisma.categories.findMany();
            if (!categories) throw new BadRequestExpection(404, CATEGORIES_NOT_FOUND);
            return categories;
        } catch (error) {
            console.error(error);
        }
    }
    static async getProductsByCategories({
        category_id,
        ending_before,
        limit,
    }: {
        ending_before?: bigint;
        limit: number;
        category_id: string;
    }): Promise<IProductsResponseData[] | undefined> {
        const isCategoryExist = await prisma.categories.findUnique({
            where: {
                id: category_id,
            },
        });
        if (!isCategoryExist) {
            throw new BadRequestExpection(404, CATEGORY_NOT_FOUND);
        }
        const products = await prisma.products.findMany({
            take: limit + 1,
            where: {
                category_id,
                visibility: true,
                ...(ending_before && {
                    created_at: { lt: ending_before },
                }),
            },
            select: productsSelectObj,
            orderBy: { created_at: "desc" },
        });
        return products;
    }
}
