import {prisma} from "../db/prisma.js";

export function findAll() {
    return prisma.order.findMany({
        include: {
            orderStatus: true,
            orderItems: true
        }
    });
}