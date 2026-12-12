const { Schema } = require("mongoose");

const FundTransactionSchema = new Schema({
  userId: { type: String, required: true },
  type: { type: String, enum: ["Deposit", "Withdrawal"], required: true },
  method: { type: String, required: true },
  transactionId: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, default: "Success" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = { FundTransactionSchema };
