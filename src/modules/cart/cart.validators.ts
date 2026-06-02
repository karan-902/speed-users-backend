import { PRODUCT_ID } from "../../constants/index.constants";
import { IndexValidator } from "../../utils/index.validators";
import { IndexMiddleware } from "../../middlewares/index.middleware";

export class CartValidator extends IndexValidator {
    static CartValidator() {
        return [
            this.productIdQueryValidator(),
            this.quantityValidator(),
            IndexMiddleware.validate,
        ];
    }
}
