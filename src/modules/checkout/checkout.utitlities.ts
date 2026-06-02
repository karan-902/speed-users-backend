import {
    ICreateCheckoutSessionResponse,
    ICreateCheckoutSessionResponseData,
} from "./checkout.types";
import {
    ICreateAddressResponseData,
    ICreateAddressResponse,
} from "../address/address.types";
export class CheckoutUtilities {
    static buildAddressResponse(
        data: ICreateAddressResponseData,
    ): ICreateAddressResponse {
        const { phone, ...rest } = data;
        return {
            ...rest,
            phone: Number(phone),
        };
    }
    static buildCheckoutResposne(
        data: ICreateCheckoutSessionResponseData,
    ): ICreateCheckoutSessionResponse {
        const { created_at, updated_at, expires_at, ...rest } = data;
        return {
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
            expires_at: Number(expires_at),
        };
    }
}
