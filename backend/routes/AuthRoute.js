const express = require('express')
const router = express.Router()
const {Register} = require('../controller/AuthController')

router.post('/',Register);

module.exports = router