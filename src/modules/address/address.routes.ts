import { Router } from "express";
import AddressController from "./address.controllers";
import { AddressValidator } from "./address.validators";

export default class AddressRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.setupRoutes();
    }
    public setupRoutes() {
        this.router.post(
            "/address",
            AddressValidator.createAddressValidator(),
            AddressController.createAddress,
        );
        this.router.get("/address", AddressController.fetchDefaultAddress);
    }
}
