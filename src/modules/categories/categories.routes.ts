import { Router } from "express";
import CategoriesControllers from "./categories.controllers";
import CategoriesValidator from "./categories.validators";

export default class CategoriesRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.initializeRoutes();
    }
    public initializeRoutes() {
        this.router.get("/categories", CategoriesControllers.fetchCategories);
        this.router.get(
            "/products/:category_id",
            CategoriesValidator.fetchProductsByCategoryValidator(),
            CategoriesControllers.fetchProductsByCategory,
        );
    }
}
