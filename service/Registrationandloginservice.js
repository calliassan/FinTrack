const usersmodel = require("../Models/usermodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
class RegistrationandLogin {
  constructor() {}
  static async Registerservice({ username, email, password }) {
    try {
      const existinguser = await this.finduser(email);
      if (existinguser) {
        throw new Error("User already exists");
      }
      const hashedone = await this.protectedpassword(password);
      const createobject = new usersmodel({
        username,
        email,
        password: hashedone,
      });
      const response = await createobject.save();
      return response;
    } catch (error) {
      throw new Error(error.message);
    }
  }
  static async protectedpassword(password) {
    try {
      const saltrounds = await bcrypt.genSalt(10);
      const hashedpassword = await bcrypt.hash(password, saltrounds);
      return hashedpassword;
    } catch (error) {
      throw new Error(error.message);
    }
  }
  static async finduser(email) {
    try {
      const findUser = await usersmodel.findOne({ email });
      return findUser;
    } catch (error) {
      throw new Error(error.message);
    }
  }
  static async Loginservice({ email, password }) {
    const user = await this.finduser(email);
    if (!user) {
      throw new Error("Cant find user");
    }
    try {
      const matchpassword = await bcrypt.compare(password, user.password);
      if (!matchpassword) {
        throw new Error("Credentials not matching, not authorized");
      } else {
        const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
          expiresIn: "1h",
        });
        const userobject = user.toObject();
        delete userobject.password;
        return { user: userobject, token };
      }
    } catch (error) {
      throw new Error(error.message);
    }
  }
}
module.exports = RegistrationandLogin;
