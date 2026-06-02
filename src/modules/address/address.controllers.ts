import { NextFunction, Request, Response } from "express";
import { TCreateAddress } from "./address.types";
import AddressService from "./address.services";
import AddressUtlities from "./address.utilities";
import CommonUtilities from "../../execption/CommonUtilities";
import { OK } from "../../constants/errorType.constants";
import { getUserId } from "../../utils/index.utilities";

export default class AddressController {
    static async createAddress(
        request: Request<{}, {}, TCreateAddress, {}>,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const { phone, ...rest } = request.body;
            const addressObj = {
                user_id: getUserId(request),
                ...rest,
                phone: BigInt(phone),
            };
            const createdAdress =
                await AddressService.createNewAddress(addressObj);
            if (createdAdress) {
                const hydratedBody =
                    AddressUtlities.buildAddressResponse(createdAdress);
                CommonUtilities.sendResponse(response, {
                    httpCode: OK,
                    data: hydratedBody,
                });
            }
        } catch (error) {
            next(error);
        }
    }
    static async fetchDefaultAddress(
        request: Request,
        response: Response,
        next: NextFunction,
    ) {
        try {
            const userId = getUserId(request);
            const defaultAddress = await AddressService.getAddress(userId);
            if (defaultAddress) {
                const hydratedBody =
                    AddressUtlities.buildAddressResponse(defaultAddress);
                CommonUtilities.sendResponse(response, {
                    httpCode: OK,
                    data: hydratedBody,
                });
            }
        } catch (error) {
            next(error);
        }
    }
}
