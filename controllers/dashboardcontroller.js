const { getdashboard } = require("../service/dashboardservice");

async function Getdashboard(req, res) {
  try {
    const getdata = await getdashboard({ userId: req.user.userId });
    res.status(200).json({ data: getdata, message: "fetched dashboard" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
module.exports = { Getdashboard };
