const transactionmodel = require("../Models/transactionmodel");

async function addtransaction(data) {
  try {
    const savedtransaction = new transactionmodel(data);
    const result = await savedtransaction.save();
    return result;
  } catch (error) {
    throw new Error(error);
  }
}
async function transactionexplorer({ userId, query }) {
  const {
    page = 1,
    limit = 5,
    search,
    category,
    date,
    minAmount,
    maxAmount,
    startDate,
    endDate,
  } = query;
  const filter = { userId };
  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }
  if (category) {
    filter.category = category;
  }
  if (minAmount || maxAmount) {
    filter.amount = {};
    if (minAmount) filter.amount.$gte = Number(minAmount);
    if (maxAmount) filter.amount.$lte = Number(maxAmount);
  }
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }
  const transactions = await transactionmodel
    .find(filter)
    .sort({ date: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  const total = await transactionmodel.countDocuments(filter);
  return {
    total,
    page: Number(page),
    totalpages: Math.ceil(total / limit),
    data: transactions,
  };
}
async function updatetransaction({ userId, transactionId, updateddata }) {
  try {
    const updates = await transactionmodel.findOneAndUpdate(
      {
        userId,
        _id: transactionId,
      },
      updateddata,
      { returnDocument: "after", runValidators: true },
    );
    return updates;
  } catch (error) {
    throw error;
  }
}
async function deletetransaction({ userId, transactionId }) {
  try {
    const todelete = await transactionmodel.findOneAndDelete({
      userId,
      _id: transactionId,
    });
    return todelete;
  } catch (error) {
    throw Error(error);
  }
}
async function getsingletransaction({ userId, transactionId }) {
  const transaction = await transactionmodel.findOne({
    _id: transactionId,
    userId,
  });
  if (!transaction) {
    throw new Error("No transaction found");
  }
  return transaction;
}
module.exports = {
  addtransaction,
  transactionexplorer,
  updatetransaction,
  deletetransaction,
  getsingletransaction,
};
