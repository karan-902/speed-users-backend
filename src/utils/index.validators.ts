import { body, param, query } from "express-validator";

export class IndexValidator {
    static idParamValidator(id: string) {
        return param(id).notEmpty().isString().withMessage(`${id} is required`);
    }
    static categoryIdParamValidator() {
        return param("category_id")
            .notEmpty()
            .withMessage("category_id is required")
            .isString()
            .withMessage("category_id must be a string");
    }

    static quantityValidator() {
        return query("quantity")
            .notEmpty()
            .withMessage("Quantity is required")
            .isInt()
            .withMessage("Quantity must be a number");
    }
    static idQueryValidator() {
        return query("id").notEmpty().withMessage("id is required");
    }
    static limitValidator() {
        return query("limit")
            .notEmpty()
            .withMessage("limit is required")
            .isInt();
    }
    static typeValidator() {
        return query("type").notEmpty().withMessage("type is required");
    }

    static categoryIdQueryValidator() {
        return query("category_id")
            .notEmpty()
            .withMessage("category_id is required")
            .isString()
            .withMessage("category_id must be a string");
    }
    static productIdQueryValidator() {
        return query("product_id")
            .notEmpty()
            .withMessage("product_id is required")
            .isString()
            .withMessage("product_id must be a string");
    }
    static endingBeforeValidator() {
        return query("ending_before").optional();
    }
    static bodyValueValidator(
        value: string,
        type: "number" | "string" = "string",
    ) {
        if (type === "string") {
            return body(value)
                .notEmpty()
                .withMessage(`${value} is required`)
                .isString()
                .withMessage(`${value} must be a string`);
        }
        return body(value)
            .notEmpty()
            .withMessage(`${value} is required`)
            .isInt()
            .withMessage(`${value} must be a number`);
    }
}
