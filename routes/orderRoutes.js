import {Router} from "express";
import * as orderController from "../controllers/orderController.js";

const router = Router();

router.get('/', orderController.getAllOrders);
router.get('/:id', orderController.getOrder);
router.post('/', orderController.addOrder);
router.patch('/:id/status', orderController.changeOrderStatus);

export default router;
