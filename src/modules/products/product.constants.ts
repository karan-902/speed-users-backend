export const PRODUCT_NOT_FOUND = "Product not found";
export const PRODUCTS_NOT_FOUND = "Products not found";

export const productSelectObj = {
    id: true,
    name: true,
    price: true,
    thumbnail_images: {
        select: {
            public_id: true,
            url: true,
        },
    },
    product_images: {
        select: {
            public_id: true,
            url: true,
        },
    },
    visibility: true,
    stock: true,
    description: true,
    spotlight: true,
    created_at: true,
};
export const productsSelectObj = {
    id: true,
    name: true,
    price: true,
    category_id: false,
    updated_at: false,
    categories: {
        select: {
            id: true,
            name: true,
        },
    },
    thumbnail_images: {
        select: {
            public_id: true,
            url: true,
        },
    },
    visibility: true,
    stock: true,
    description: true,
    spotlight: true,
    created_at: true,
};
