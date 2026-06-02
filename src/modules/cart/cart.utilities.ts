import { TCartItemResponse, TCartItemResponseData } from "./cart.types";

export class CartUtilities {
    static buildCartItemResponse(
        item: TCartItemResponseData,
    ): TCartItemResponse {
        const { thumbnail_images, ...rest } = item.products;
        const stock = rest.stock > 0 ? "In stock" : "Out of stock";
        const sub_total = item.quantity * Number(rest.price);
        const quantity = item.quantity;

        return {
            ...rest,
            stock,
            sub_total,
            quantity,
            thumbnail_id: thumbnail_images?.id ?? null,
            thumbnail_url: thumbnail_images?.url ?? null,
            warning: item.warning,
        };
    }
}
