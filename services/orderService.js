import * as orderRepository from "../repositories/orderRepository.js";
import {BadRequest, NotFound} from "../errors/AppError.js";
import * as productRepository from "../repositories/productRepository.js";

export async function getAllOrders() {
    return await orderRepository.findAll();
}

function parseId(id) {
    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {
        throw new BadRequest(`ID zamówienia: ${id} nie jest wartością liczbową!`);
    }

    return parsedId;
}

export async function getOrder(id) {
    const parsedId = parseId(id);

    const order = await orderRepository.findOne(parsedId);

    if (!order) {
        throw new NotFound(`Zamówienie o ID: ${id} nie istnieje!`);
    }

    return order;
}