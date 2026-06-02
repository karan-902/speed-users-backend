import { IndexMiddleware } from "../../middlewares/index.middleware";
import { IndexValidator } from "../../utils/index.validators";

export class AddressValidator extends IndexValidator {
    static createAddressValidator() {
        const addressFields = [
            "full_name",
            "phone",
            "address_line",
            "city",
            "state",
            "pincode",
            "country",
        ];

        return [
            ...addressFields.map((field) => {
                const type =
                    field === "pincode" || field === "phone"
                        ? "number"
                        : "string";
                return this.bodyValueValidator(field, type);
            }),
            IndexMiddleware.validate,
        ];
    }
}
