import { body, validationResult } from 'express-validator';

export function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

export const registerValidation = [
  body('name').trim().notEmpty().withMessage('Nome é obrigatório.'),
  body('email').isEmail().normalizeEmail().withMessage('E-mail inválido.'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter no mínimo 6 caracteres.'),
  body('phone').trim().notEmpty().withMessage('Telefone é obrigatório.'),
  body('role')
    .isIn(['adopter', 'donor'])
    .withMessage('Tipo de conta inválido.'),
  handleValidationErrors
];

export const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('E-mail inválido.'),
  body('password').notEmpty().withMessage('Senha é obrigatória.'),
  handleValidationErrors
];

export const petValidation = [
  body('name').trim().notEmpty().withMessage('Nome do pet é obrigatório.'),
  body('species').trim().notEmpty().withMessage('Espécie é obrigatória.'),
  handleValidationErrors
];

export const appointmentValidation = [
  body('petId').isInt().withMessage('Pet inválido.'),
  body('date').isDate().withMessage('Data inválida.'),
  body('time').matches(/^\d{2}:\d{2}$/).withMessage('Horário inválido.'),
  handleValidationErrors
];

export const messageValidation = [
  body('text').trim().notEmpty().withMessage('Mensagem não pode estar vazia.'),
  handleValidationErrors
];
