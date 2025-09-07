const jwt = require("jsonwebtoken");


function adminAuthorize(req, res, next) {
    const token = req.cookies.adminToken;
    if (!token) return res.redirect("/signin/user");

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (decoded.role !== "Admin") {
            return res.status(403).send("Access Denied: Admin only");
        }
        req.user = decoded;
        next();
    } catch (err) {
        console.error("Admin Auth Error:", err.message);
        return res.redirect("/auth/signin/user");
    }
}


function userAuthorize(req, res, next) {
    const token = req.cookies.userToken;
    if (!token) return res.redirect("/auth/signin/user");

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (decoded.role !== "User") {
            return res.status(403).send("Access Denied: User only");
        }
        req.user = decoded;
        next();
    } catch (err) {
        console.error("User Auth Error:", err.message);
        return res.redirect("/signin/user");
    }
}

module.exports = { adminAuthorize, userAuthorize };
