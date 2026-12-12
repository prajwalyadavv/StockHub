const User = require("../model/UserModel");
const { createSecretToken } = require("../util/SecretToken");
const bcrypt = require("bcryptjs");

// Use cross-site HTTPS cookie settings in production (Vercel <-> Render), lax locally
function getCookieOptions(includeMaxAge = true) {
    const isProd = process.env.NODE_ENV === "production";
    const options = {
        httpOnly: false,
        sameSite: isProd ? "none" : "lax",
        secure: isProd,
    };

    if (includeMaxAge) {
        options.maxAge = 3 * 24 * 60 * 60 * 1000;
    }

    return options;
}

module.exports.Signup = async (req, res) => {
    try {
        const { email, password, username } = req.body;
        if (!email || !password || !username) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: "User already exists" });
        }

        const user = await User.create({ email, password, username });
        const token = createSecretToken(user._id);
        res.cookie("token", token, getCookieOptions(true));

        return res.status(201).json({
            message: "User signed up successfully",
            success: true,
            user: { id: user._id, email: user.email, username: user.username },
        });
    } catch (error) {
        console.error("Signup error:", error);
        return res.status(500).json({ success: false, message: "Signup failed. Please try again." });
    }
};

module.exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "Incorrect password or email" });
        }

        const auth = await bcrypt.compare(password, user.password);
        if (!auth) {
            return res.json({ success: false, message: "Incorrect password or email" });
        }

        const token = createSecretToken(user._id);
        res.cookie("token", token, getCookieOptions(true));

        return res.status(200).json({
            message: "User logged in successfully",
            success: true,
            user: { id: user._id, email: user.email, username: user.username },
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ success: false, message: "Login failed. Please try again." });
    }
};

module.exports.Logout = (req, res) => {
    res.clearCookie("token", getCookieOptions(false));
    return res.json({ success: true, message: "Logged out successfully" });
};
