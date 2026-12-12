const User = require("../model/UserModel");
require("dotenv").config();
const jwt = require("jsonwebtoken");

// Shared helper to verify the JWT cookie and look up the user
async function verifyTokenFromCookie(req) {
    const token = req.cookies.token;
    if (!token) return null;

    const data = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await User.findById(data.id).select("username email");
    return user || null;
}

// Verify the JWT cookie and return basic user info for the dashboard
module.exports.userVerification = async (req, res) => {
    try {
        const user = await verifyTokenFromCookie(req);
        if (!user) {
            return res.json({ status: false });
        }

        return res.json({
            status: true,
            user: {
                username: user.username,
                email: user.email,
            },
        });
    } catch {
        return res.json({ status: false });
    }
};

// Block unauthenticated API requests to trading & portfolio routes
module.exports.requireAuth = async (req, res, next) => {
    try {
        const user = await verifyTokenFromCookie(req);
        if (!user) {
            return res.status(401).json({ error: "Please login to start trading" });
        }

        req.userId = user._id;
        req.user = user;
        next();
    } catch {
        return res.status(401).json({ error: "Invalid or expired session. Please login." });
    }
};
