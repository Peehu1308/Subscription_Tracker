import {Router} from 'express';
import { RegisterUser, LoginUser, Logout } from '../controllers/authController.js';

const router = Router();
router.post('/register',RegisterUser);
router.post('/login',LoginUser);
router.post('/logout',Logout);