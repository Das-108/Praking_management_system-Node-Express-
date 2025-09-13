const express = require('express')
const router = express.Router()


const { vechileList,vechileEntry,vechileExit } = require('../controllers/controller')
const { registerUser, loginUser } = require('../controllers/auth')

router.route('/').get(vechileList).post(vechileEntry)
router.post('/register', registerUser)
router.post('/login', loginUser)
router.route('/:id').patch(vechileExit)


module.exports = router