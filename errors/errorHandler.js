import {AppError} from "./AppError.js";
import {StatusCodes} from "http-status-codes";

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

    console.error(err);
    return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .type('application/problem+json')
        .json({
            type: 'about:blank',
            title: 'Internal Server Error',
            status: 500,
            detail: err.message || 'Wystąpił nieoczekiwany błąd serwera.',
        });
}

