import { products } from "../../../generated/prisma/client";

export type IProductResponseData = Omit<
    products,
    "category_id" | "updated_at"
> & {
    thumbnail_images: {
        public_id: string;
        url: string;
    } | null;
    product_images: {
        public_id: string;
        url: string;
    }[];
};
export type IProductResponse = {
    id: string;
    name: string;
    price: number;
    thumbnail_id: string;
    thumbnail_url: string;
    images: {
        public_id: string;
        url: string;
    }[];
    stock: number;
    description: string | null;
    spotlight: boolean | null;
    created_at: number;
};

export type IProductsResponseData = {
    name: string;
    id: string;
    description: string | null;
    price: number;
    stock: number;
    category_id: string;
    created_at: bigint;
    updated_at: bigint;
    spotlight: boolean | null;
    visibility: boolean | null;
    categories: {
        id: string;
        name: string;
    };
    thumbnail_images: {
        public_id: string;
        url: string;
    } | null;
};

export type IProductsResponse = {
    id: string;
    name: string;
    price: number;
    category_name: string;
    thumbnail_id: string;
    thumbnail_url: string;
    visibility: boolean | null;
    stock: number;
    description: string | null;
    spotlight: boolean | null;
    created_at: number;
};

export type ProductFilterQuery = {
    ending_before?: string;
    limit?: string;
    type?: "all" | "featured";
    search?: string;
    min_price?: string;
    max_price?: string;
    category_id?: string;
    in_stock?: string;
};

export type IProductGetPayload = {
    type?: "all" | "featured";
    ending_before?: bigint;
    limit: number;
    search?: string;
    min_price?: number;
    max_price?: number;
    category_id?: string;
    in_stock?: boolean;
};
