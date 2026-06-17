const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const DB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/primevideo';

const seedUser = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log('Connected to MongoDB for seeding');

        const email = 'test@example.com';
        const password = 'password123';

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log('Test user already exists.');
            process.exit(0);
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            email,
            password: hashedPassword
        });

        await newUser.save();
        console.log(`Test user created successfully!`);
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding user:', error);
        process.exit(1);
    }
};

seedUser();
