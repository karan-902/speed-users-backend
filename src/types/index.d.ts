import "express";
import { DecodedAccessToken } from "../utils/index.types";

declare module "express" {
  interface Request {
    user?: DecodedAccessToken;
  }
}
