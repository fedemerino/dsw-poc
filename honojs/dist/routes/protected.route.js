import { Hono } from 'hono';
export const protectedRouter = new Hono();
protectedRouter.get('/', (c) => {
    return c.json({ message: 'Protected route' });
});
