import {StatusCodes} from "http-status-codes";
import * as productService from "../services/productService.js";

export async function getAllProducts(req, res, next) {
    const products = await productService.getAllProducts();
    res.status(StatusCodes.OK).json(products);
}

export async function getProduct(req, res, next) {
    const product = await productService.getProduct(req.params.id);
    res.status(StatusCodes.OK).json(product);
}

export async function addProduct(req, res) {
    const createdProduct = await productService.createProduct(req.body);
    res.status(StatusCodes.CREATED).json(createdProduct);
}

export async function editProduct(req, res) {
    const updatedProduct = await productService.updateProduct(req.params.id, req.body);
    res.status(StatusCodes.OK).json(updatedProduct);
}