"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const ApiError_1 = require("../utils/ApiError");
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    if (err instanceof ApiError_1.ApiError) {
        return res.status(err.statusCode).json({
            statusCode: err.statusCode,
            message: err.message,
            details: err.details,
        });
    }
    return res.status(500).send("Internal Server Error.");
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map