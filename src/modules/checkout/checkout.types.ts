type PaymentMethod = "CARD";

//// new Types

// checkout types
export type TCreateCheckoutSession = {
    user_id: string;
    payment_method: PaymentMethod;
    address_id: string;
};
export interface ICreateCheckoutSession {
    user_id: string;
    payment_method: PaymentMethod;
    address_id: string;
}

export interface ICreateCheckoutSessionResponseData {
    id: string;
    user_id: string;
    total_amount: number;
    discount_amount: number | null;
    final_amount: number;
    currency: string;
    payment_method: "CARD";
    payment_status: "PENDING" | "SUCCESS" | "FAILED";
    session_status: "ACTIVE" | "COMPLETED" | "EXPIRED" | "CANCELLED" | null;
    payment_intent_id: string | null;
    created_at: bigint;
    updated_at: bigint;
    expires_at: bigint;
    address_id: string | null;
}
export interface ICreateCheckoutSessionResponse {
    id: string;
    user_id: string;
    total_amount: number;
    discount_amount: number | null;
    final_amount: number;
    currency: string;
    payment_method: "CARD";
    payment_status: "PENDING" | "SUCCESS" | "FAILED";
    session_status: "ACTIVE" | "COMPLETED" | "EXPIRED" | "CANCELLED" | null;
    payment_intent_id: string | null;
    created_at: number;
    updated_at: number;
    expires_at: number;
    address_id: string | null;
}
