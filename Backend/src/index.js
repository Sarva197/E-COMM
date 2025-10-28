import express from 'express';
import authRoutes from '../Routes/authRoutes.js';
const app = express();
const port = process.env.PORT || 3000;

app.use('/api/auth', authRoutes);
app.get('/', (req, res) => res.send('Hello Express + TypeScript'));
app.listen(port, () => console.log(`Server listening on ${port}`));