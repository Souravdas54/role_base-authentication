const express = require('express')
const router = express.Router()

const Userdata = require('../../controllers/rolebaseejs/authEjsController');
const authMiddleware = require('../../middleware/adminMiddleware');


router.get('/',Userdata.index)

router.get('/register/user',Userdata.register)

router.get('/signin/user', Userdata.signin)


router.get('/dashboard/user',authMiddleware("Admin"), Userdata.admindashboard) // ADMIN

router.get('/userdashboard/user',authMiddleware("User"), Userdata.userdashboard) // USER


router.get('/logout', Userdata.logout);


module.exports = router