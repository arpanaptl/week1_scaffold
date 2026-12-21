const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, unique: true },
  quantity: { type: Number, min: 0, default: 0 },
  location: { type: String, default: 'main' }
}, { timestamps: true, collection: 'shared_inventory' });

module.exports = mongoose.model('Inventory', inventorySchema);
