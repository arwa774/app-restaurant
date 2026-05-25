module.exports = app => {
  const router = require('express').Router();
  const platController      = require('../controllers/plat.controller');
  const categorieController = require('../controllers/categorie.controller');
  const commandeController  = require('../controllers/commande.controller');

  // ---- Routes Plats ----
  router.post('/plats',                        platController.create);
  router.get('/plats',                         platController.findAll);
  router.get('/plats/search',                  platController.searchByNom);
  router.get('/plats/categorie/:categorieId',  platController.findByCategorie);
  router.get('/plats/:id',                     platController.findOne);
  router.delete('/plats/:id',                  platController.delete);
  router.put('/plats/:id',                     platController.update);

  // ---- Routes Categories ----
  router.post('/categories',       categorieController.create);
  router.get('/categories',        categorieController.findAll);
  router.get('/categories/:id',    categorieController.findOne);
  router.delete('/categories/:id', categorieController.delete);
  router.put('/categories/:id',    categorieController.update);

  // ---- Routes Commandes ----
  router.post('/commandes',       commandeController.create);
  router.get('/commandes',        commandeController.findAll);
  router.get('/commandes/:id',    commandeController.findOne);
  router.delete('/commandes/:id', commandeController.delete);
  router.put('/commandes/:id',    commandeController.update);

  app.use('/api/', router);
};