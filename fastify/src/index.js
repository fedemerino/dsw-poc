import Fastify from 'fastify';
import cors from '@fastify/cors';
import JWT from '@fastify/jwt';
import { taskRoutes } from './routes/tasks.route.js';
import { protectedRoutes } from './routes/protected.route.js';
import { userRoutes } from './routes/users.route.js';

const app = Fastify({
  logger: {
    level: 'info',
  },
});

app.register(JWT, {
  secret: 'secret123',
});

app.register(cors, {
  origin: '*',
});

// app.decorateReply
// app.decorateRequest
app.decorate('authenticate', async function (req, res) {
  try {
    await req.jwtVerify();
  } catch (error) {
    req.log.error(error);
    return res.status(401).send({ error: 'Unauthorized' });
  }
});

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.register(taskRoutes, { prefix: '/tasks' });
app.register(protectedRoutes, { prefix: '/protected' });
app.register(userRoutes, { prefix: '/users' });

try {
  await app.listen({ port: 3000});
} catch (err) {
  app.log.error(err);
  await app.close();
  process.exit(1);
}