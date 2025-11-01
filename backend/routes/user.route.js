import express from "express";
import rateLimit from "express-rate-limit";
import { addUser, getAllUserData, getData, updateUsers } from "../controllers/user.controller.js";

const router = express.Router();

const addUserLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many user additions. Try again after an hour."
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.route("/get/:username").post(getData);
router.route("/register/user").post(addUserLimiter, addUser);
router.route('/leaderboard').get(getAllUserData);
router.route('/updateUsers').get(updateUsers);

export default router;