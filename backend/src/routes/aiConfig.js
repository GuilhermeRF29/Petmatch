import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT ai_enabled, ai_instructions, welcome_message FROM ai_config WHERE user_id = ?',
      [req.session.userId]
    );

    if (rows.length === 0) {
      return res.json({ aiEnabled: false, aiInstructions: '', welcomeMessage: '' });
    }

    res.json({
      aiEnabled: !!rows[0].ai_enabled,
      aiInstructions: rows[0].ai_instructions || '',
      welcomeMessage: rows[0].welcome_message || ''
    });
  } catch (err) {
    console.error('AI config get error:', err);
    res.status(500).json({ error: 'Erro ao buscar configuração de IA.' });
  }
});

router.put('/', requireAuth, async (req, res) => {
  try {
    const { aiEnabled, aiInstructions, welcomeMessage } = req.body;

    await pool.query(
      `INSERT INTO ai_config (user_id, ai_enabled, ai_instructions, welcome_message)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE ai_enabled = ?, ai_instructions = ?, welcome_message = ?`,
      [
        req.session.userId, aiEnabled ? 1 : 0, aiInstructions || '', welcomeMessage || '',
        aiEnabled ? 1 : 0, aiInstructions || '', welcomeMessage || ''
      ]
    );

    res.json({ message: 'Configuração de IA atualizada.' });
  } catch (err) {
    console.error('AI config update error:', err);
    res.status(500).json({ error: 'Erro ao atualizar configuração de IA.' });
  }
});

export default router;
