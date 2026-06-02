import {
    ICreateAddressResponse,
    ICreateAddressResponseData,
} from "./address.types";

export default class AddressUtlities {
    static buildAddressResponse(
        data: ICreateAddressResponseData,
    ): ICreateAddressResponse {
        const { phone, ...rest } = data;
        return {
            ...rest,
            phone: Number(phone),
        };
    }
}
