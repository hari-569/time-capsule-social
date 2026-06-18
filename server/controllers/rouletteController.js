const Capsule = require('../models/Capsule');
const User = require('../models/User');

// Get a random capsule available for the user (roulette)
exports.getRouletteCapsule = async (req, res) => {
  try {
    const userId = req.userId;
    const now = new Date();
    // Find roulette capsules not owned or received by the user, and openAt <= now
    const capsules = await Capsule.find({
      type: 'roulette',
      openAt: { $lte: now },
      owner: { $ne: userId },
      recipients: { $ne: userId }
    });
    if (!capsules.length) {
      return res.status(404).json({ message: "No roulette capsules available right now. Try again soon!" });
    }
    const randomIndex = Math.floor(Math.random() * capsules.length);
    res.json({ capsule: capsules[randomIndex] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Our roulette wheel is stuck! Please spin again later." });
  }
};
