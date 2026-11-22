import {prisma} from "../db/prisma.js";

export function findAll() {
    return prisma.product.findMany({
        include: {
            category: true,
        },
        orderBy: {id: 'asc'},
    });
}