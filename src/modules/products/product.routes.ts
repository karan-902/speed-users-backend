import { Router } from "express";
import productControllers from "./product.controllers";
import { ProductValidators } from "./product.validators";

export default class ProductRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.setupRoutes();
    }
    public setupRoutes() {
        this.router.get(
            "/products",
            ProductValidators.getProductsValidator(),
            productControllers.fetchProducts,
        );
        this.router.get(
            "/product",
            ProductValidators.getProductByIdValidator(),
            productControllers.fetchProductById,
        );
    }
}
