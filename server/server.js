// server.js
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'tarefas_db'
});

db.connect(err => {
  if (err) console.log('Erro:', err);
  else console.log('Conectado ao MySQL');
});

// Rota para adicionar tarefa
app.post('/tarefas', (req, res) => {
  const { texto, prioridade } = req.body;
  db.query('INSERT INTO tarefas (texto, prioridade) VALUES (?, ?)', [texto, prioridade], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ id: result.insertId, texto, prioridade });
  });
});

// Rota para listar tarefas
app.get('/tarefas', (req, res) => {
  db.query('SELECT * FROM tarefas', (err, results) => {
    if (err) return res.status(500).send(err);
    res.send(results);
  });
});

// Rota para remover tarefa por ID
app.delete('/tarefas/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM tarefas WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: 'Tarefa removida com sucesso' });
  });
});

app.listen(3001, () => console.log('Servidor rodando na porta 3001'));
