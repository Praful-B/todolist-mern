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

API END POINTS<br>
<br>
GET /api/todos - Get all todos <br>
GET /api/todos/:id - Get single todo <br>
POST /api/todos - Create new todo <br>
PUT /api/todos/:id - Update todo <br>
DELETE /api/todos/:id - Delete todo <br>
GET /api/health - Health check <br>

URLs<br>
Frontend: http://localhost:5173 <br>
Backend: http://localhost:5000 <br>
Database: mongodb://localhost:27017/todolist <br>
