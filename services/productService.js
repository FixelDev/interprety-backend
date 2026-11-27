import * as productRepository from "../repositories/productRepository.js";
import {BadRequest, NotFound, UnprocessableContent} from "../errors/AppError.js";
import * as categoryRepository from "../repositories/categoryRepository.js";

export async function getAllProducts() {
    return await productRepository.findAll();
}

function parseId(id) {
    const parsedId = parseInt(id);

    if (isNaN(parsedId)) {
        throw new BadRequest(`ID produktu: ${id} nie jest wartością liczbową!`);
    }

    return parsedId;
}

export async function getProduct(id) {
    const parsedId = parseId(id);

    const product = await productRepository.findOne(parsedId);

    if (!product) {
        throw new NotFound(`Produkt o ID: ${id} nie istnieje!`);
    }

    return product;
}

export async function createProduct(payload) {
    const { name, description, unitPrice, weight, categoryId } = payload ?? {};

    if (!Number.isFinite(unitPrice)) {
        throw new BadRequest(`Cena jednostkowa: ${unitPrice} nie jest wartością liczbową!.`);
    }

    if (!Number.isFinite(weight)) {
        throw new BadRequest(`Waga: ${weight} nie jest wartością liczbową!.`);
    }

    if (!Number.isInteger(categoryId)) {
        throw new BadRequest(`Identyfikator kategorii: ${categoryId} nie jest wartością liczbową!.`);
    }

    if (name.trim().length === 0) {
        throw new UnprocessableContent('Nazwa produktu jest pusta!.');
    }

    if (description.trim().length === 0) {
        throw new UnprocessableContent('Opis produktu jest pusty!.' );
    }

    if (unitPrice <= 0) {
        throw new UnprocessableContent(`Cena jednostkowa: ${unitPrice} ma wartość mniejszą lub równą 0!.`);

    }

    if (weight <= 0) {
        throw new UnprocessableContent(`Waga: ${weight} ma wartość mniejszą lub równą 0!.`);
    }


    const category = await categoryRepository.findOne(categoryId);

    if (!category) {
        throw new NotFound(`Kategoria o ID: ${categoryId} nie istnieje!`);
    }

    return productRepository.create({
        name: name.trim(),
        description: description.trim(),
        unitPrice,
        weight,
        categoryId,
    });
}

export async function updateProduct(id, payload) {
    const parsedId = parseId(id)
    const existingProduct = await getProduct(parsedId);
    if (!existingProduct) {
        throw new NotFound(`Produkt o ID: ${id} nie istnieje!`);
    }

    const { name, description, unitPrice, weight, categoryId } = payload ?? {};
    const updateData = {};

    if ('id' in payload) {
        throw new UnprocessableContent('Identyfikator produktu nie może być modyfikowany!');
    }

    if (unitPrice !== undefined && !Number.isFinite(unitPrice)) {
        throw new BadRequest(`Cena jednostkowa: ${unitPrice} nie jest wartością liczbową!.`);
    }

    if (weight !== undefined && !Number.isFinite(weight)) {
        throw new BadRequest(`Waga: ${weight} nie jest wartością liczbową!.`);
    }

    if (categoryId !== undefined && !Number.isInteger(categoryId)) {
        throw new BadRequest(`Identyfikator kategorii: ${categoryId} nie jest wartością liczbową!.`);
    }

    if (name !== undefined) {
        if (name.trim().length === 0) {
            throw new UnprocessableContent('Nazwa produktu jest pusta!.');
        }
        updateData.name = name.trim();
    }

    if (description !== undefined) {
        if (description.trim().length === 0) {
            throw new UnprocessableContent('Opis produktu jest pusty!.' );
        }
        updateData.description = description.trim();
    }

    if (unitPrice !== undefined) {
        if (unitPrice <= 0) {
            throw new UnprocessableContent(`Cena jednostkowa: ${unitPrice} ma wartość mniejszą lub równą 0!.`);
        }
        updateData.unitPrice = unitPrice;
    }

    if (weight !== undefined) {
        if (weight <= 0) {
            throw new UnprocessableContent(`Waga: ${weight} ma wartość mniejszą lub równą 0!.`);
        }
        updateData.weight = weight;
    }

    if (categoryId !== undefined) {
        const category = await productRepository.findCategoryById(categoryId);

        if (!category) {
            throw new NotFound(`Kategoria o ID: ${categoryId} nie istnieje!`);
        }

        updateData.categoryId = categoryId;
    }

    return await productRepository.update(parsedId, updateData);
}
