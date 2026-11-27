import {prisma} from "../db/prisma.js";

export function findAll() {
    return prisma.orderStatus.findMany();
}

export function findByName(name) {
    return prisma.orderStatus.findUnique({
        where: { name },
    });
}