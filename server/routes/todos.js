import express from 'express';
import Todo from '../models/Todo.js';

const router = express.Router();

// Get all todos
router.get('/', async (req, res, next) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (error) {
    next(error);
  }
});

// Get single todo
router.get('/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      const error = new Error('Todo not found');
      error.status = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
});

// Create todo
router.post('/', async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      const error = new Error('Title is required');
      error.status = 400;
      throw error;
    }

    const todo = new Todo({
      title,
      description: description || '',
    });

    await todo.save();
    res.status(201).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
});

// Update todo
router.put('/:id', async (req, res, next) => {
  try {
    const { title, description, completed } = req.body;

    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      const error = new Error('Todo not found');
      error.status = 404;
      throw error;
    }

    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    await todo.save();
    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
});

// Delete todo
router.delete('/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      const error = new Error('Todo not found');
      error.status = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
