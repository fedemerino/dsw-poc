export const protectedRoutes = (app, opts, done) => {
  app.addHook('preHandler', app.authenticate);

  app.get('/', (req, res) => {
    res.send('Protected route');
  });

  done();
};
