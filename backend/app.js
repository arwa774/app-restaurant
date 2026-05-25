const express  = require('express');
const database = require('./config/db');
require('dotenv').config();

const app = express();

const cors = require('cors');
app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send({ message: 'Hello World!' });
});

require('./routes/routes')(app);

app.listen(process.env.PORT, () => {
  console.log('listening on port', process.env.PORT);
});