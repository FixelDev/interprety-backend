import * as orderStatusController from "../controllers/orderStatusController.js";
import {Router} from "express";

const router = Router();


router.get('/', orderStatusController.getAllOrderStatuses);

export default router;
