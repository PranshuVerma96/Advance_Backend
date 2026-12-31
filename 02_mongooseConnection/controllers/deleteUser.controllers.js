export const deleteUser = async (req, res) => {
  try {
    let { username } = req.body;
    let { user } = await User.deleteOne({ username });
    res.status(200).json(user);
  } catch (error) {
    res.send({ message: "User not found" });
  }
};
