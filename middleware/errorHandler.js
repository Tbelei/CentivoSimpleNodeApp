const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.message === 'Invalid ObjectId format') {
    return res.status(400).json({
      error: 'Invalid user ID format',
      message: 'Please provide a valid MongoDB ObjectId'
    });
  }

  if (err.name === 'MongoServerSelectionError' || err.name === 'MongoNetworkError') {
    return res.status(503).json({
      error: 'Database connection error',
      message: 'Unable to connect to the database. Please try again later.'
    });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation error',
      message: err.message
    });
  }

  res.status(500).json({
    error: 'Internal server error',
    message: 'An unexpected error occurred'
  });
};

module.exports = errorHandler;
