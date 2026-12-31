export const updateUser = async (req, res) => {
  try {
    let { name, age, email } = req.body;
    let user = await User.updateOne({ email }, { name: age }, { new: true });
    res.status(200).json({ message: "every thing is fine " });
  } catch (error) {
    res.status(400).json({ message: error.message });
  };
};
