import {findAll} from "../repositories/categoryRepository.js";

export async function getAllCategories() {
    return await findAll();
}