const db = require('../config/db');
const Commande = db.commandes;
const Plat = db.plats;

// calcul automatique du total
exports.create = (req, res) => {
  const { items, numeroTable } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).send({ message: 'content can not be empty' });
  }

  // Calcul du total de la commande
  let total = 0;
  items.forEach(item => {
    total += item.prixUnitaire * item.quantite;
  });

  const newCommande = new Commande({
    items: items,
    total: total,
    numeroTable: numeroTable
  });

  newCommande.save().then((data) => {
    res.status(200).send({ message: 'successfully created commande', total: total });
  }).catch(err => { console.log(err); });
};

// Consulter liste des commandes
exports.findAll = (req, res) => {
  Commande.find({}).populate('items.plat').then((data) => {
    res.send(data);
  }).catch((err) => { console.log(err); });
};

// Consulter une commande par id
exports.findOne = (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).send({ message: 'content is required' });
  }
  Commande.findById(id).populate('items.plat').then((data) => {
    if (!data) {
      return res.status(404).send({ message: 'Commande not found' });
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
  Commande.findByIdAndDelete(id).then((data) => {
    if (!data) {
      return res.status(404).send({ message: 'Commande not found' });
    }
    res.status(200).send({ message: 'Commande was successfull deleted' });
  });
};

// Modification du statut
exports.update = (req, res) => {
  const id = req.params.id;
  const { statut } = req.body;
  if (!id || !statut) {
    return res.status(400).send({ message: 'content is required' });
  }
  Commande.findByIdAndUpdate(id,
    { statut: statut },
    { useFindAndModify: false }).then((data) => {
    if (!data) {
      return res.status(404).send({ message: `Can not update Commande with id=${id}` });
    }
    res.status(200).send({ message: 'Commande was successfully updated' });
  }).catch((err) => { console.log(err); });
};