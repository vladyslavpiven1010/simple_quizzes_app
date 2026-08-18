export enum Errors {
  QUIZ_TITLE_REQUIRED = 'Quiz title cannot be blank',
  QUESTION_TEXT_REQUIRED = 'Question text cannot be blank',
  INPUT_ANSWER_REQUIRED = 'Text question must have a correct answer',
  CHECKBOX_OPTIONS_REQUIRED = 'Checkbox question must have at least two options',
  CHECKBOX_OPTION_REQUIRED = 'Checkbox question contains a blank option',
  CHECKBOX_OPTIONS_DUPLICATED = 'Checkbox question contains duplicate options',
  CHECKBOX_ANSWERS_REQUIRED = 'Checkbox question must have at least one correct answer',
  CHECKBOX_ANSWERS_DUPLICATED = 'Checkbox question contains duplicate correct answers',
  CHECKBOX_ANSWER_INVALID = 'Checkbox question has an invalid correct answer',
  QUIZ_NOT_FOUND = 'Quiz not found',
  INVALID_QUIZ_ID = 'Invalid quiz id',
}
