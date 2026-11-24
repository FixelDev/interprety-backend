import * as productRepository from "../repositories/productRepository.js";
import {BadRequest, NotFound} from "../errors/AppError.js";

export async function getAllProducts() {
    return await productRepository.findAll();
}

export async function getProduct(id) {
    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {
        throw new BadRequest(`ID produktu: ${id} nie jest wartością liczbową!`);
    }

    const product = await productRepository.findOne(parsedId);

    if (!product) {
        throw new NotFound(`Produkt o ID: ${id} nie istnieje!`);
    }

    return product;
}
