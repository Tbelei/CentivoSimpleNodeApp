const User = require('../models/User');
const { connectToMongo, closeConnection } = require('../config/database');
const logger = require('../utils/logger');

const sampleUsers = [
  {
    name: "John Doe",
    email: "johndoe@email.com",
    age: 30
  },
  {
    name: "Jane Smith",
    email: "janesmith@email.com",
    age: 25
  },
  {
    name: "Bob Johnson",
    email: "bobjohnson@email.com",
    age: 35
  },
  {
    name: "Alice Brown",
    email: "alicebrown@email.com",
    age: 28
  },
  {
    name: "Charlie Wilson",
    email: "charliewilson@email.com",
    age: 19
  },
  {
    name: "Diana Davis",
    email: "dianadavis@email.com",
    age: 22
  },
  {
    name: "Eve Miller",
    email: "evemiller@email.com",
    age: 20
  }
];

async function seedDatabase() {
  try {
    logger.info('🌱 Starting database seeding...');
    
    await connectToMongo();
    
    await User.deleteAll();
    logger.info('🗑️  Cleared existing users');
    
    const result = await User.createMany(sampleUsers);
    logger.info(`✅ Successfully inserted ${result.insertedCount} users`);
    
    const users = await User.findAll();
    logger.info('📋 Sample user IDs:');
    
    users.forEach(user => {
      logger.info(`   - ${user.name} (age: ${user.age}): ${user._id}`);
    });
    
    logger.info('🎉 Database seeding completed successfully');
    
  } catch (error) {
    logger.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await closeConnection();
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };
