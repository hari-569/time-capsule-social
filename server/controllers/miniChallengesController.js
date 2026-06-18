// This is a simple in-memory challenge list for demo. Replace with DB in production.
const challenges = [
  { id: 1, prompt: "Write a message to your future self in 1 week!", durationDays: 7 },
  { id: 2, prompt: "Share a happy memory for next Friday!", durationDays: 5 },
  { id: 3, prompt: "Send a thank you note to a stranger!", durationDays: 2 }
];

exports.getMiniChallenges = (req, res) => {
  res.json({ challenges });
};
