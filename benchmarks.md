npx autocannon -c 100 -d 5 -j http://localhost:3000/ > fastify_root.json
npx autocannon -c 100 -d 5 -j http://localhost:4000/ > hono_root.json

npx autocannon -c 100 -d 5 -j http://localhost:3000/tasks > fastify_tasks.json
npx autocannon -c 100 -d 5 -j http://localhost:4000/tasks > hono_tasks.json

-c/--connections NUM
The number of concurrent connections to use. default: 10.

-d/--duration SEC
The number of seconds to run the autocannon. default: 10.
