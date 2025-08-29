const { ObjectId } = require('mongodb');
const { getDatabase } = require('../config/database');

class User {
  static getCollection() {
    const db = getDatabase();
    return db.collection('users');
  }

  static async findById(id) {
    try {
      if (!ObjectId.isValid(id)) {
        throw new Error('Invalid ObjectId format');
      }

      const collection = this.getCollection();
      
      const user = await collection.findOne({
        _id: new ObjectId(id),
        age: { $gt: 21 }
      });

      return user;
    } catch (error) {
      throw error;
    }
  }

  static async create(userData) {
    try {
      const collection = this.getCollection();
      const result = await collection.insertOne(userData);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async createMany(usersData) {
    try {
      const collection = this.getCollection();
      const result = await collection.insertMany(usersData);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async findAll() {
    try {
      const collection = this.getCollection();
      const users = await collection.find({}).toArray();
      return users;
    } catch (error) {
      throw error;
    }
  }

  static async deleteAll() {
    try {
      const collection = this.getCollection();
      const result = await collection.deleteMany({});
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
