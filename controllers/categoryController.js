import {StatusCodes} from "http-status-codes";
import * as categoryService from "../services/categoryService.js";

export async function getAllCategories(req, res, next) {
    const categories = await categoryService.getAllCategories();
    res.status(StatusCodes.OK).json(categories);
}