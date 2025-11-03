import express from 'express'
import { loginController } from '../controllers/auth/loginController.js'

const rounter = express.Router()

router.post('/login',loginController ) 
    
export default rounter