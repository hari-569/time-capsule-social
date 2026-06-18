const User = require('../models/User');

// Demo: Return all users except self as 'potential friends'. Replace with real friend logic in production.
exports.getFriends = async (req, res) => {
  try {
    const userId = req.userId;
    const users = await User.find({ _id: { $ne: userId } }, 'name email');
    res.json({ friends: users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Couldn't fetch friends. Try again later!" });
  }
};
