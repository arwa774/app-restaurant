const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('connected to database');
  })
  .catch(err => {
    console.log(err);
  });

const db = {};
db.mongoose = mongoose;
db.plats      = require('../models/plat.model');
db.categories = require('../models/categorie.model');
db.commandes  = require('../models/commande.model');

module.exports = db;