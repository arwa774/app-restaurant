const db = require('../config/db');
const Plat = db.plats;

// Ajouter un plat
exports.create = (req, res) => {
  const { nom, description, prix, categorie } = req.body;
  if (!nom || !description || !prix) {
    return res.status(400).send({ message: 'content can not be empty' });
  }
  const newPlat = new Plat({
    nom: nom,
    description: description,
    prix: prix,
    categorie: categorie
  });
  newPlat.save().then((data) => {
    res.status(200).send({ message: 'successfully created plat' });
  }).catch(err => { console.log(err); });
};

// Consulter liste des plats (avec populate categorie)
exports.findAll = (req, res) => {
  Plat.find({}).populate('categorie').then((data) => {
    res.send(data);
  }).catch((err) => { console.log(err); });
};

// Consulter un plat par id
exports.findOne = (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).send({ message: 'content is required' });
  }
  Plat.findById(id).populate('categorie').then((data) => {
    if (!data) {
      return res.status(404).send({ message: 'Plat not found' });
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
  Plat.findByIdAndDelete(id).then((data) => {
    if (!data) {
      return res.status(404).send({ message: 'Plat not found' });
    }
    res.status(200).send({ message: 'Plat was successfull deleted' });
  });
};

// Modification
exports.update = (req, res) => {
  const id = req.params.id;
  const { nom, description, prix, categorie, disponible } = req.body;
  if (!id || !nom || !description || !prix) {
    return res.status(400).send({ message: 'content is required' });
  }
  Plat.findByIdAndUpdate(id,
    { nom: nom, description: description, prix: prix, categorie: categorie, disponible: disponible },
    { useFindAndModify: false }).then((data) => {
    if (!data) {
      return res.status(404).send({ message: `Can not update Plat with id=${id}` });
    }
    res.status(200).send({ message: 'Plat was successfully updated' });
  }).catch((err) => { console.log(err); });
};

// Recherche par nom
exports.searchByNom = (req, res) => {
  const nom = req.query.nom;
  Plat.find({ nom: { $regex: nom, $options: 'i' } }).populate('categorie').then((data) => {
    res.send(data);
  }).catch((err) => { console.log(err); });
};

// Filtre par catégorie
exports.findByCategorie = (req, res) => {
  const categorieId = req.params.categorieId;
  Plat.find({ categorie: categorieId }).populate('categorie').then((data) => {
    res.send(data);
  }).catch((err) => { console.log(err); });
};