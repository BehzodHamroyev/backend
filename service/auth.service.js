const bcrypt = require("bcrypt");
const UserDto = require("../dtos/user.dto");
const userModel = require("../model/user.model");

class AuthService {
  async registerUser(userData) {
    const {  email, password } = userData;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      email,
      password: hashedPassword
    });

    const userDto=new UserDto(newUser)

    return userDto;
  }
  async activateUser(activationLink) {
    const user = await userModel.findById(activationLink);
    if (!user) {
      throw new Error("user is not found");
    }

    user.isActive = true;
    await user.save();

  }
}

module.exports = new AuthService();