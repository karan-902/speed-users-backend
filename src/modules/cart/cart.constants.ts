export const CART_COMMON_ROUTE = "/cart";
export const LOW_STOCK_THRESHOLD = 5;

// Success Messages
export const ITEM_ADDED_TO_CART_SUCCESS =
    "Great choice! Item has been added to your cart.";
export const ITEM_REMOVED_FROM_CART_SUCCESS =
    "Item has been removed from your cart.";
export const ITEM_QUANTITY_UPDATED_SUCCESS = "Cart updated successfully.";
export const CART_CLEARED_SUCCESS = "Your cart has been cleared.";

// Error Messagese

export const ITEM_ALREADY_IN_CART_ERROR =
    "This item is already in your cart. You can update the quantity instead.";
export const ITEM_OUT_OF_STOCK_ERROR =
    "Sorry, this item is currently out of stock. Please check back later.";
export const ITEM_LIMIT_EXCEEDED_ERROR = "You've reached the maximum limit ";
export const ITEM_LOW_STOCK_WARNING =
    "Only a few items left in stock. Order soon!";
export const CART_LIMIT_EXCEEDED_ERROR =
    "You've reached the maximum limit of items allowed in your cart.";
export const CART_ITEM_LIMIT_EXCEEDED_ERROR =
    "You've reached the maximum quantity limit for this item.";
export const INVALID_QUANTITY_ERROR =
    "Please enter a valid quantity to continue.";
export const ITEM_UNAVAILABLE_ERROR =
    "This item is currently unavailable. Please try again later.";
export const ITEM_QUANTITY_EXCEEDS_STOCK_ERROR =
    "Not enough stock available. Please reduce your quantity to continue.";
// Cart State Messages
export const CART_NOT_FOUND_ERROR =
    "Your cart is currently empty. Start shopping to add items!";
export const ITEM_NOT_FOUND_IN_CART_ERROR =
    "We couldn't find this item in your cart. It may have been removed.";
export const EMPTY_CART_CLEAR_ERROR =
    "Your cart is already empty. Nothing to clear.";

// Session / Sync Messages
export const CART_SESSION_EXPIRED_ERROR =
    "Your cart session has expired. Please log in again to continue.";
export const CART_SYNC_FAILED_ERROR =
    "We couldn't sync your cart. Please refresh the page and try again.";
export const CART_LOAD_FAILED_ERROR =
    "Failed to load your cart. Please try again or contact support if the issue persists.";
