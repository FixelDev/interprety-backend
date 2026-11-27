import * as orderStatusService from "../services/orderStatusService.js";
import {StatusCodes} from "http-status-codes";

export async function getAllOrderStatuses(req, res) {
    const statuses = await orderStatusService.getAllOrderStatuses();
    res.status(StatusCodes.OK).json(statuses);
}