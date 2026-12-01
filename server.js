//npm install express


import express from 'express';
import Usuario from './Usuario.js';

const app = express();
app.use(express.json()); // Permite receber JSON no corpo da requisição
app.use(express.static('public')); //adicionar

const usuario = new Usuario();

// CREATE - Criar usuário
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;
  usuario.inserir(nome, email, (erro, resultado) => {
    res.json({ mensagem: 'Criado!', id: resultado.insertId });
  });
});

// READ - Listar todos
app.get('/usuarios', (req, res) => {
  usuario.listar((erro, resultados) => {
    res.json(resultados);
  });
});

// UPDATE - Atualizar por ID
app.put('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;
  usuario.atualizar(id, nome, email, (erro, resultado) => {
    res.json({ mensagem: 'Atualizado!' });
  });
});

// DELETE - Deletar por ID
app.delete('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  usuario.deletar(id, (erro, resultado) => {
    res.json({ mensagem: 'Deletado!' });
  });
});

app.listen(3000, () => {
  console.log('API rodando em http://localhost:3000');
});
