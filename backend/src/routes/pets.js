import { Router } from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { petValidation } from '../middleware/validate.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const [pets] = await pool.query(
      `SELECT p.*, u.name AS owner_name, u.email AS owner_email
       FROM pets p
       JOIN users u ON u.id = p.user_id
       WHERE p.is_adopted = 0
       ORDER BY p.created_at DESC`
    );

    const result = [];
    for (const pet of pets) {
      const [temperaments] = await pool.query(
        `SELECT c.name AS temperament 
         FROM pet_characteristics pc 
         JOIN characteristics c ON c.id = pc.characteristic_id 
         WHERE pc.pet_id = ? AND pc.type = 'temperament'`,
        [pet.id]
      );
      const [socialized] = await pool.query(
        `SELECT c.name AS social_with 
         FROM pet_characteristics pc 
         JOIN characteristics c ON c.id = pc.characteristic_id 
         WHERE pc.pet_id = ? AND pc.type = 'socialization'`,
        [pet.id]
      );

      result.push({
        id: String(pet.id),
        name: pet.name,
        species: pet.species,
        breed: pet.breed || '',
        color: pet.color || '',
        age: pet.age || '',
        ageGroup: pet.age_group || 'young',
        size: pet.size || 'medium',
        energy: pet.energy || 'medium',
        temperament: temperaments.map(t => t.temperament),
        photoUrl: pet.photo_url || '',
        photoUrls: pet.photo_urls ? JSON.parse(pet.photo_urls) : [],
        description: pet.description || '',
        location: pet.location || '',
        protectorName: pet.protector_name || pet.owner_name || '',
        protectorPhone: pet.protector_phone || '',
        protectorEmail: pet.owner_email || '',
        socializedWith: socialized.map(s => s.social_with),
        isAdopted: !!pet.is_adopted
      });
    }

    res.json(result);
  } catch (err) {
    console.error('Get pets error:', err);
    res.status(500).json({ error: 'Erro ao buscar pets.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [pets] = await pool.query(
      `SELECT p.*, u.name AS owner_name, u.email AS owner_email
       FROM pets p
       JOIN users u ON u.id = p.user_id
       WHERE p.id = ?`,
      [req.params.id]
    );

    if (pets.length === 0) {
      return res.status(404).json({ error: 'Pet não encontrado.' });
    }

    const pet = pets[0];

    const [temperaments] = await pool.query(
      `SELECT c.name AS temperament 
       FROM pet_characteristics pc 
       JOIN characteristics c ON c.id = pc.characteristic_id 
       WHERE pc.pet_id = ? AND pc.type = 'temperament'`,
      [pet.id]
    );
    const [socialized] = await pool.query(
      `SELECT c.name AS social_with 
       FROM pet_characteristics pc 
       JOIN characteristics c ON c.id = pc.characteristic_id 
       WHERE pc.pet_id = ? AND pc.type = 'socialization'`,
      [pet.id]
    );

    res.json({
      id: String(pet.id),
      name: pet.name,
      species: pet.species,
      breed: pet.breed || '',
      color: pet.color || '',
      age: pet.age || '',
      ageGroup: pet.age_group || 'young',
      size: pet.size || 'medium',
      energy: pet.energy || 'medium',
      temperament: temperaments.map(t => t.temperament),
      photoUrl: pet.photo_url || '',
      photoUrls: pet.photo_urls ? JSON.parse(pet.photo_urls) : [],
      description: pet.description || '',
      location: pet.location || '',
      protectorName: pet.protector_name || pet.owner_name || '',
      protectorPhone: pet.protector_phone || '',
      protectorEmail: pet.owner_email || '',
      socializedWith: socialized.map(s => s.social_with),
      isAdopted: !!pet.is_adopted
    });
  } catch (err) {
    console.error('Get pet error:', err);
    res.status(500).json({ error: 'Erro ao buscar pet.' });
  }
});

router.post('/', requireAuth, requireRole('donor'), petValidation, async (req, res) => {
  try {
    const {
      name, species, breed, color, age, ageGroup,
      size, energy, temperament, photoUrls, description,
      location, protectorName, protectorPhone, socializedWith
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO pets (user_id, name, species, breed, color, age, age_group,
        size, energy, description, photo_url, photo_urls, location,
        protector_name, protector_phone)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.session.userId, name, species, breed || '', color || '',
        age || '', ageGroup || 'young', size || 'medium', energy || 'medium',
        description || '', photoUrls?.[0] || '',
        photoUrls ? JSON.stringify(photoUrls) : null,
        location || '', protectorName || '', protectorPhone || ''
      ]
    );

    const petId = result.insertId;

    if (temperament && temperament.length > 0) {
      for (const t of temperament) {
        await pool.query('INSERT IGNORE INTO characteristics (name) VALUES (?)', [t]);
        const [charRows] = await pool.query('SELECT id FROM characteristics WHERE name = ?', [t]);
        if (charRows.length > 0) {
          await pool.query(
            'INSERT IGNORE INTO pet_characteristics (pet_id, characteristic_id, type) VALUES (?, ?, ?)',
            [petId, charRows[0].id, 'temperament']
          );
        }
      }
    }

    if (socializedWith && socializedWith.length > 0) {
      for (const s of socializedWith) {
        await pool.query('INSERT IGNORE INTO characteristics (name) VALUES (?)', [s]);
        const [charRows] = await pool.query('SELECT id FROM characteristics WHERE name = ?', [s]);
        if (charRows.length > 0) {
          await pool.query(
            'INSERT IGNORE INTO pet_characteristics (pet_id, characteristic_id, type) VALUES (?, ?, ?)',
            [petId, charRows[0].id, 'socialization']
          );
        }
      }
    }

    res.status(201).json({ id: String(petId), message: 'Pet cadastrado com sucesso.' });
  } catch (err) {
    console.error('Create pet error:', err);
    res.status(500).json({ error: 'Erro ao cadastrar pet.' });
  }
});

