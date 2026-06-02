import { prisma } from "../../../lib/prisma";
import { BadRequestExpection } from "../../execption/BadRequestExecption";
import { NO_DEFAULT_ADDRESS_ERROR } from "../checkout/checkout.constants";
import { ICreateAddress, ICreateAddressResponseData } from "./address.types";

export default class AddressService {
    static async createNewAddress(
        address: ICreateAddress,
    ): Promise<ICreateAddressResponseData | undefined> {
        try {
            const isAlreadyExist = await prisma.address.findFirst({
                where: {
                    ...address,
                },
            });
            if (isAlreadyExist) {
                return isAlreadyExist;
            }
            const createdAddress = await prisma.address.create({
                data: {
                    ...address,
                    phone: address.phone,
                    pincode: address.pincode,
                },
            });
            return createdAddress;
        } catch (error) {
            console.error(error);
        }
    }
    static async getAddress(user_id: string) {
        const defaultAdress = await prisma.address.findFirst({
            where: {
                user_id,
            },
        });
        if (!defaultAdress) {
            throw new BadRequestExpection(404, NO_DEFAULT_ADDRESS_ERROR);
        }
        return defaultAdress;
    }
}
