
export  const readWithID = async (req, res) => {
  try {
    const users = await User.find({
      $and: [{ age: { $gt: 18 } }, { name: { $ne: "Pranshu" } }],
    });
    res.status(200).json(users);
  } catch (error) {
    return res.status(400).json(error.message, "User not found");
  };
};