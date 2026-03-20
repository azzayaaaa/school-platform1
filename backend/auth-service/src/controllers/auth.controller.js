const authService = require('../services/auth.service');
const UserDTO = require('../dto/user.dto');

exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json(new UserDTO(user));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { token, user } = await authService.login(req.body.email, req.body.password);
    res.json({ 
      token, 
      user: new UserDTO(user) 
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};