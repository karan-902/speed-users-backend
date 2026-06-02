export const ordersSelectObj = {
    id: true,
    status: true,
    payment_status: true,
    payment_method: true,
    total_amount: true,
    created_at: true,
    order_items: {
        select: {
            quantity: true,
            price: true,
            products: {
                select: {
                    name: true,
                    description: true,
                    thumbnail_images: {
                        select: {
                            url: true,
                        },
                    },
                },
            },
        },
    },
    address: {
        select: {
            full_name: true,
            address_line: true,
            city: true,
            state: true,
            pincode: true,
        },
    },
};

// export const orderedProductsSelectObj = {
//     id: true,
//     user_id: true,
//     total_amount: true,
//     status: true,
//     address_id: true,
//     payment_method: true,
//     paid_at: true,
//     created_at: true,
//     updated_at: true,
//     checkout_session_id: true,
//     payment_status: true,
//     order_items: {
//         select: {
//             id: true,
//             order_id: true,
//             product_id: true,
//             price: true,
//             quantity: true,
//             created_at: true,
//             products: {
//                 select: {
//                     id: true,
//                     name: true,
//                     price: true,
//                     description: true,
//                     stock: true,
//                     category_id: true,
//                     spotlight: true,
//                     visibility: true,
//                     created_at: true,
//                     updated_at: true,
//                     thumbnail_images: {
//                         select: {
//                             id: true,
//                             product_id: true,
//                             url: true,
//                             public_id: true,
//                         },
//                     },
//                 },
//             },
//         },
//     },
//     address: {
//         select: {
//             id: true,
//             user_id: true,
//             full_name: true,
//             phone: true,
//             address_line: true,
//             city: true,
//             state: true,
//             pincode: true,
//             country: true,
//         },
//     },
// };

export const cartItemSelectObj = {
    quantity: true,
    products: {
        select: {
            id: true,
            name: true,
            price: true,
            thumbnail_images: {
                select: {
                    id: true,
                    url: true,
                },
            },
            stock: true,
        },
    },
};
