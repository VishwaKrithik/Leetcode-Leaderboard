import express from "express";
import { addUser, getAllUserData, getData, updateUsers } from "../controllers/user.controller.js";

const router = express.Router();

router.route("/get/:username").post(getData);
router.route("/register/user").post(addUser);
router.route('/leaderboard').get(getAllUserData);
router.route('/updateUsers').get(updateUsers);

export default router;