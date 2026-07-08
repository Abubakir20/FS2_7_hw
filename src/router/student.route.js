import { Router } from 'express';
import { createStudent, findAll, findById, update, remove } from '../controller/student.controller.js';
const router = Router();

router
    .get('/', findAll)
    .get('/:id', findById)
    .post('/', createStudent)
    .patch('/:id', update)
    .delete('/:id', remove)



export default router;