const mongoose = require("mongoose");
const transactionmodel = require("../Models/transactionmodel");

async function getdashboard({ userId }) {
  try {
    const objectId = new mongoose.Types.ObjectId(userId);
    const totalexpense = await transactionmodel.aggregate([
      { $match: { userId: objectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const catagorybreakdown = await transactionmodel.aggregate([
      { $match: { userId: objectId } },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
    ]);
    const recenttransactions = await transactionmodel
      .find({ userId })
      .sort({
        date: -1,
      })
      .limit(5);
    return {
      totalexpense: totalexpense[0]?.total || 0,
      catagoryBreakdown: catagorybreakdown,
      recentTransactions: recenttransactions,
    };
  } catch (error) {
    throw Error(error.message);
  }
}
module.exports = { getdashboard };
