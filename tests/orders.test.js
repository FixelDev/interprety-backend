import { describe, test, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import {resetDatabase, closeDatabase, seedProducts} from './helpers/db.js';
import {StatusCodes} from "http-status-codes";

const userName = 'jan_kowalski';
const email = 'jan@example.com';
const phoneNumber = '+48 501 234 567';

let category;
let product1, product2

describe('API Zamówień', () => {
    beforeEach(async () => {
        const { defaultCategory } = await resetDatabase();
        category = defaultCategory;
        [product1, product2] = await seedProducts(category.id);
    });

    afterAll(async () => {
        await closeDatabase();
    });

    addOrderTest();
    addOrderInvalidProductTest();
    changeOrderInvalidStatusTransitionTest();
    changeProductPriceInOrderTest();
});

function addOrderTest() {
    test('Poprawne dodanie zamówienia', async () => {
        const res = await request(app).post('/orders')
            .send({
                userName: userName,
                email: email,
                phoneNumber: phoneNumber,
                items: [
                    { productId: product1.id, quantity: 1 },
                    { productId: product2.id, quantity: 2 },
                ],
        });

        expect(res.status).toBe(StatusCodes.CREATED);
        expect(res.body.userName).toBe(userName);
        expect(res.body.email).toBe(email);
        expect(res.body.phoneNumber).toBe(phoneNumber);
        expect(res.body.orderStatus.name).toBe("NIEZATWIERDZONE");
        expect(res.body.orderItems).toHaveLength(2);
        expect(res.body.orderItems[0].product.name).toBe(product1.name);
        expect(res.body.orderItems[0].product.description).toBe(product1.description);
        expect(Number(res.body.orderItems[0].unitPrice)).toBe(Number(product1.unitPrice));
        expect(res.body.orderItems[1].product.name).toBe(product2.name);
        expect(res.body.orderItems[1].product.description).toBe(product2.description);
        expect(Number(res.body.orderItems[1].unitPrice)).toBe(Number(product2.unitPrice));
    });
}

function addOrderInvalidProductTest() {
    test('Niepoprawne dodanie zamówienia - nieistniejący produkt', async () => {
        const res = await request(app).post('/orders')
            .send({
                userName: userName,
                email: email,
                phoneNumber: phoneNumber,
                items: [
                    { productId: -1, quantity: 1 },
                ],
            });

        expect(res.status).toBe(StatusCodes.NOT_FOUND);
    });
}

function changeOrderInvalidStatusTransitionTest() {
    test('Niepoprawna modyfikacja zamówienia - niedozwolona zmiana statusu', async () => {
        const orderRes = await request(app).post('/orders')
            .send({
                userName: userName,
                email: email,
                phoneNumber: phoneNumber,
                items: [
                    { productId: product1.id, quantity: 1 },
                    { productId: product2.id, quantity: 2 },
                ],
            });

        const orderId = orderRes.body.id;
        let changeOrderStatusRes = await request(app).patch(`/orders/${orderId}/status`)
            .send({
                status: "ZREALIZOWANE"
            });

        expect(changeOrderStatusRes.status).toBe(StatusCodes.CONFLICT);

        changeOrderStatusRes = await request(app).patch(`/orders/${orderId}/status`)
            .send({
                status: "ANULOWANE"
            });

        expect(changeOrderStatusRes.status).toBe(StatusCodes.OK);


        changeOrderStatusRes = await request(app).patch(`/orders/${orderId}/status`)
            .send({
                status: "NIEZATWIERDZONE"
            });

        expect(changeOrderStatusRes.status).toBe(StatusCodes.CONFLICT);

        changeOrderStatusRes = await request(app).patch(`/orders/${orderId}/status`)
            .send({
                status: "ZREALIZOWANE"
            });

        expect(changeOrderStatusRes.status).toBe(StatusCodes.CONFLICT);

    });


}

function changeProductPriceInOrderTest() {
    test('Zmiana ceny produktu bez zmiany ceny zamówienia', async () => {
        const orderRes = await request(app).post('/orders')
            .send({
                userName: userName,
                email: email,
                phoneNumber: phoneNumber,
                items: [
                    { productId: product1.id, quantity: 1 },
                    { productId: product2.id, quantity: 2 },
                ],
            });

        const orderId = orderRes.body.id;

        let orderPriceRes = await request(app).get(`/orders/${orderId}`)

        let totalOrderPrice = orderPriceRes.body.orderItems.reduce(
            (sum, item) => sum + Number(item.unitPrice) * item.quantity,
            0
        );

        expect(totalOrderPrice).toBe(3800);

        const itemChangeRes = await request(app).patch(`/products/${product1.id}`)
            .send({
                unitPrice: 100
            })

        expect(itemChangeRes.status).toBe(StatusCodes.OK);


        orderPriceRes = await request(app).get(`/orders/${orderId}`)

        totalOrderPrice = orderPriceRes.body.orderItems.reduce(
            (sum, item) => sum + Number(item.unitPrice) * item.quantity,
            0
        );

        expect(totalOrderPrice).toBe(3800);
    });
}