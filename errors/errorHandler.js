import {AppError} from "./AppError.js";

export function errorHandler(err, req, res, next) {
    if (err instanceof AppError) {
        return res
            .status(err.statusCode)
            .json({
               "type": "about:blank",
               "title": err.title,
               "status": err.statusCode,
               "details": err.message
            });
    }
}