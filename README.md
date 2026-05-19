Quick Start

1. Make sure MongoDB is running:
   $ mongod

2. Option A - Using the auto-start script:
   $ ./start.sh

   Option B - Manual start (two terminals):
   Terminal 1:
   $ cd server && pnpm run dev

   Terminal 2:
   $ cd client && pnpm run dev

3. Open your browser:
   → http://localhost:5173

API END POINTS

GET /api/todos - Get all todos
GET /api/todos/:id - Get single todo
POST /api/todos - Create new todo
PUT /api/todos/:id - Update todo
DELETE /api/todos/:id - Delete todo
GET /api/health - Health check

URLs
Frontend: http://localhost:5173
Backend: http://localhost:5000
Database: mongodb://localhost:27017/todolist
