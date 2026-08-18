'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('quizzes', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
      },
      title: { type: Sequelize.STRING(160), allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.createTable('questions', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
      },
      quiz_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'quizzes', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      text: { type: Sequelize.STRING(500), allowNull: false },
      type: {
        type: Sequelize.ENUM('boolean', 'input', 'checkbox'),
        allowNull: false,
      },
      options: { type: Sequelize.JSONB, allowNull: true },
      correct_answer: { type: Sequelize.JSONB, allowNull: false },
      position: { type: Sequelize.INTEGER, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.addIndex('questions', ['quiz_id']);
    await queryInterface.addConstraint('questions', {
      fields: ['quiz_id', 'position'],
      type: 'unique',
      name: 'questions_quiz_id_position_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('questions');
    await queryInterface.dropTable('quizzes');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_questions_type";');
  },
};
