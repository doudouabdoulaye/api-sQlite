// routes/tasks.js
const express = require('express');
const router = express.Router();
const db = require('../database');

// CREATE (ajouter une tâche)
router.post('/', (req, res) => {
  const { title, completed } = req.body;
  db.run(
    'INSERT INTO tasks (title, completed) VALUES (?, ?)',
    [title, completed ? 1 : 0],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, completed });
    }
  );
});

// READ (toutes les tâches)
router.get('/', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// READ (une tâche par id)
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM tasks WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Task not found' });
    res.json(row);
  });
});

// UPDATE (modifier une tâche)
router.put('/:id', (req, res) => {
  const { title, completed } = req.body;
  db.run(
    'UPDATE tasks SET title = ?, completed = ? WHERE id = ?',
    [title, completed ? 1 : 0, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
      res.json({ id: req.params.id, title, completed });
    }
  );
});

// DELETE (supprimer une tâche)
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  });
});

module.exports = router;
