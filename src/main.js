import express from 'express';
import { config } from 'dotenv';

config();

import { connectDB } from './config/db.js';
import Student from './schema/student.schema.js';
import router from './router/student.route.js';

const app = express();
const PORT = Number(process.env.API_PORT);

app.use(express.json());

await connectDB();

app.use('/', router);


app.listen(PORT, () => console.log('Server is running on port', PORT));