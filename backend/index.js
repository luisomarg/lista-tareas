const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors'); // Asegúrate de importar cors
const app = express();
const port = 3001;

// Configurar middleware
app.use(cors()); // Habilita CORS para todas las rutas
app.use(express.json());

// Conectar a SQLite
const db = new sqlite3.Database('./tasks.db', (err) => {
  if (err) console.error('Error al conectar a SQLite:', err);
  else console.log('Conectado a SQLite');
});

// Crear tabla de tareas si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed BOOLEAN DEFAULT 0
  )
`);

// Rutas CRUD
app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'El título es requerido' });
  db.run('INSERT INTO tasks (title) VALUES (?)', [title], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, title, completed: false });
  });
});

app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  db.run('UPDATE tasks SET completed = ? WHERE id = ?', [completed, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id, completed });
  });
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Tarea eliminada' });
  });
});

app.listen(port, () => {
  console.log(`Backend corriendo en http://localhost:${port}`);
});