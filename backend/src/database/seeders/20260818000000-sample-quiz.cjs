'use strict';

const { v7: uuidv7 } = require('uuid');

module.exports = {
  async up(queryInterface) {
    const quizId = uuidv7();
    const now = new Date();

    await queryInterface.bulkInsert('quizzes', [
      { id: quizId, title: 'JavaScript Essentials', created_at: now, updated_at: now },
    ]);

    await queryInterface.bulkInsert('questions', [
      {
        id: uuidv7(),
        quiz_id: quizId,
        text: 'JavaScript is a statically typed language.',
        type: 'boolean',
        options: null,
        correct_answer: JSON.stringify(false),
        position: 0,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv7(),
        quiz_id: quizId,
        text: 'Which keyword declares a block-scoped constant?',
        type: 'input',
        options: null,
        correct_answer: JSON.stringify('const'),
        position: 1,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv7(),
        quiz_id: quizId,
        text: 'Select JavaScript primitive values.',
        type: 'checkbox',
        options: JSON.stringify(['string', 'number', 'object', 'boolean']),
        correct_answer: JSON.stringify(['string', 'number', 'boolean']),
        position: 2,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('quizzes', { title: 'JavaScript Essentials' });
  },
};
