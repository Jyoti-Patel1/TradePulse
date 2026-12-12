const { model } = require("mongoose");
const { FundTransactionSchema } = require("../schemas/FundTransactionSchema");

const FundTransactionModel = model("fundtransaction", FundTransactionSchema);

module.exports = { FundTransactionModel };
