import mysql from 'mysql2';

export default class Connection {
    conexao() {
    this.connection = mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'banco'
    });

    this.connection.connect();
  }

}