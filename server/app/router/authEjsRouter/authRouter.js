const express = require('express')
const router = express.Router()

const Userdata = require('../../controllers/rolebaseejs/authEjsController');
const {adminAuthorize,userAuthorize} = require('../../middleware/adminMiddleware');


router.get('/', Userdata.index)

router.get('/register/user', Userdata.register)

router.get('/signin/user', Userdata.signin)


router.get('/dashboard/admin', adminAuthorize, Userdata.admindashboard) // ADMIN

router.get('/dashboard/user', userAuthorize, Userdata.userdashboard) // USER

// router.get('/logout', Userdata.logout);

router.get('/logout/admin', Userdata.adminlogout);
router.get('/logout/user', Userdata.userlogout);


module.exports = router