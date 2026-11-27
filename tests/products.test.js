import { describe, test, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { resetDatabase, closeDatabase } from './helpers/db.js';
import {StatusCodes} from "http-status-codes";

let category;
const name = 'Klawiatura mechaniczna';
const description = 'Przełączniki Cherry MX Brown';
const unitPrice = 349.99;
const weight = 0.85;

describe('API Produktów', () => {
    beforeEach(async () => {
        const { defaultCategory } = await resetDatabase();
        category = defaultCategory;
    });

    afterAll(async () => {
        await closeDatabase();
    });

    addProductTest();
    addProductInvalidValuesTest();
});

function addProductTest() {
    test('Poprawne dodanie produktu', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: unitPrice,
            weight: weight,
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.CREATED);
        expect(res.body.name).toBe(name);
        expect(res.body.description).toBe(description);
        expect(Number.parseFloat(res.body.unitPrice)).toBe(unitPrice);
        expect(Number.parseFloat(res.body.weight)).toBe(weight);
        expect(Number.parseInt(res.body.categoryId)).toBe(category.id);
    });
}

function addProductInvalidValuesTest() {
    test('Niepoprawne dodanie produktu - pusta nazwa', async () => {
        const res = await request(app).post('/products').send({
            name: "",
            description: description,
            unitPrice: unitPrice,
            weight: weight,
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.UNPROCESSABLE_ENTITY);
    });

    test('Niepoprawne dodanie produktu - pusty opis', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: "",
            unitPrice: unitPrice,
            weight: weight,
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.UNPROCESSABLE_ENTITY);
    });

    test('Niepoprawne dodanie produktu - błędny typ ceny jednostkowej', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: "2.00",
            weight: weight,
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('Niepoprawne dodanie produktu - ujemna cena jednostkowa', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: -2.00,
            weight: weight,
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.UNPROCESSABLE_ENTITY);
    });

    test('Niepoprawne dodanie produktu - błędny typ wagi', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: unitPrice,
            weight: "0.08",
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('Niepoprawne dodanie produktu - ujemna waga', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: unitPrice,
            weight: -3.00,
            categoryId: category.id,
        });

        expect(res.status).toBe(StatusCodes.UNPROCESSABLE_ENTITY);
    });

    test('Niepoprawne dodanie produktu - niepoprawny typ id kategorii', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: unitPrice,
            weight: weight,
            categoryId: "1",
        });

        expect(res.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('Niepoprawne dodanie produktu - nieistniejąca kategoria', async () => {
        const res = await request(app).post('/products').send({
            name: name,
            description: description,
            unitPrice: unitPrice,
            weight: weight,
            categoryId: -100,
        });

        expect(res.status).toBe(StatusCodes.NOT_FOUND);
    });
}