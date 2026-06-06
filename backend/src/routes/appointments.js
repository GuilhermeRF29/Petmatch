import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { appointmentValidation } from '../middleware/validate.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.*, p.name AS pet_name, p.photo_url AS pet_photo_url,
              p.protector_name, p.location, p.user_id AS donor_id
       FROM appointments a
       JOIN pets p ON p.id = a.pet_id
       WHERE a.user_id = ? OR p.user_id = ?
       ORDER BY a.date DESC, a.time DESC`,
      [req.session.userId, req.session.userId]
    );

    res.json(rows.map(a => ({
      id: String(a.id),
      petId: String(a.pet_id),
      petName: a.pet_name,
      petPhotoUrl: a.pet_photo_url || '',
      protectorName: a.protector_name || '',
      location: a.location || '',
      date: a.date.toISOString().split('T')[0],
      time: a.time.slice(0, 5),
      status: a.status,
      notes: a.notes || '',
      contractTerms: a.contract_terms || '',
      isDonor: a.donor_id === req.session.userId
    })));
  } catch (err) {
    console.error('Get appointments error:', err);
    res.status(500).json({ error: 'Erro ao buscar agendamentos.' });
  }
});

router.post('/', requireAuth, appointmentValidation, async (req, res) => {
  try {
    const { petId, date, time, notes } = req.body;

    const [pets] = await pool.query('SELECT id FROM pets WHERE id = ?', [petId]);
    if (pets.length === 0) {
      return res.status(404).json({ error: 'Pet não encontrado.' });
    }

    const [result] = await pool.query(
      `INSERT INTO appointments (user_id, pet_id, date, time, notes, status)
       VALUES (?, ?, ?, ?, ?, 'pending')`,
      [req.session.userId, petId, date, time, notes || '']
    );

    const [petRows] = await pool.query(
      'SELECT name, photo_url, protector_name, location FROM pets WHERE id = ?',
      [petId]
    );
    const pet = petRows[0];

    setTimeout(async () => {
      await pool.query(
        `UPDATE appointments SET status = 'confirmed' WHERE id = ?`,
        [result.insertId]
      );
    }, 3000);

    res.status(201).json({
      id: String(result.insertId),
      petId: String(petId),
      petName: pet.name,
      petPhotoUrl: pet.photo_url || '',
      protectorName: pet.protector_name || '',
      location: pet.location || '',
      date,
      time,
      status: 'pending',
      notes: notes || ''
    });
  } catch (err) {
    console.error('Create appointment error:', err);
    res.status(500).json({ error: 'Erro ao criar agendamento.' });
  }
});

router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const { status, contractTerms } = req.body;
    const [appts] = await pool.query(
      'SELECT id FROM appointments WHERE id = ? AND user_id = ?',
      [req.params.id, req.session.userId]
    );

    if (appts.length === 0) {
      return res.status(404).json({ error: 'Agendamento não encontrado.' });
    }

    const updates = [];
    const values = [];

    if (status) {
      updates.push('status = ?');
      values.push(status);
    }
    if (contractTerms !== undefined) {
      updates.push('contract_terms = ?');
      values.push(contractTerms);
    }

    if (updates.length > 0) {
      values.push(req.params.id);
      await pool.query(
        `UPDATE appointments SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }

    res.json({ message: 'Agendamento atualizado.' });
  } catch (err) {
    console.error('Update appointment error:', err);
    res.status(500).json({ error: 'Erro ao atualizar agendamento.' });
  }
});

export default router;
