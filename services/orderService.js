import * as orderRepository from "../repositories/orderRepository.js";
import {BadRequest, Conflict, NotFound, UnprocessableContent} from "../errors/AppError.js";
import * as orderStatusRepository from "../repositories/orderStatusRepository.js";
import * as productRepository from "../repositories/productRepository.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+48 \d{3} \d{3} \d{3}$/;

const ALLOWED_TRANSITIONS = {
    NIEZATWIERDZONE: ['ZATWIERDZONE', 'ANULOWANE'],
    ZATWIERDZONE: ['ZREALIZOWANE', 'ANULOWANE'],
    ANULOWANE: [],
    ZREALIZOWANE: [],
};

const TERMINAL_STATUSES = new Set(['ANULOWANE', 'ZREALIZOWANE']);

export async function getAllOrders(query = {}) {
    const { status, username } = query;
    const filters = {};

    if (status !== undefined) {
        filters.statusId = parseId(status, 'statusu');
    }

    if (username !== undefined) {
        if (username.trim().length === 0) {
            throw new BadRequest('Nazwa użytkownika jest pusta!');
        }

        filters.userName = username.trim();
    }

    return await orderRepository.findAll(filters);
}

function parseId(id, name) {
    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {
        throw new BadRequest(`ID ${name}: ${id} nie jest wartością liczbową!`);
    }

    return parsedId;
}

export async function getOrder(id) {
    const parsedId = parseId(id, 'zamówienia');

    const order = await orderRepository.findOne(parsedId);

    if (!order) {
        throw new NotFound(`Zamówienie o ID: ${id} nie istnieje!`);
    }

    return order;
}

export async function createOrder(payload) {
    const { userName, email, phoneNumber, items } = payload ?? {};

    if (userName.trim().length === 0) {
        throw new UnprocessableContent('Nazwa użytkownika jest pusta!.');
    }

    if (email.trim().length === 0) {
        throw new UnprocessableContent('Email użytkownika jest pusty!.');
    }

    if (phoneNumber.trim().length === 0) {
        throw new UnprocessableContent('Numer telefonu użytkownika jest pusty!.');
    }

    if (!EMAIL_REGEX.test(email.trim())) {
        throw new UnprocessableContent(`Email użytkownika: ${email} jest w niepoprawnym formacie!.`);
    }

    if (!PHONE_REGEX.test(phoneNumber.trim())) {
        throw new UnprocessableContent(`Numer telefonu użytkownika: ${phoneNumber} jest w niepoprawnym formacie!.`);
    }

    if (items.length === 0) {
        throw new UnprocessableContent('Zamówienie jest puste!.');
    }

    const seenProductIds = new Set();

    for (const item of items) {
        if (!Number.isInteger(item.productId)) {
            throw new BadRequest(`ID produktu: ${item.productId} nie jest wartością liczbową!.`);
        }

        if (!Number.isInteger(item.quantity)) {
            throw new BadRequest(`Ilość sztuk: ${item.quantity} nie jest wartością liczbową lub jest wartością niecałkowitą!.`);
        }

        if (item.quantity <= 0) {
            throw new UnprocessableContent(`Ilość sztuk: ${item.quantity} ma wartość mniejszą lub równą 0!.`);
        }

        seenProductIds.add(item.productId);
    }

    const productIds = [...seenProductIds];
    const products = await productRepository.findManyByIds(productIds);

    if (products.length !== productIds.length) {
        const foundIds = new Set(products.map((p) => p.id));
        const missingId = productIds.find((id) => !foundIds.has(id));
        throw new NotFound(`Produkt o ID: ${missingId} nie istnieje!`);
    }

    const productsMap = new Map(products.map((p) => [p.id, p]));
    const initialStatus = await orderStatusRepository.findByName('NIEZATWIERDZONE');

    const orderData = {
        userName: userName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        confirmationDate: null,
        orderStatus: {
            connect: { id: initialStatus.id }
        },
    };

    const itemsData = items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: productsMap.get(item.productId).unitPrice,
    }));

    return await orderRepository.create(orderData, itemsData);
}

export async function updateOrderStatus(id, payload) {
    const parsedId = parseId(id, 'zamówienia');

    const { status } = payload ?? {};

    if (status.trim().length === 0) {
        throw new UnprocessableContent('Nazwa statusu jest pusta!.');
    }

    const nextStatusName = status.trim();

    if (!Object.hasOwn(ALLOWED_TRANSITIONS, nextStatusName)) {
        throw new NotFound(`Status zamówienia: "${nextStatusName}" nie istnieje!`);
    }

    const existingOrder = await orderRepository.findOne(parsedId);
    if (!existingOrder) {
        throw new NotFound(`Zamówienie o ID: ${parsedId} nie istnieje!`);
    }

    const currentStatusName = existingOrder.orderStatus.name;

    if (TERMINAL_STATUSES.has(currentStatusName)) {
        throw new Conflict(`Zamówienie o ID: ${parsedId} znajduje się w stanie końcowym: ${currentStatusName} i nie może zostać zmienione!`);
    }

    const allowedNextStatuses = ALLOWED_TRANSITIONS[currentStatusName];
    if (!allowedNextStatuses.includes(nextStatusName)) {
        throw new Conflict(`Niedozwolona zmiana stanu zamówienia z: ${currentStatusName} na: ${nextStatusName}!`);
    }

    const targetStatus = await orderRepository.findStatusByName(nextStatusName);

    const updateData = {
        orderStatus: {
            connect: { id: targetStatus.id },
        },
        ...(nextStatusName === 'ZATWIERDZONE' && { confirmationDate: new Date() }),
    };

    return await orderRepository.update(parsedId, updateData);
}
