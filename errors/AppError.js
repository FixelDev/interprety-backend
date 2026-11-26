import {getReasonPhrase, StatusCodes} from "http-status-codes";

export class AppError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.title = getReasonPhrase(statusCode);
    }
}

export class BadRequest extends AppError {
    constructor(message) {
        super(StatusCodes.BAD_REQUEST, message);
    }
}

export class NotFound extends AppError {
    constructor(message) {
        super(StatusCodes.NOT_FOUND, message);
    }
}

export class UnprocessableContent extends AppError {
    constructor(message) {
        super(StatusCodes.UNPROCESSABLE_ENTITY, message);
    }
}

export class Conflict extends AppError {
    constructor(message) {
        super(StatusCodes.CONFLICT, message);
    }
}