router.get('/my/list', requireAuth, requireRole('donor'), async (req, res) => {
  try {
    const [pets] = await pool.query(
      `SELECT * FROM pets WHERE user_id = ? ORDER BY created_at DESC`,
      [req.session.userId]
    );

    const result = [];
    for (const pet of pets) {
      const [temperaments] = await pool.query(
        `SELECT c.name AS temperament 
         FROM pet_characteristics pc 
         JOIN characteristics c ON c.id = pc.characteristic_id 
         WHERE pc.pet_id = ? AND pc.type = 'temperament'`,
        [pet.id]
      );
      result.push({
        id: String(pet.id),
        name: pet.name,
        species: pet.species,
        breed: pet.breed || '',
        age: pet.age || '',
        photoUrl: pet.photo_url || '',
        description: pet.description || '',
        isAdopted: !!pet.is_adopted
      });
    }

    res.json(result);
  } catch (err) {
    console.error('Get my pets error:', err);
    res.status(500).json({ error: 'Erro ao buscar seus pets.' });
  }
});

router.put('/:id', requireAuth, requireRole('donor'), petValidation, async (req, res) => {
  try {
    const {
      name, species, breed, color, age, ageGroup,
      size, energy, temperament, photoUrls, description,
      location, protectorName, protectorPhone, socializedWith
    } = req.body;

    const [pets] = await pool.query(
      'SELECT id FROM pets WHERE id = ? AND user_id = ?',
      [req.params.id, req.session.userId]
    );

    if (pets.length === 0) {
      return res.status(404).json({ error: 'Pet não encontrado ou não pertence a você.' });
    }

    await pool.query(
      `UPDATE pets SET name=?, species=?, breed=?, color=?, age=?, age_group=?,
        size=?, energy=?, description=?, photo_url=?, photo_urls=?, location=?,
        protector_name=?, protector_phone=? WHERE id=? AND user_id=?`,
      [
        name, species, breed || '', color || '',
        age || '', ageGroup || 'young', size || 'medium', energy || 'medium',
        description || '', photoUrls?.[0] || '',
        photoUrls ? JSON.stringify(photoUrls) : null,
        location || '', protectorName || '', protectorPhone || '',
        req.params.id, req.session.userId
      ]
    );

    await pool.query('DELETE FROM pet_characteristics WHERE pet_id = ?', [req.params.id]);

    if (temperament && temperament.length > 0) {
      for (const t of temperament) {
        await pool.query('INSERT IGNORE INTO characteristics (name) VALUES (?)', [t]);
        const [charRows] = await pool.query('SELECT id FROM characteristics WHERE name = ?', [t]);
        if (charRows.length > 0) {
          await pool.query(
            'INSERT IGNORE INTO pet_characteristics (pet_id, characteristic_id, type) VALUES (?, ?, ?)',
            [req.params.id, charRows[0].id, 'temperament']
          );
        }
      }
    }

    if (socializedWith && socializedWith.length > 0) {
      for (const s of socializedWith) {
        await pool.query('INSERT IGNORE INTO characteristics (name) VALUES (?)', [s]);
        const [charRows] = await pool.query('SELECT id FROM characteristics WHERE name = ?', [s]);
        if (charRows.length > 0) {
          await pool.query(
            'INSERT IGNORE INTO pet_characteristics (pet_id, characteristic_id, type) VALUES (?, ?, ?)',
            [req.params.id, charRows[0].id, 'socialization']
          );
        }
      }
    }

    res.json({ message: 'Pet atualizado com sucesso.' });
  } catch (err) {
    console.error('Update pet error:', err);
    res.status(500).json({ error: 'Erro ao atualizar pet.' });
  }
});

router.delete('/:id', requireAuth, requireRole('donor'), async (req, res) => {
  try {
    const [pets] = await pool.query(
      'SELECT id FROM pets WHERE id = ? AND user_id = ?',
      [req.params.id, req.session.userId]
    );

    if (pets.length === 0) {
      return res.status(404).json({ error: 'Pet não encontrado ou não pertence a você.' });
    }

    await pool.query('DELETE FROM pets WHERE id = ?', [req.params.id]);
    res.json({ message: 'Pet removido com sucesso.' });
  } catch (err) {
    console.error('Delete pet error:', err);
    res.status(500).json({ error: 'Erro ao remover pet.' });
  }
});

export default router;
