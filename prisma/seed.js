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
    for (const name of ORDER_STATUSES) {
        await prisma.orderStatus.upsert({
            where: { name },
            update: {},
            create: { name },
        });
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