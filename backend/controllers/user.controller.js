import { fetchLeetCodeData } from "../middlewares/fetchLeetcodeData.js";
import { User } from "../models/user.model.js";
import { createClient } from "redis";

const redisClient = createClient({
    socket: {
        host: "localhost",
        port: 6379
    },
    password: 'password'
});

redisClient.on('error', (err) => console.error('Redis client error', err));

await redisClient.connect();

export const addUser = async (req, res) => {
    try {
        const { username } = req.body;

        const cachedData = await redisClient.get(username);

        if (cachedData) {
            console.log(cachedData)
            return res.status(400).json({
                message: "User already registered",
                success: false
            })
        }

        let user = await User.findOne({ username: username });

        if (user) {
            await redisClient.setEx(username, 300, JSON.stringify(user));
            return res.status(400).json({
                message: "User already registered",
                success: false
            })
        }

        user = await fetchLeetCodeData(username);

        if (!user) {
            return res.status(400).json({
                message: "Invalid username",
                success: false
            })
        }

        await User.create({
            username: user.username,
            totalSolved: user.totalSolved,
            easySolved: user.easySolved,
            mediumSolved: user.mediumSolved,
            hardSolved: user.hardSolved
        })

        await redisClient.setEx(username, 300, JSON.stringify(user));

        return res.status(200).json({
            user,
            success: true
        })

    } catch (error) {
        console.log(error);
    }
}

export const getData = async (req, res) => {
    try {
        const username = req.params.username;

        const cachedData = await redisClient.get(username);

        if (cachedData) {
            console.log(cachedData);
            return res.status(200).json({
                cachedData,
                success: true
            })
        }

        const data = await User.findOne({ username: username }).select("-_id -__v")

        if (!data) {
            return res.status(401).json({
                message: "User not found",
                success: false
            })
        }

        return res.status(200).json({
            data,
            success: true
        })

    } catch (error) {
        console.log(error);
    }
}

export const getAllUserData = async (req, res) => {
    try {
        const data = await User.find().sort({ totalSolved: -1 }).select('-_id -__v');

        return res.status(200).json({
            data
        })

    } catch (error) {
        console.log(error);
    }
}

export const updateUsers = async (req, res) => {
    try {

        const users = await User.find();

        for (const user of users) {
            try {
                const data = await fetchLeetCodeData(user.username);

                await User.findOneAndUpdate(
                    { username: user.username },
                    { ...data }
                )
            } catch (error) {
                console.log(error);
                continue;
                // return res.status(400).json({
                //     message: `Failed to update ${user.username}`
                // })
            }
        }


        return res.status(200).json({
            message: "Updated successfully"
        })


    } catch (error) {
        console.log(error);
    }
}