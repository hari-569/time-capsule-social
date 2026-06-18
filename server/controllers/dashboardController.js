const User = require('../models/User');

exports.getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({
      welcome: `Welcome, ${user.name}! Ready to send or open a time capsule?`,
      options: [
        "Create a Capsule",
        "Capsule Feed",
        "Mini-Challenges",
        "Capsule Roulette",
        "My Capsules",
        "Friends",
        "Notifications",
        "Profile/Settings"
      ]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Dashboard is taking a nap. Try again soon!" });
  }
};
