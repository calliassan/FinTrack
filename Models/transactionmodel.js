const mongoose = require("mongoose");
const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100,
  },
  amount: {
    type: Number,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["food", "entertainment", "bills", "rent", "others"],
  },
  date: {
    type: Date,
    required: true,
  },
  notes: {
    type: String,
    trim: true,
  },
});
const transactionmodel = mongoose.model("Transaction", transactionSchema);
module.exports = transactionmodel;
