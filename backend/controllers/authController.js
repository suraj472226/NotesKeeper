import bcrypt from "bcrypt";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// SignUp Route
export const signup = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Create a new user
        const user = await User.create({
            email,
            password: hashedPassword
        });

        // Generate a token
        const token = generateToken(user._id);
        res.status(201).json({ token });
    } catch (error) {
        next(error);
    }
};

// login route
export const login = async (req, res, next) => {
    try {
        const { email, password} = req.body;
        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid credentials" });
        }
        // Check if password is correct
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid credentials" });
        }
        // Generate a token
        const token = generateToken(user._id);
        res.json({ token });
    } catch (error) {
        next(error);
    }
}