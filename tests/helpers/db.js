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

export async function closeDatabase() {
    await prisma.$disconnect();
}