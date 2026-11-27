import {prisma} from "../db/prisma.js";

export function findAll({ statusId, userName } = {}) {
    const where = {};

    if (statusId !== undefined) {
        where.orderStatusId = statusId;
    }

    if (userName !== undefined) {
        where.userName = userName;
    }

    return prisma.order.findMany({
        where,
        include: {
            orderStatus: true,
            orderItems: {
                include: {
                    product: true,
                },
            },
        }
    });
}

export function findOne(id) {
    return prisma.order.findUnique({
        where: {
            id: id
        },
        include: {
            orderStatus: true,
            orderItems: {
                include: {
                    product: true,
                },
            }
        }
    });
}

export function create(orderData, itemsData) {
    return prisma.$transaction(async (tx) => {
        const createdOrder = await tx.order.create({
            data: orderData,
        });

        await tx.orderItem.createMany({
            data: itemsData.map((item) => ({
                orderId: createdOrder.id,
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
            })),
        });

        return tx.order.findUnique({
            where: { id: createdOrder.id },
            include: {
                orderStatus: true,
                orderItems: {
                    include: {
                        product: true,
                    },
                },
            },
        });
    });
}


export function findStatusByName(name) {
    return prisma.orderStatus.findUnique({
        where: { name },
    });
}

export function findProductsByIds(ids) {
    return prisma.product.findMany({
        where: { id: { in: ids } },
    });
}

export function update(id, data) {
    return prisma.order.update({
        where: { id },
        data,
        include: {
            orderStatus: true,
            orderItems: {
                include: {
                    product: true,
                },
            },
        },
    });
}

