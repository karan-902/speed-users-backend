import { IndexMiddleware } from "../../middlewares/index.middleware";
import { IndexValidator } from "../../utils/index.validators";

export class CheckoutValidators extends IndexValidator {
    static createOrderCheckoutValidator() {
        return [
            this.bodyValueValidator("payment_method"),
            this.bodyValueValidator("address_id"),
            IndexMiddleware.validate,
        ];
    }
}
