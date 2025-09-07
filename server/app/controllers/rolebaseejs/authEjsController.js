
const jwt = require('jsonwebtoken')

class AuthEjsController {
    async index(req, res) {
        try {
            res.render('index', {
                title: 'Home page',
                user: null || null,
            })
        } catch (error) {
            console.log(error);

        }
    }
    async register(req, res) {
        try {
            res.render('register', {
                title: "Sign Up",
                user: null || null,
            })
        } catch (error) {
            console.log(error);

        }
    }

    async signin(req, res) {
        try {
            res.render('login', {
                title: 'Sign In',
                user: null || null,
            })
        } catch (error) {
            console.log(error);

        }
    }

    async admindashboard(req, res) {
        try {
            res.render('dashboard', {
                title: "Admin Dashboard",
                user: req.user,
            });
        } catch (error) {
            console.log(error);

        }
    }

    async userdashboard(req, res) {
        console.log(req);

        try {
            res.render("userdashboard", {
                title: "User Dashboard",
                user: req.user
            });
        } catch (error) {
            console.log(error);

        }
    }

    // async logout(req, res) {
    //     try {
    //         if (req.cookies.adminToken) {
    //             res.clearCokie("adminToken");
    //         }

    //         if (req.cookies.userToken) {
    //             res.clearCookie("userToken");
    //         }
    //         return res.redirect("/auth/signin/user");
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }
    async adminlogout(req, res) {
        try {
            res.clearCookie("adminToken");
    return res.redirect("/auth/signin/user");
        } catch (error) {
            console.log(error);

        }

    }
    async userlogout(req, res) {
        try {
    res.clearCookie("userToken");
            return res.redirect("/auth/signin/user");
        } catch (error) {
            console.log(error);

        }
    }
}

module.exports = new AuthEjsController()