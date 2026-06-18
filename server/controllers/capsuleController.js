const Capsule = require('../models/Capsule');
const User = require('../models/User');

// Create capsule (for friend, self, or stranger)
exports.createCapsule = async (req, res) => {
  try {
    const { title, message, openAt, public: isPublic, recipientId, type } = req.body;
    const owner = req.userId;
    let recipients = [];
    let capsuleType = type || 'normal';
    let isMysterySender = false;

    // If sending to a stranger
    if (capsuleType === 'roulette' || capsuleType === 'secret') {
      // Find a random user who is not the sender
      const strangers = await User.find({ _id: { $ne: owner } });
      if (!strangers.length) return res.status(400).json({ message: 'No strangers available' });
      const randomIndex = Math.floor(Math.random() * strangers.length);
      recipients = [strangers[randomIndex]._id];
      isMysterySender = true;
    } else if (recipientId) {
      recipients = [recipientId];
    } else {
      recipients = [owner]; // For self
    }

    // Enforce openAt rules
    const now = new Date();
    const minOpen = (capsuleType === 'roulette' || capsuleType === 'secret') ? 1 : 24; // hours
    const openDate = new Date(openAt);
    if ((openDate - now) / (1000 * 60 * 60) < minOpen) {
      return res.status(400).json({ message: `Capsule must open at least ${minOpen} hour(s) from now` });
    }

    const capsule = new Capsule({
      owner,
      title,
      message,
      openAt: openDate,
      public: isPublic || false,
      recipients,
      type: capsuleType,
      isMysterySender,
    });
    await capsule.save();
    res.status(201).json({ capsule });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
