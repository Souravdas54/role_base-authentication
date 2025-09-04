const express = require("express");
const router = express.Router();

const upload = require('../helper/multer')

const Userdata = require('../controllers/rolebaseController');


router.post('/register/user', upload.single('image'),Userdata.signup);


router.post('/signin/user', Userdata.signin)


module.exports = router;
