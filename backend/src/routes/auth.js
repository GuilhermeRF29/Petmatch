import { Router } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../db.js';
import { registerValidation, loginValidation } from '../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/register', registerValidation, async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone, passwordHash, role]
    );

    const userId = result.insertId;

    req.session.userId = userId;
    req.session.role = role;

    res.status(201).json({
      id: userId,
      name,
      email,
      phone,
      role
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

router.post('/login', loginValidation, async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await pool.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    if (users.length === 0) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    const user = users[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    req.session.userId = user.id;
    req.session.role = user.role;

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      signUpCompleted: !!user.sign_up_completed
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const [users] = await pool.query(
      `SELECT id, name, email, phone, role, location, photo_url,
              residence_type, has_yard, active_level, has_children,
              has_other_pets, stays_home, travel_availability,
              preferred_species, preferred_size, preferred_age,
              collection_address, can_deliver_pet, sign_up_completed
       FROM users WHERE id = ?`,
      [req.session.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    const user = users[0];
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      location: user.location || '',
      photoUrl: user.photo_url || '',
      residenceType: user.residence_type || 'house',
      hasYard: !!user.has_yard,
      activeLevel: user.active_level || 'medium',
      hasChildren: !!user.has_children,
      hasOtherPets: !!user.has_other_pets,
      staysHome: user.stays_home,
      travelAvailability: !!user.travel_availability,
      preferredSpecies: user.preferred_species || 'all',
      preferredSize: user.preferred_size ? user.preferred_size.split(',') : ['small', 'medium'],
      preferredAge: user.preferred_age ? user.preferred_age.split(',') : ['cub', 'young', 'adult'],
      collectionAddress: user.collection_address || '',
      canDeliverPet: !!user.can_deliver_pet,
      signUpCompleted: !!user.sign_up_completed
    });
  } catch (err) {
    console.error('Me error:', err);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

router.put('/profile', requireAuth, async (req, res) => {
  try {
    const {
      name, email, phone, location, photoUrl,
      residenceType, hasYard, activeLevel, hasChildren,
      hasOtherPets, staysHome, travelAvailability,
      preferredSpecies, preferredSize, preferredAge,
      collectionAddress, canDeliverPet, signUpCompleted
    } = req.body;

    await pool.query(
      `UPDATE users SET
        name = ?, email = ?, phone = ?, location = ?, photo_url = ?,
        residence_type = ?, has_yard = ?, active_level = ?,
        has_children = ?, has_other_pets = ?, stays_home = ?,
        travel_availability = ?, preferred_species = ?,
        preferred_size = ?, preferred_age = ?,
        collection_address = ?, can_deliver_pet = ?,
        sign_up_completed = ?
       WHERE id = ?`,
      [
        name, email, phone, location || '', photoUrl || '',
        residenceType || 'house', hasYard ? 1 : 0, activeLevel || 'medium',
        hasChildren ? 1 : 0, hasOtherPets ? 1 : 0, staysHome || null,
        travelAvailability ? 1 : 0, preferredSpecies || 'all',
        preferredSize ? preferredSize.join(',') : 'small,medium',
        preferredAge ? preferredAge.join(',') : 'cub,young,adult',
        collectionAddress || '', canDeliverPet ? 1 : 0,
        signUpCompleted ? 1 : 0,
        req.session.userId
      ]
    );

    res.json({ message: 'Perfil atualizado com sucesso.' });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

router.post('/logout', requireAuth, (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao fazer logout.' });
    }
    res.clearCookie('petmatch_sid');
    res.json({ message: 'Logout realizado com sucesso.' });
  });
});

export default router;
