import express from 'express';
import {
  register,
  login
  // ...other controllers
} from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
// ...other routes

export default router;
