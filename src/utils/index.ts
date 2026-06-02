import Stripe from "stripe";
import { stripeKey } from "../configuration/env.configuration";

export const now = () => BigInt(Date.now());
export const buildBigintValue = (value: number) => BigInt(value);
export const checkoutExpiredAt = () => now() + BigInt(15 * 60 * 1000);
export const stripe = new Stripe(stripeKey);
