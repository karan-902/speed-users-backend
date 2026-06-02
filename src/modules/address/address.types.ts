export type TCreateAddress = {
    id: string;
    full_name: string;
    phone: number;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
    country: string;
};
export interface ICreateAddress {
    id: string;
    user_id: string;
    full_name: string;
    phone: bigint;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
    country: string;
}

export interface ICreateAddressResponseData {
    id: string;
    user_id: string;
    full_name: string;
    phone: bigint;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
    country: string;
}

export interface ICreateAddressResponse {
    id: string;
    user_id: string;
    full_name: string;
    phone: number;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
    country: string;
}
