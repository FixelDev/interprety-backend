import {StatusCodes} from "http-status-codes";
import * as orderService from "../services/orderService.js";

export async function getAllOrders(req, res, next) {
    const orders = await orderService.getAllOrders();
    res.status(StatusCodes.OK).json(orders);
}