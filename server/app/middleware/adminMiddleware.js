const jwt = require("jsonwebtoken");

const authMiddleware = (role) => {
    return (req, res, next) => {
        try {
            const token = req.cookies?.token;
            if (!token) {
                return res.redirect("/auth/signin/user");
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

            if (role && decoded.role !== role) {
                return res.status(403).send("Access Denied: You don't have permission");
            }

            req.user = decoded;
            next();
        } catch (error) {
            console.error(error);
            return res.redirect("/auth/signin/user");
        }
    };
};

module.exports = authMiddleware;
