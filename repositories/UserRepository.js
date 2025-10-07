const BaseRepository = require('./BaseRepository');
const { models } = require('../models');

class UserRepository extends BaseRepository {
  constructor() {
    super(models.User);
  }

  async findByEmail(email) {
    return await this.model.findOne({
      where: { email }
    });
  }

  async findByIdWithProfile(id) {
    return await this.model.findByPk(id, {
      attributes: ['id', 'email', 'name', 'weeklyGoalMinutes']
    });
  }

  async updateProfile(id, data) {
    const [updatedRows] = await this.model.update(data, {
      where: { id }
    });
    return updatedRows > 0;
  }
}

module.exports = UserRepository;