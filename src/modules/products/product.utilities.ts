import { Prisma } from "../../../generated/prisma/client";
import { productSelectObj } from "./product.constants";
import {
    IProductResponse,
    IProductResponseData,
    IProductsResponse,
    IProductsResponseData,
} from "./product.types";

export class ProductsUtilities {
    static buildProductResponse(data: IProductResponseData): IProductResponse {
        const { created_at, product_images, thumbnail_images } = data;
        return {
            id: data.id,
            name: data.name,
            price: data.price,
            description: data.description,
            spotlight: data.spotlight,
            stock: data.stock,
            created_at: Number(created_at),
            thumbnail_id: thumbnail_images?.public_id || "",
            thumbnail_url: thumbnail_images?.url || "",
            images: product_images.map(({ public_id, url }) => ({
                public_id,
                url,
            })),
        };
    }

    static buildProductsResponse(
        data: IProductsResponseData,
    ): IProductsResponse {
        return {
            id: data.id,
            name: data.name,
            price: data.price,
            description: data.description,
            spotlight: data.spotlight,
            stock: data.stock,
            visibility: data.visibility,
            created_at: Number(data.created_at),
            thumbnail_id: data.thumbnail_images?.public_id || "",
            thumbnail_url: data.thumbnail_images?.url || "",
            category_name: data.categories.name,
        };
    }
}
