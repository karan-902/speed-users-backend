import { IndexMiddleware } from "../../middlewares/index.middleware";
import { IndexValidator } from "../../utils/index.validators";

export class ProductValidators extends IndexValidator {
    static getProductsValidator() {
        return [
            this.limitValidator(),
            this.endingBeforeValidator(),
            this.typeValidator(),
            IndexMiddleware.validate,
        ];
    }
    static getProductByIdValidator() {
        return [this.idQueryValidator(), IndexMiddleware.validate];
    }
}
