import { Router, type IRouter } from "express";
import healthRouter from "./health";
import serversRouter from "./servers";
import connectionRouter from "./connection";
import statsRouter from "./stats";
import accountRouter from "./account";

const router: IRouter = Router();

router.use(healthRouter);
router.use(serversRouter);
router.use(connectionRouter);
router.use(statsRouter);
router.use(accountRouter);

export default router;
