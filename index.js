import Usuario from './Usuario.js';

const usuario = new Usuario();

// 1. Inserir
usuario.inserir('João Silva', 'joao@email.com', (erro, resultado) => {
  console.log('Inserido! ID:', resultado.insertId);
});
/*
// 2. Listar todos
usuario.listar((erro, resultados) => {
  console.log(resultados);
});

// 3. Atualizar (ID 1)
usuario.atualizar(1, 'João Souza', 'joao.novo@email.com', (erro, resultado) => {
  console.log('Atualizado!');
});

// 4. Deletar (ID 1)
usuario.deletar(1, (erro, resultado) => {
  console.log('Deletado!');
});
*/