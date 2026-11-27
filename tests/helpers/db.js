import { prisma } from '../../db/prisma.js';

export async function resetDatabase() {
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.orderStatus.deleteMany();

    await prisma.orderStatus.createMany({
        data: [
            { name: 'NIEZATWIERDZONE' },
            { name: 'ZATWIERDZONE' },
            { name: 'ANULOWANE' },
            { name: 'ZREALIZOWANE' },
        ],
    });

    const defaultCategory = await prisma.category.create({
        data: { name: 'Elektronika' },
    });

    return { defaultCategory };
}

export async function seedProducts(categoryId) {
    const firstProduct = await prisma.product.create({
        data: {
            name: 'Laptop 14"',
            description: 'Ultrabook biurowy',
            unitPrice: 3500.0,
            weight: 1.35,
            categoryId,
        },
    });

    const secondProduct = await prisma.product.create({
        data: {
            name: 'Mysz bezprzewodowa',
            description: 'Mysz optyczna 2.4GHz',
            unitPrice: 150.0,
            weight: 0.12,
            categoryId,
        },
    });

    return [firstProduct, secondProduct];
}

export async function closeDatabase() {
    await prisma.$disconnect();
}