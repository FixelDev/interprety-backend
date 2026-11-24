import {prisma} from "../db/prisma.js";

export function findAll() {
    return prisma.product.findMany({
        include: {
            category: true,
        }
    });
}

export function findOne(id) {
    return prisma.product.findUnique({
        where: {
            id: id
        },
        include: {
            category: true
        }
    });
}