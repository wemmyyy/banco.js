import Connection from './Connection.js';

export default class Usuario {
  constructor() {
    this.db = new Connection();
    this.db.conexao();
  }

  inserir(nome, email, callback) {
    const sql = 'INSERT INTO usuarios (nome, email) VALUES (?, ?)';
    this.db.connection.query(sql, [nome, email], callback);
  }

  listar(callback) {
    const sql = 'SELECT * FROM usuarios';
    this.db.connection.query(sql, callback);
  }

  atualizar(id, nome, email, callback) {
    const sql = 'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?';
    this.db.connection.query(sql, [nome, email, id], callback);
  }

  deletar(id, callback) {
    const sql = 'DELETE FROM usuarios WHERE id = ?';
    this.db.connection.query(sql, [id], callback);
  }
}
