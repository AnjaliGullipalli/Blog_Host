// Usage: node scripts/makeAdmin.js someone@example.com
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../model/users');

const email = process.argv[2];
if (!email) {
  console.error('Usage: node scripts/makeAdmin.js <email>');
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      { isAdmin: true },
      { new: true }
    );
    if (!user) {
      console.error(`No user found with email ${email}`);
    } else {
      console.log(`${user.email} is now an admin.`);
    }
    await mongoose.disconnect();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
