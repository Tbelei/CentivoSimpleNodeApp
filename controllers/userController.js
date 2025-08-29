const User = require('../models/User');

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'User does not exist or is not over 21 years old'
      });
    }

    res.json(user);
    
  } catch (error) {
    next(error);
  }
};

const healthCheck = (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
};

module.exports = {
  getUserById,
  healthCheck
};
