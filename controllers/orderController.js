import {StatusCodes} from "http-status-codes";
import * as orderService from "../services/orderService.js";
import * as productService from "../services/productService.js";

export async function getAllOrders(req, res, next) {
    const orders = await orderService.getAllOrders();
    res.status(StatusCodes.OK).json(orders);
}

export async function getOrder(req, res, next) {
    const order = await orderService.getOrder(req.params.id);
    res.status(StatusCodes.OK).json(order);
}