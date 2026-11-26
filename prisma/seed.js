import {prisma} from "../db/prisma.js";

const CATEGORIES = [
    'Ksiazki',
    'Zdrowie',
    'Elektronika',
    'AGD',
    'Dom'
];

const ORDER_STATUSES = [
    'NIEZATWIERDZONE',
    'ZATWIERDZONE',
    'ANULOWANE',
    'ZREALIZOWANE'
];

async function main() {
    const statuses = {};

    for (const name of ORDER_STATUSES) {
        const status = await prisma.orderStatus.upsert({
            where: { name },
            update: {},
            create: { name },
        });
        statuses[name] = status.id;
    }


    const savedCategories = {};

    for (const name of CATEGORIES) {
        const category = await prisma.category.upsert({
            where: { name: name },
            update: {},
            create: { name: name },
        });
        savedCategories[name] = category.id;
    }


    const productsCount = await prisma.product.count();
    if (productsCount === 0) {
        await prisma.product.createMany({
            data: [
                {
                    name: 'Klawiatura mechaniczna',
                    description: 'Przełączniki liniowe, układ US, podświetlenie RGB',
                    unitPrice: 299.99,
                    weight: 0.85,
                    categoryId: savedCategories['Elektronika'],
                },
                {
                    name: 'Czysty kod. Podręcznik dobrego programisty',
                    description: 'Klasyczna książka o tworzeniu czytelnego oprogramowania',
                    unitPrice: 79.50,
                    weight: 0.62,
                    categoryId: savedCategories['Ksiazki'],
                },
                {
                    name: 'Mata treningowa antypoślizgowa',
                    description: 'Grubość 6 mm, materiał TPE',
                    unitPrice: 119.00,
                    weight: 1.10,
                    categoryId: savedCategories['Zdrowie'],
                },
            ],
        });
    }

    const products = await prisma.product.findMany({ take: 3 });
    if (products.length < 2) {
        throw new Error('W bazie muszą istnieć co najmniej 2 produkty przed dodaniem zamówień.');
    }

    const [p1, p2, p3] = products;

    const thirdOrderItems = [
        { productId: p1.id, quantity: 2, unitPrice: p1.unitPrice },
        { productId: p2.id, quantity: 1, unitPrice: p2.unitPrice },
    ];
    if (p3) {
        thirdOrderItems.push({ productId: p3.id, quantity: 3, unitPrice: p3.unitPrice });
    }

    const sampleOrders = [
        {
            userName: 'jan_kowalski',
            email: 'jan.kowalski@example.com',
            phoneNumber: '+48 501 234 567',
            orderStatusId: statuses['NIEZATWIERDZONE'],
            confirmationDate: new Date(),
            orderItems: {
                create: [
                    { productId: p1.id, quantity: 1, unitPrice: p1.unitPrice },
                    { productId: p2.id, quantity: 2, unitPrice: p2.unitPrice },
                ],
            },
        },
        {
            userName: 'anna_nowak',
            email: 'anna.nowak@example.com',
            phoneNumber: '+48 602 345 678',
            orderStatusId: statuses['ZATWIERDZONE'],
            confirmationDate: new Date('2026-11-25T14:30:00Z'),
            orderItems: {
                create: [
                    { productId: p1.id, quantity: 1, unitPrice: p1.unitPrice },
                ],
            },
        },
        {
            userName: 'piotr_wisniewski',
            email: 'piotr.wisniewski@example.com',
            phoneNumber: '+48 703 456 789',
            orderStatusId: statuses['ZREALIZOWANE'],
            confirmationDate: new Date('2026-11-20T10:15:00Z'),
            orderItems: {
                create: thirdOrderItems,
            },
        },
    ];

    for (const orderData of sampleOrders) {
        const created = await prisma.order.create({
            data: orderData,
            include: {
                orderStatus: true,
                orderItems: true,
            },
        });
        console.log(`Dodano zamówienie ID: ${created.id} (${created.orderStatus.name})`);
    }

    console.log('Dane początkowe zostały pomyślnie zapisane w bazie.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
        process.exit(0);
    })
    .catch(async (error) => {
        console.error('Błąd podczas inicjalizacji danych:', error);
        await prisma.$disconnect();
        process.exit(1);
    });