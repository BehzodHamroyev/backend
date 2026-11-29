const authService = require("../service/auth.service");

class AuthController {
  async register(req, res, next) {
    try {
      const registeredUser = await authService.registerUser(req.body);
      res.status(201).json(registeredUser);
    } catch (error) {
      console.log(error);
    }
  }

  async activate(req, res, next) {
    try {
      const userId = req.params.id;
      await authService.activateUser(userId);
      res.status(200).json({ message: "Account activated successfully" });
    } catch (error) {
      console.log(error);
    }
  }
}

module.exports = new AuthController();
