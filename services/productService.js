import {findAll} from "../repositories/productRepository.js";

export async function getAllProducts() {
    return findAll();
}
