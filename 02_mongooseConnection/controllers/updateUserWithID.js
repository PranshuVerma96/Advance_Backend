export const updateUserWithID = async (req, res) => {
  try {
    let { name, age } = req.body;
    let { id } = req.params;
    let user = await User.findByIdAndUpdate(id, { name, age }, { new: true });

    res.status(200).json(user);
  } catch (error) {
    return res.status(400).json(error.message);
  };
};
