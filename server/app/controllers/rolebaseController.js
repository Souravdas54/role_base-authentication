const Userdata = require('../model/rolebaseModel')
const hashPassword = require("../helper/hashPassword");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs')



class AlluserData {
    async signup(req, res) {
        console.log("Request Body:", req.body);
        try {
            const { name, email, phone, city, gender, password } = req.body;

            if (!name || !email || !phone || !city || !password) { // Check all fields
                req.flash('error', "All fields are required");
            }

            const sameEmail = await Userdata.findOne({ email }) // Get Same Email ID
            const validemail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/ // Email validation 

            if (!validemail.test(email)) {
                req.flash('error', "Please enter a valid email address")

            }
            if (sameEmail) {
                req.flash('error', "Email already exists")
            }


            const newImagepath = req?.file ? req?.file?.path?.replace(/\\/g, '/') : null;

            // const validPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


            if (password.length < 6) {
                req.flash(
                    // message: "Password must be at least 8 characters long, include 1 uppercase, 1 lowercase, 1 number, and 1 special character."
                    'error', "Password must be at least 6 characters long."
                );
            }
            const hashingpassword = await hashPassword(password) // Hash Password

            const registerdata = new Userdata({ name, email, phone, gender, city, image: newImagepath, password: hashingpassword });


            const newdata = await registerdata.save();

            res.redirect('/auth/signin/user')

            req.flash('success', "Registration successful");

        } catch (error) {
            console.error("Registration Error:", error);
            req.flash("error", "Registration failed, internal server error",);
        }
    }

    async signin(req, res) {
        // console.log("LOGIN", req.body);

        try {
            const { email, password, } = req.body;

            if (!email || !password) {
                return res.status('error', "Email and password are required");
            }

            const user = await Userdata.findOne({ email });
            const validemail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; // Email validation 

            if (!validemail.test(email)) {
                return res.status('error', "Please enter a valid email address")

            }
            if (!user) {
                return res.status(400), ('error', "Please enter a valid email address")

            }


            const matchPass = await bcrypt.compare(password, user.password);
            if (!matchPass) {
                req.flash('error', "Invalid password    ");
            }

            const token = jwt.sign(
                {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    gender: user.gender,
                    city: user.city,
                    image: user.image,
                    role: user.role,
                },
                process.env.JWT_SECRET_KEY,
                { expiresIn: "30m" }
            );


            // res.cookie('userToken', token, {
            //     httpOnly: true,
            //     // secure: false, // production hole true
            //     maxAge: 30 * 60 * 1000 // 30 min
            // })

            if (user.role === 'Admin') {
                res.cookie('adminToken', token, {
                    httpOnly: true,
                    // secure: false, // production hole true
                    maxAge: 30 * 60 * 1000 // 30 min
                })
                return res.redirect('/auth/dashboard/admin');

            } else {
                res.cookie('userToken', token, {
                    httpOnly: true,
                    // secure: false, // production hole true
                    maxAge: 30 * 60 * 1000 // 30 min
                })
                return res.redirect('/auth/dashboard/user');
            }


        } catch (error) {
            console.error("Signin Error:", error);
            req.flash("error", "Internal server error",);
        }
    }
}
module.exports = new AlluserData()