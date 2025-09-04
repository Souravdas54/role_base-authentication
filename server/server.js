require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();
const ejs = require('ejs')
const cookieParser = require('cookie-parser')
const session = require('express-session')
const flash = require('connect-flash')

const Dbconnection = require('./app/config/dbCon');
Dbconnection();

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.json()); // Middleware JSON data parse 
app.use(express.urlencoded({ extended: true })); // URL-encoded form data parse ({ extended: true } it means - nested object)
// app.use(express.urlencoded({ extended: false })); // URL-encoded form data parse ({ extended: false } it means - not a nested object)

app.use('./uploads', express.static(path.join(__dirname, '/uploads')))
app.use(express.static(path.join(__dirname, 'public')))

app.use(cookieParser())

app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 30 * 60 * 1000
    }
}))

app.use(flash())
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
});

const userRouter = require("./app/router/authroleRouter");
app.use('/auth', userRouter)


// EJS ROUTER
const ejsRouter = require('./app/router/authEjsRouter/authRouter')
app.use('/auth', ejsRouter);

const PORT = process.env.PORT || 8500;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/auth`));
