const express = require('express')

const router = express.Router()

const userController =  require('../controllers/userController')

router.post('/register', userController.register)
router.post('/login', userController.login)
router.get('/fetch-users', userController.fetchUser)
router.post('/update-user/:id', userController.updateUser)
router.post('/delete-user/:id', userController.deleteUser)

module.exports = router