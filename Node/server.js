const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: "localhost",
  user: "ic_user",
  password: "ic_pass",
  database: "ic_dico",
});

app.get("/cognates/:word", (req, res) => {
  const word = req.params.word;

  const query = `
    CALL get_all_relations(?)
  `;

  db.query(query, [word], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send(err);
    }

    res.json(results[0]); // important pour CALL
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});