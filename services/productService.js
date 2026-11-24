import * as productRepository from "../repositories/productRepository.js";
import {BadRequest} from "../errors/AppError.js";

export async function getAllProducts() {
    return productRepository.findAll();
}

export async function getProduct(id) {
    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {
        throw new BadRequest(`ID produktu: ${id} nie jest wartością liczbową!`);
    }

    return productRepository.findOne(parsedId);
}
