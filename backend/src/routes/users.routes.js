import { Router } from "express";
import { login, register,history, addHistory } from "../controller/users.controller.js";


const router = Router();
router.route("/login").post(login);
router.route("/register").post(register);
router.route("/add_to_activity").post(addHistory);
router.route("/get_all_activity").get(history);

export default router;