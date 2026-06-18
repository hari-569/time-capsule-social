// Demo: Return static notifications. Replace with DB logic in production.
exports.getNotifications = (req, res) => {
  res.json({
    notifications: [
      { id: 1, message: "Your capsule from Alice is ready to open!" },
      { id: 2, message: "You have a new friend request from Bob." }
    ]
  });
};
