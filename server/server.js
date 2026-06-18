require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');

const capsuleFeedRoutes = require('./routes/capsuleFeed');
const myCapsulesRoutes = require('./routes/myCapsules');
const rouletteRoutes = require('./routes/roulette');
const miniChallengesRoutes = require('./routes/miniChallenges');
const notificationsRoutes = require('./routes/notifications');
const friendsRoutes = require('./routes/friends');
const dashboardRoutes = require('./routes/dashboard');
const capsuleRoutes = require('./routes/capsule');

const app = express();
app.use(express.json());


app.use('/api/auth', authRoutes);

app.use('/api/feed', capsuleFeedRoutes);
app.use('/api/my-capsules', myCapsulesRoutes);
app.use('/api/roulette', rouletteRoutes);
app.use('/api/mini-challenges', miniChallengesRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/friends', friendsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/capsule', capsuleRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;

async function start() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI is not set in environment');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

start();
