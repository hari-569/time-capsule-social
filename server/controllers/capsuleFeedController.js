const Capsule = require('../models/Capsule');

// Get capsules user can open now (received, public, or roulette)
exports.getCapsuleFeed = async (req, res) => {
  try {
    const userId = req.userId;
    const now = new Date();
    // Capsules user is recipient of, or public, and openAt <= now
    const capsules = await Capsule.find({
      $and: [
        { openAt: { $lte: now } },
        {
          $or: [
            { recipients: userId },
            { public: true },
            { type: 'roulette' }
          ]
        }
      ]
    }).sort({ openAt: -1 });
    res.json({ feed: capsules });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Oops! Our time machine hit a speed bump. Try again in a moment!" });
  }
};
