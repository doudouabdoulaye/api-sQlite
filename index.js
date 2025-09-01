const express = require('express');
const app = express();
const tasksRoutes = require('./routes/tasks');

app.use(express.json());
app.use('/api/tasks', tasksRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port : http://localhost:${PORT}/api/tasks`));
