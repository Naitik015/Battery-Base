const mongoose = require('mongoose');
const warrantySchema = new mongoose.Schema({
  productType: String,
  serialNumber: String,
  dateOfPurchase: Date,
  dealerName: String,
  customerName: String,
  customerEmail: String
});
module.exports = mongoose.model('Warranty', warrantySchema);
