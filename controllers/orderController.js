import {StatusCodes} from "http-status-codes";
import * as orderService from "../services/orderService.js";

export async function getAllOrders(req, res, next) {
    const orders = await orderService.getAllOrders();
    res.status(StatusCodes.OK).json(orders);
}

export async function getOrder(req, res, next) {
    const order = await orderService.getOrder(req.params.id);
    res.status(StatusCodes.OK).json(order);
}

export async function addOrder(req, res) {
    const createdOrder = await orderService.createOrder(req.body);
    res.status(StatusCodes.CREATED).json(createdOrder);
}

export async function changeOrderStatus(req, res) {
    const updatedOrder = await orderService.updateOrderStatus(req.params.id, req.body);
    res.status(StatusCodes.OK).json(updatedOrder);
}