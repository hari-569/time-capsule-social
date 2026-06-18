const Capsule = require('../models/Capsule');

// Get all capsules sent or received by the user
exports.getMyCapsules = async (req, res) => {
  try {
    const userId = req.userId;
    const capsules = await Capsule.find({
      $or: [
        { owner: userId },
        { recipients: userId }
      ]
    }).sort({ openAt: -1 });
    res.json({ capsules });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Oops! Couldn't fetch your capsules. Try again soon!" });
  }
};
