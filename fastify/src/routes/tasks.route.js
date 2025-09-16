import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/tasks.controller.js';

const taskInputSchema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    description: { type: 'string' },
    completed: { type: 'boolean' },
  },
  required: ['title', 'description', 'completed'],
  additionalProperties: false,
};

const taskResponseSchema = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      id: { type: 'string' },
      title: { type: 'string' },
      description: { type: 'string' },
      completed: { type: 'boolean' },
    },
    required: ['id', 'title', 'description', 'completed'],
  },
};

export const taskRoutes = (fastify, opts, done) => {
  fastify.get(
    '/',
    {
      schema: {
        response: { 200: taskResponseSchema},
      },
    },
    getTasks
  );

  fastify.post(
    '/',
    {
      schema: { body: taskInputSchema },
      response: { 201: taskResponseSchema },
    },
    createTask
  );

  fastify.put(
    '/:id',
    {
      schema: { body: taskInputSchema },
      response: { 200: taskResponseSchema },
    },
    updateTask
  );

  fastify.delete(
    '/:id',
    {
      schema: {
        response: {
          200: {
            type: 'object',
            properties: {
              message: { type: 'string' },
            },
            required: ['message'],
          },
        },
      },
    },
    deleteTask
  );
  done();
};
