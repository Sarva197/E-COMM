import express from 'express';
import { login } from '../Controller/authController.js';

const router = express.Router();

// Authentication Routes
router.post('/login', login);
router.post('/register', (req, res) => {
    res.send('Register route - To be implemented');
});
router.post('/logout', (req, res) => {
    res.send('Logout route - To be implemented');
});

// Optional: Password reset routes
router.post('/forgot-password', (req, res) => {
    res.send('Forgot password route - To be implemented');
});
router.post('/reset-password', (req, res) => {
    res.send('Reset password route - To be implemented');
});

// Optional: Profile management
router.get('/profile', (req, res) => {
    res.send('Get profile route - To be implemented');
});
router.put('/profile', (req, res) => {
    res.send('Update profile route - To be implemented');
});

export default router;
