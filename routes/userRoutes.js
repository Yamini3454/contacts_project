import { Router } from 'express';
import userController from '../controllers/userController.js';
import validateToken from '../middleware/validateTokenHandler.js';

const router = Router();

const {registerUser, loginUser, currentUser} = userController;

router.post('/register',  registerUser);

router.post('/login', loginUser);

router.get('/current', validateToken, currentUser);

export default router; 