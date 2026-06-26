const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const { generateToken } = require('../services/jwtService');

const register = async (req, res) => {

  try {

    const {
      full_name,
      email,
      phone,
      password
    } = req.body;

    const existingUser =
      await User.findUserByEmail(email);

    if (existingUser) {

      return res.status(400).json({
        message: 'User already exists'
      });

    }

    const password_hash =
      await bcrypt.hash(password, 10);

    const user =
      await User.createUser(
        full_name,
        email,
        phone,
        password_hash
      );

    const token =
      generateToken(user.id);

    res.status(201).json({
      token,
      user
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error'
    });

  }

};

const login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const user =
      await User.findUserByEmail(email);

    if (!user) {

      return res.status(404).json({
        message: 'User not found'
      });

    }

    const match =
      await bcrypt.compare(
        password,
        user.password_hash
      );

    if (!match) {

      return res.status(401).json({
        message: 'Wrong Password'
      });

    }

    const token =
      generateToken(user.id);

    res.json({
      token,
      user
    });

  } catch (error) {

    res.status(500).json({
      message: 'Server Error'
    });

  }

};

module.exports = {
  register,
  login
};
