const db = require('../config/db');
const Categorie = db.categories;

// Ajouter une catégorie
exports.create = (req, res) => {
  const { nom, description } = req.body;
  if (!nom) {
    return res.status(400).send({ message: 'content can not be empty' });
  }
  const newCategorie = new Categorie({ nom: nom, description: description });
  newCategorie.save().then((data) => {
    res.status(200).send({ message: 'successfully created categorie' });
  }).catch(err => { console.log(err); });
};

// Consulter liste des catégories
exports.findAll = (req, res) => {
  Categorie.find({}).then((data) => {
    res.send(data);
  }).catch((err) => { console.log(err); });
};

// Consulter une catégorie par id
exports.findOne = (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).send({ message: 'content is required' });
  }
  Categorie.findById(id).then((data) => {
    if (!data) {
      return res.status(404).send({ message: 'Categorie not found' });
    }
    res.send(data);
  }).catch((err) => { console.log(err); });
};

// Suppression
exports.delete = (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).send({ message: 'content is required' });
  }
  Categorie.findByIdAndDelete(id).then((data) => {
    if (!data) {
      return res.status(404).send({ message: 'Categorie not found' });
    }
    res.status(200).send({ message: 'Categorie was successfull deleted' });
  });
};

// Modification
exports.update = (req, res) => {
  const id = req.params.id;
  const { nom, description } = req.body;
  if (!id || !nom) {
    return res.status(400).send({ message: 'content is required' });
  }
  Categorie.findByIdAndUpdate(id,
    { nom: nom, description: description },
    { useFindAndModify: false }).then((data) => {
    if (!data) {
      return res.status(404).send({ message: `Can not update Categorie with id=${id}` });
    }
    res.status(200).send({ message: 'Categorie was successfully updated' });
  }).catch((err) => { console.log(err); });
};