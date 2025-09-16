import { Hono } from 'hono';
import { sign } from 'hono/jwt';
export const usersRouter = new Hono();
const users = [
    {
        username: 'admin',
        password: '123456',
    },
];
usersRouter.post('/login', async (c) => {
    const { username, password } = await c.req.json();
    const user = users.find((user) => user.username === username);
    if (!user) {
        return c.json({ error: 'Invalid credentials' }, 401);
    }
    if (user.password !== password) {
        return c.json({ error: 'Invalid credentials' }, 401);
    }
    const token = await sign({ username, exp: new Date(Date.now() + 1000 * 60 * 60 * 24).getTime() }, 'secretHonoJwt');
    return c.json({ token });
});
