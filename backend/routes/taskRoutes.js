import express from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  parseVoiceTranscript,
  getTaskStats,
} from '../controllers/taskController.js';

const router = express.Router();

// Task CRUD routes
router.get('/', getTasks);
router.get('/stats', getTaskStats);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

// AI parsing route
router.post('/parse-voice', parseVoiceTranscript);

export default router;
