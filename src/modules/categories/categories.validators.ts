import { IndexMiddleware } from "../../middlewares/index.middleware";
import { IndexValidator } from "../../utils/index.validators";

export default class CategoriesValidator extends IndexValidator {
    static fetchProductsByCategoryValidator() {
        return [
            this.categoryIdParamValidator(),
            this.limitValidator(),
            this.endingBeforeValidator(),
            IndexMiddleware.validate,
        ];
    }
}
