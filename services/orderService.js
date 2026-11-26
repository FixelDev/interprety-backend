import * as orderRepository from "../repositories/orderRepository.js";

export async function getAllOrders() {
    return await orderRepository.findAll();
}