import express from "express";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import {errorHandler} from "./errors/errorHandler.js";
import orderStatusRoutes from "./routes/orderStatusRoutes.js";

const app = express();

app.use(express.json());

app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);
app.use('/orders', orderRoutes);
app.use('/order-statuses', orderStatusRoutes);

// app.use((req, res) => {
//     res
//         .status(StatusCodes.NOT_FOUND)
//         .type('application/problem+json')
//         .json({
//             type: 'about:blank',
//             title: getReasonPhrase(StatusCodes.NOT_FOUND),
//             status: StatusCodes.NOT_FOUND,
//             detail: `Zasób ${req.method} ${req.originalUrl} nie istnieje.`,
//         });
// });
//
// app.use((err, req, res, next) => {
//     const status = err.status || StatusCodes.INTERNAL_SERVER_ERROR;
//
//     res
//         .status(status)
//         .type('application/problem+json')
//         .json({
//             type: 'about:blank',
//             title: getReasonPhrase(status),
//             status,
//             detail: err.message || 'Wystąpił nieoczekiwany błąd serwera.',
//         });
// });

app.use(errorHandler);

export default app;