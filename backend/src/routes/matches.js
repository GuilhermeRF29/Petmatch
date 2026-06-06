import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, async (req, res) => {
  try {
    const { petId, liked } = req.body;

    const [existing] = await pool.query(
      'SELECT id FROM matches WHERE user_id = ? AND pet_id = ?',
      [req.session.userId, petId]
    );

    if (existing.length > 0) {
      await pool.query(
        'UPDATE matches SET liked = ? WHERE user_id = ? AND pet_id = ?',
        [liked ? 1 : 0, req.session.userId, petId]
      );
    } else {
      await pool.query(
        'INSERT INTO matches (user_id, pet_id, liked) VALUES (?, ?, ?)',
        [req.session.userId, petId, liked ? 1 : 0]
      );
    }

    if (liked) {
      const [chatExists] = await pool.query(
        'SELECT id FROM chats WHERE user_id = ? AND pet_id = ?',
        [req.session.userId, petId]
      );

      if (chatExists.length === 0) {
        const [chatResult] = await pool.query(
          'INSERT INTO chats (user_id, pet_id) VALUES (?, ?)',
          [req.session.userId, petId]
        );

        const chatId = chatResult.insertId;

        const [welcomeRows] = await pool.query(
          `SELECT ac.welcome_message, u.name AS donor_name, p.name AS pet_name
           FROM ai_config ac
           JOIN pets p ON p.user_id = ac.user_id
           JOIN users u ON u.id = ac.user_id
           WHERE p.id = ? AND ac.welcome_message IS NOT NULL AND ac.welcome_message != ''`,
          [petId]
        );

        if (welcomeRows.length > 0) {
          const msg = welcomeRows[0].welcome_message
            .replace('{protetor}', welcomeRows[0].donor_name)
            .replace('{pet}', welcomeRows[0].pet_name);
          await pool.query(
            'INSERT INTO chat_messages (chat_id, sender, text) VALUES (?, ?, ?)',
            [chatId, 'protector', msg]
          );
        }
      }
    }

    res.json({ message: liked ? 'Match salvo!' : 'Passado.' });
  } catch (err) {
    console.error('Match error:', err);
    res.status(500).json({ error: 'Erro ao processar match.' });
  }
});

router.get('/liked', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT pet_id FROM matches WHERE user_id = ? AND liked = 1',
      [req.session.userId]
    );
    res.json(rows.map(r => String(r.pet_id)));
  } catch (err) {
    console.error('Get liked error:', err);
    res.status(500).json({ error: 'Erro ao buscar matches.' });
  }
});

router.get('/disliked', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT pet_id FROM matches WHERE user_id = ? AND liked = 0',
      [req.session.userId]
    );
    res.json(rows.map(r => String(r.pet_id)));
  } catch (err) {
    console.error('Get disliked error:', err);
    res.status(500).json({ error: 'Erro ao buscar dislikes.' });
  }
});

router.delete('/reset', requireAuth, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM matches WHERE user_id = ?',
      [req.session.userId]
    );
    res.json({ message: 'Matches resetados.' });
  } catch (err) {
    console.error('Reset matches error:', err);
    res.status(500).json({ error: 'Erro ao resetar matches.' });
  }
});

export default router;
