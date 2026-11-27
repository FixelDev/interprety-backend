import * as orderStatusRepository from "../repositories/orderStatusRepository.js";

export async function getAllOrderStatuses() {
    return await orderStatusRepository.findAll();
}
