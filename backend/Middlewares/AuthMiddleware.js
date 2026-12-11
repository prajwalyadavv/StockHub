const User = require("../model/UserModel");
require("dotenv").config();
const jwt = require("jsonwebtoken");

// Verify the JWT cookie and return basic user info for the dashboard
module.exports.userVerification = async (req, res) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.json({ status: false });
        }

        const data = jwt.verify(token, process.env.TOKEN_KEY);
        const user = await User.findById(data.id).select("username email");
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
