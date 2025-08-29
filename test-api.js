const axios = require('axios');
const logger = require('./utils/logger');

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  logger.info('🧪 Testing Centivo User API\n');

  try {
    // Test 1: Health check
    logger.info('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    logger.info('✅ Health check passed:', healthResponse.data);
    logger.info('');

    // Test 2: Invalid ObjectId
    logger.info('2. Testing invalid ObjectId...');
    try {
      await axios.get(`${BASE_URL}/users/invalid-id`);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        logger.info('✅ Invalid ObjectId handled correctly:', error.response.data);
      } else {
        logger.error('❌ Unexpected error for invalid ObjectId:', error.message);
      }
    }
    logger.info('');

    // Test 3: Non-existent user
    logger.info('3. Testing non-existent user...');
    try {
      await axios.get(`${BASE_URL}/users/507f1f77bcf86cd799439011`);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        logger.info('✅ Non-existent user handled correctly:', error.response.data);
      } else {
        logger.error('❌ Unexpected error for non-existent user:', error.message);
      }
    }
    logger.info('');

    // Note: To test with real user IDs, you need to:
    // 1. Start the server: npm start
    // 2. Seed the database: node scripts/seed-data.js
    // 3. Use the actual user IDs from the seed output
    
    logger.info('📝 To test with real user data:');
    logger.info('   1. Start the server: npm start');
    logger.info('   2. Seed the database: node scripts/seed-data.js');
    logger.info('   3. Use the user IDs from the seed output');
    logger.info('   4. Test: curl http://localhost:3000/users/{USER_ID}');

  } catch (error) {
    logger.error('❌ Test failed:', error.message);
    logger.info('\n💡 Make sure the server is running on port 3000');
  }
}

// Only run if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };
