const users = [
  {
    username: 'admin',
    password: '123456',
  },
];

const userInputSchema = {
  type: 'object',
  properties: {
    username: { type: 'string' },
    password: { type: 'string' },
  },
  required: ['username', 'password'],
};

const userResponseSchema = {
  200: {
    type: 'object',
    properties: {
      token: { type: 'string' },
    },
  },
};

export const userRoutes = (app, opts, done) => {
  app.post(
    '/login',
    { schema: { body: userInputSchema, response: userResponseSchema } },
    (req, res) => {
      const { username, password } = req.body;

      const user = users.find((user) => user.username === username);
      if (!user) {
        return res.status(401).send({ error: 'Invalid credentials' });
      }
      if (user.password !== password) {
        return res.status(401).send({ error: 'Invalid credentials' });
      }
      const token = app.jwt.sign({ username }, 'secret123', {
        expiresIn: '1h',
      });
      res.status(200).send({ token });
    }
  );
  done();
};
