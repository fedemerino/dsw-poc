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

export const getTasks = async (req, res) => {
  req.log.info('Getting tasks');
  res.status(200).send(tasks);
};

export const createTask = async (req, res) => {
  const newTask = {
    id: uuidv4(),
    ...req.body,
  };
  tasks.push(newTask);
  res.status(201).send(newTask);
};

export const updateTask = async (req, res) => {
  const index = tasks.findIndex((task) => task.id === req.params.id);
  if (index === -1) {
    return res.status(404).send({ error: 'Task not found' });
  }
  const updatedTask = {
    ...tasks[index],
    ...req.body,
  };
  tasks[index] = updatedTask;
  res.status(200).send(updatedTask);
};

export const deleteTask = async (req, res) => {
  const index = tasks.findIndex((task) => task.id === req.params.id);
  if (index === -1) {
    return res.status(404).send({ error: 'Task not found' });
  }
  tasks.splice(index, 1);
  res.status(200).send({ message: 'Task deleted successfully' });
};
