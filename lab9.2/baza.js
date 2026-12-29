const mysql = require('mysql');

// podrazumijevane XAMPP postavke: korisnik root bez šifre
module.exports = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'wt_lab9',
  charset: 'utf8mb4'
});
