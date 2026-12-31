
export const readController = async (req, res) => {
  try {
    const users = await User.findOne({ username: req.params.username });
    // res.status(200).json({message : 'successfully'});
    res.status(200).json(users);
  } catch (error) {
    return res.status(400).json({ message: error });
  }
}