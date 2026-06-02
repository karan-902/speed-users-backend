export type TProductId = {
    product_id: string;
};
export type TWarning = {
    type: "LOW_STOCK";
    message: string;
    remaining_stock: number;
};
export type TCartItem = {
    id: string;
    name: string;
    price: number;
    thumbnail_images: {
        id: string;
        url: string;
    } | null;
    stock: number;
};
export type TCartItemResponseData = {
    quantity: number;
    warning?: TWarning;
    products: TCartItem;
};
export type TCartItemResponse = {
    id: string;
    name: string;
    price: number;
    stock: string;
    sub_total: number;
    quantity: number;
    thumbnail_id: string | null;
    thumbnail_url: string | null;
    warning?: TWarning;
};

export type TCartDetailResponseData = {
    total_items: number;
    grand_total: number;
    items: TCartItemResponseData[];
};

export type TCartFindPayload = {
    user_id: string;
};

export type TCartItemQuery = {
    product_id: string;
    quantity: string;
};
