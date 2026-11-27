import {prisma} from "../db/prisma.js";

export function findOne(id) {
    return prisma.category.findUnique({
        where: { id: id },
    });
}

export function findAll() {
    return prisma.category.findMany();
}