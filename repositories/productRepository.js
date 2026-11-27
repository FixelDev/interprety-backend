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

export function findManyByIds(ids) {
    return prisma.product.findMany({
        where: { id: { in: ids } },
    });
}

export function create(data) {
    return prisma.product.create({
        data,
        include: {
            category: true
        }
    });
}


export function update(id, data) {
    return prisma.product.update({
        where: { id },
        data,
        include: {
            category: true,
        },
    });
}