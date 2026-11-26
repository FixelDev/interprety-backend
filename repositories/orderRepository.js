import {prisma} from "../db/prisma.js";

export function findAll() {
    return prisma.order.findMany({
        include: {
            orderStatus: true,
            orderItems: true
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
            orderItems: true
        }
    });
}