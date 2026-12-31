import User from "../models/user.model.js";
export const createUser = async (req, res) => {
  try {
    let { name, age, email, username } = req.body;
    const user = await User.create({
      name,
      age,
      email,
      username,
    });
    res.status(201).json({ message: "User created" });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  };
};
