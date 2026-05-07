require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const TimeWallet = require('./models/TimeWallet');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB! Inserting test user...');
    
    // Clear old test user if exists
    await User.deleteMany({ username: 'compass_test_user' });
    
    const user = new User({
      username: 'compass_test_user',
      email: 'compass@example.com',
      password: 'password123',
      bio: 'I am a test user created to verify MongoDB Compass connection!'
    });
    
    await user.save();
    
    // Also create a time wallet for them
    await TimeWallet.deleteMany({ user: user._id });
    await TimeWallet.create({ user: user._id, balance_minutes: 120 });
    
    console.log('Test user inserted successfully!');
    console.log('---');
    console.log('Open MongoDB Compass and connect to: mongodb://127.0.0.1:27017');
    console.log('You will see a database named "timebank".');
    console.log('Inside it, check the "users" and "timewallets" collections!');
    
    process.exit(0);
  })
  .catch(err => {
    console.error('Connection Error:', err);
    process.exit(1);
  });
