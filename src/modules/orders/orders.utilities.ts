import {
    IOrderItemResponseData,
    IOrderItemResponse,
    IOrdersPageData,
    IOrdersResponse,
    IOrdersResponseData,
} from "./orders.types";

export default class OrderUtilities {
    private static buildOrderItem(
        item: IOrderItemResponseData,
    ): IOrderItemResponse {
        const { price, quantity } = item;
        const { thumbnail_images, ...rest } = item.products;
        return {
            product: {
                ...rest,
                thumbnail_url: thumbnail_images?.url ?? null,
            },
            price,
            quantity,
        };
    }

    static buildOrdersResponse(data: IOrdersResponseData): IOrdersResponse {
        const {
            id,
            total_amount,
            status,
            payment_method,
            payment_status,
            created_at,
            order_items,
            address,
        } = data;
        return {
            id,
            total_amount,
            status,
            payment_method,
            payment_status,
            ordered_items: order_items.map(OrderUtilities.buildOrderItem),
            address: `${address.full_name} - ${address.address_line},${address.city},${address.state},${address.pincode}`,
            created_at: Number(created_at),
        };
    }
}
