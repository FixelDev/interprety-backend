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

app.use(errorHandler);

export default app;