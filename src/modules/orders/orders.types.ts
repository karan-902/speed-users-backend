export type IOrderStatus =
    | "PENDING"
    | "CONFIRMED"
    | "SHIPPED"
    | "DELIVERED"
    | "CANCELLED";
export type IPaymentStatus = "PENDING" | "SUCCESS" | "FAILED";

export type IOrderProductResponseData = {
    name: string;
    description: string | null;
    thumbnail_images: { url: string } | null;
};
export type IOrderProductResponse = {
    name: string;
    description: string | null;
    thumbnail_url: string | null;
};

export type IOrderItemResponseData = {
    price: number;
    quantity: number;
    products: IOrderProductResponseData;
};
export type IOrderItemResponse = {
    price: number;
    quantity: number;
    product: IOrderProductResponse;
};

export type IOrderAddress = {
    full_name: string;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
};

export type IOrdersPageData = {
    total_orders: number;
    total_spend: number;
    orders: IOrdersResponseData[];
};

export type IOrdersResponseData = {
    id: string;
    total_amount: number;
    status: IOrderStatus;
    payment_method: string | null;
    payment_status: IPaymentStatus;
    created_at: bigint;
    order_items: IOrderItemResponseData[];
    address: IOrderAddress;
};

export type IOrdersResponse = {
    id: string;
    total_amount: number;
    status: IOrderStatus;
    payment_method: string | null;
    payment_status: IPaymentStatus;
    created_at: number;
    ordered_items: IOrderItemResponse[];
    address: string;
};

export interface ICreateOrder {
    id: string;
    user_id: string;
    address_id: string | null;
    total_amount: number;
    final_amount: number;
    discount_amount: number | null;
    payment_method: "CARD";
    payment_status: IPaymentStatus;
    session_status: "ACTIVE" | "COMPLETED" | "EXPIRED" | "CANCELLED" | null;
    payment_intent_id: string | null;
    currency: string;
    expires_at: bigint;
    created_at: bigint;
    updated_at: bigint;
    items: ICreateOrderItem[];
    address_snapshot: IAddressSnapShot | null;
}

export interface ICreateOrderItem {
    id: string;
    checkout_session_id: string;
    product_id: string;
    name: string;
    quantity: number;
    price: number;
}

export interface IAddressSnapShot {
    id: string;
    checkout_session_id: string;
    full_name: string;
    phone: bigint;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
    country: string;
}
