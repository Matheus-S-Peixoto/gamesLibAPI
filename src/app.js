const express = require('express');
const gamesRouter = require('./routes/gameRoute');

const { loadEnvFile } = require('node:process');
loadEnvFile('./.env');

const port = process.env.PORT || 3000;

const app = express();

//middlewares
app.use(express.json());

//rotas
app.use('/games', gamesRouter);
app.get('/', (req, res) => {
  res.json({ message: "Running"})
});

app.use((err, req, res, next) => {
  console.log(err);
  res.status(err.statusCode || 500).json({ message: err.message });
});

app.listen(port, err => {
  if(err) console.error(err.message);
  console.log(`Listening on port ${port}`);
});