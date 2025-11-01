import express from "express";
import userRoute from "./routes/user.route.js"
import dotenv from "dotenv";
import connectDb from "./utils/db.js";
import cors from "cors";
import { startUpdateUsersCron } from "./utils/userUpdater.js";

dotenv.config({});

const PORT = 8000;


const app = express();

app.use(cors());
app.use(express.json());

app.get('/', () => {
    message: "I am backend"
})

app.use("/api/v1/test", userRoute);

startUpdateUsersCron();

app.listen(PORT, () => {
    connectDb();
    console.log(`Listening on port ${PORT}`);
});