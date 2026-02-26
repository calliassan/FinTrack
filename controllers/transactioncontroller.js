const {
  addtransaction,
  transactionexplorer,
  updatetransaction,
  deletetransaction,
  getsingletransaction,
} = require("../service/transactionservice");

async function Addtransaction(req, res) {
  try {
    const createtransaction = await addtransaction({
      ...req.body,
      userId: req.user.userId,
    });
    res
      .status(200)
      .json({ data: createtransaction, message: "Successfully added" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function Transactionexplorer(req, res) {
  try {
    const explore = await transactionexplorer({
      userId: req.user.userId,
      query: req.query,
    });
    res.status(200).json({ data: explore });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function Updatetransaction(req, res) {
  const updatedbody = req.body;
  try {
    const result = await updatetransaction({
      userId: req.user.userId,
      transactionId: req.params.id,
      updateddata: updatedbody,
    });
    res.status(200).json({ data: result, message: "Success" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function DeleteTransaction(req, res) {
  try {
    const deleted = await deletetransaction({
      userId: req.user.userId,
      transactionId: req.params.id,
    });
    res.status(200).json({ data: deleted, message: "deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function getsingtransaction(req, res) {
  console.log(req.params);
  try {
    const result = await getsingletransaction({
      userId: req.user.userId,
      transactionId: req.params.id,
    });
    res.status(200).json({ data: result, message: "Successful fetched" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
module.exports = {
  Addtransaction,
  Transactionexplorer,
  Updatetransaction,
  DeleteTransaction,
  getsingtransaction,
};
