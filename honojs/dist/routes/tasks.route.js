import { Hono } from 'hono';
import { v4 as uuidv4 } from 'uuid';
const tasks = [
    {
        id: uuidv4(),
        title: 'Pasear al perro',
        description: 'Pasear al perro a las 10:00',
        completed: false,
    },
    {
        id: uuidv4(),
        title: 'Hacer las compras',
        description: 'Comprar frutas, verduras, carne, etc.',
        completed: false,
    },
];
export const taskRouter = new Hono();
taskRouter.get('/', (c) => {
    console.log('Getting tasks');
    return c.json(tasks);
});
taskRouter.post('/', async (c) => {
    const body = await c.req.json();
    const newTask = {
        id: uuidv4(),
        ...body,
    };
    tasks.push(newTask);
    return c.json(newTask, 201);
});
taskRouter.put('/:id', async (c) => {
    const body = await c.req.json();
    const index = tasks.findIndex((task) => task.id === c.req.param('id'));
    if (index === -1) {
        return c.json({ error: 'Task not found' }, 404);
    }
    const updatedTask = {
        ...tasks[index],
        ...body,
    };
    tasks[index] = updatedTask;
    return c.json(updatedTask, 200);
});
taskRouter.delete('/:id', async (c) => {
    const index = tasks.findIndex((task) => task.id === c.req.param('id'));
    if (index === -1) {
        return c.json({ error: 'Task not found' }, 404);
    }
    tasks.splice(index, 1);
    return c.json({ message: 'Task deleted successfully' }, 200);
});
