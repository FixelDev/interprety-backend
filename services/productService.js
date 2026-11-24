import * as productRepository from "../repositories/productRepository.js";

export async function getAllProducts() {
    return productRepository.findAll();
}

export async function getProduct(id) {
    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {

    }

    return productRepository.findOne(id);
}
