const RegistrationandLogin = require("../service/Registrationandloginservice");

async function Register(req, res) {
  const { username, email, password } = req.body;
  try {
    const registerobject = await RegistrationandLogin.Registerservice({
      username,
      email,
      password,
    });
    res
      .status(200)
      .json({ data: registerobject, message: "Registration success" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
async function Login(req, res) {
  const { username, email, password } = req.body;
  try {
    const loginresult = await RegistrationandLogin.Loginservice({
      email,
      password,
    });
    res.status(200).json({ data: loginresult, message: "Login successful" });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}

module.exports = { Register, Login };
