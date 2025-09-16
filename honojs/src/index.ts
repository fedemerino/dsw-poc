import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { jwt } from 'hono/jwt';
import { taskRouter } from './routes/tasks.route.js';
import { usersRouter } from './routes/users.route.js';
import { protectedRouter } from './routes/protected.route.js';

const app = new Hono();

app.use('*', cors());
app.use('*', logger());

app.get('/', (c) => {
  return c.text('Hello Hono!');
});

app.use('/protected', (c, next) => {
  const jwtMiddleware = jwt({
    secret: 'secretHonoJwt',
  });
  return jwtMiddleware(c, next);
});

app.route('/tasks', taskRouter);
app.route('/users', usersRouter);
app.route('/protected', protectedRouter);

serve(
  {
    fetch: app.fetch,
    port: 4000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
