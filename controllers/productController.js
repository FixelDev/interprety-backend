import {StatusCodes} from "http-status-codes";
import * as productService from "../services/productService.js";

export async function getAllProducts(req, res, next) {
    try {
        const products = await productService.getAllProducts();
        res.status(StatusCodes.OK).json(products);
    } catch (err) {
        next(err);
    }
}

export async function getProduct(req, res, next) {
    try {
        const product = await productService.getProduct(req.params.id);
        res.status(StatusCodes.OK).json(product);
    } catch (err) {
        next(err);
    }
}