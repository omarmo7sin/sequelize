const User = require("../models/user.js");
const validateSignup = require("../validations/user.validation.js");


const signup = async (req, res) => {
  try {
    const validationError = validateSignup(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const newUser = User.build({
      name,
      email,
      password,
      role,
    });

    await newUser.save();

    return res.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Validation error",
      errors: error.errors
        ? error.errors.map((err) => err.message)
        : error.message,
    });
  }
};

// ======= Create or Update by PK=======
const createOrUpdateUser = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const [user, created] = await User.upsert(
      {
        id,
        ...req.body,
      },
      {
        validate: false,
      },
    );

    return res.status(200).json({
      message: "User created or updated successfully",
      user,
      created,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ============ Find User by Email===========
const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ===== Find User by PK =========
const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: {
        exclude: ["role"],
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  signup,
  createOrUpdateUser,
  getUserByEmail,
  getUserById,
};
