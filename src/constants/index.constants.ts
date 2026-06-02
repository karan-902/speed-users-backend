export const PRODUCT_ID = "product_id";
export const PLACE_ORDER_FLOW = `

1. POST /checkout/create
        ↓
   checkout_session created → { checkout_session_id }

2. POST /orders-payment-session  { checkout_session_id }
        ↓
   Stripe PaymentIntent created → { clientSecret }
   payment_intent_id saved to session

3. Frontend: stripe.confirmPayment(clientSecret)
        ↓
   User enters card & pays

4. Stripe → POST /orders/webhook/stripe
        ↓
   Verify signature
        ↓
   payment_intent.succeeded
        ↓
   placeOrder(session)
   ├── verify stock
   ├── create order + order_items
   ├── decrement stock
   ├── clear cart
   └── session → COMPLETED / SUCCESS
   `;
