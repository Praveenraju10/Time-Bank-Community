require('dotenv').config();
const mongoose = require('mongoose');
const TimeWallet = require('./models/TimeWallet');
const Transaction = require('./models/Transaction');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB. Giving 120 mins bonus to existing empty wallets...');
    
    // Find all wallets with 0 balance
    const wallets = await TimeWallet.find({ balance_minutes: 0 });
    
    for (const wallet of wallets) {
      wallet.balance_minutes = 120;
      await wallet.save();
      
      await Transaction.create({
        user: wallet.user,
        amount_minutes: 120,
        transaction_type: 'SYSTEM',
        description: 'Welcome Bonus'
      });
      console.log(`Gave bonus to user ${wallet.user}`);
    }
    
    console.log(`Updated ${wallets.length} wallets.`);
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
