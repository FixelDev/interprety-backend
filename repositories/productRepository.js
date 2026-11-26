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

export function create(data) {
    return prisma.product.create({
        data,
        include: {
            category: true
        }
    });
}

export function findCategoryById(categoryId) {
    return prisma.category.findUnique({
        where: { id: categoryId },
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