const mongoose = require('mongoose');

const commandeSchema = new mongoose.Schema({
  items: [
    {
      plat: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plat',
        required: true
      },
      quantite: {
        type: Number,
        required: true,
        default: 1
      },
      prixUnitaire: {
        type: Number,
        required: true
      }
    }
  ],
  total: {
    type: Number,
    default: 0
  },
  statut: {
    type: String,
    enum: ['en attente', 'en cours', 'terminée'],
    default: 'en attente'
  },
  numeroTable: {
    type: Number
  }
}, { timestamps: true });

module.exports = mongoose.model('Commande', commandeSchema);