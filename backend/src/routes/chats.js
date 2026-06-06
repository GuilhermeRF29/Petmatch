import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { messageValidation } from '../middleware/validate.js';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const MODEL = 'gemini-2.0-flash-exp';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  try {
    const [chats] = await pool.query(
      `SELECT c.id, c.pet_id, c.user_id,
              p.name AS pet_name, p.photo_url AS pet_photo_url,
              p.protector_name, p.user_id AS donor_id,
              u.name AS adopter_name,
              (SELECT text FROM chat_messages WHERE chat_id = c.id ORDER BY created_at DESC LIMIT 1) AS last_message,
              (SELECT created_at FROM chat_messages WHERE chat_id = c.id ORDER BY created_at DESC LIMIT 1) AS last_updated
       FROM chats c
       JOIN pets p ON p.id = c.pet_id
       JOIN users u ON u.id = c.user_id
       WHERE c.user_id = ? OR p.user_id = ?
       ORDER BY last_updated DESC`,
      [req.session.userId, req.session.userId]
    );

    const result = [];
    for (const chat of chats) {
      const isDonor = chat.donor_id === req.session.userId;
      const [unreadRows] = await pool.query(
        `SELECT COUNT(*) AS cnt FROM chat_messages
         WHERE chat_id = ? AND sender = ? AND id > COALESCE(
           (SELECT MAX(id) FROM chat_messages WHERE chat_id = ? AND sender = ?), 0
         )`,
        [chat.id, isDonor ? 'user' : 'protector', chat.id, isDonor ? 'protector' : 'user']
      );

      result.push({
        id: `chat_${chat.id}`,
        petId: String(chat.pet_id),
        petName: chat.pet_name,
        petPhotoUrl: chat.pet_photo_url || '',
        protectorName: isDonor ? chat.adopter_name || '' : chat.protector_name || '',
        lastMessage: chat.last_message || '',
        unread: unreadRows[0].cnt > 0,
        lastUpdated: chat.last_updated ? chat.last_updated.toISOString() : new Date().toISOString(),
        isDonor
      });
    }

    res.json(result);
  } catch (err) {
    console.error('Get chats error:', err);
    res.status(500).json({ error: 'Erro ao buscar chats.' });
  }
});

router.get('/:id/messages', requireAuth, async (req, res) => {
  try {
    const chatId = req.params.id.replace('chat_', '');

    const [chats] = await pool.query(
      `SELECT c.id FROM chats c
       JOIN pets p ON p.id = c.pet_id
       WHERE c.id = ? AND (c.user_id = ? OR p.user_id = ?)`,
      [chatId, req.session.userId, req.session.userId]
    );

    if (chats.length === 0) {
      return res.status(404).json({ error: 'Chat não encontrado.' });
    }

    const [messages] = await pool.query(
      `SELECT id, sender, text, created_at
       FROM chat_messages
       WHERE chat_id = ?
       ORDER BY created_at ASC`,
      [chatId]
    );

    res.json(messages.map(m => ({
      id: String(m.id),
      sender: m.sender,
      text: m.text,
      timestamp: new Date(m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    })));
  } catch (err) {
    console.error('Get messages error:', err);
    res.status(500).json({ error: 'Erro ao buscar mensagens.' });
  }
});

router.post('/:id/messages', requireAuth, messageValidation, async (req, res) => {
  try {
    const chatId = req.params.id.replace('chat_', '');
    const { text } = req.body;

    const [chats] = await pool.query(
      `SELECT c.id, c.pet_id, p.user_id AS donor_id
       FROM chats c
       JOIN pets p ON p.id = c.pet_id
       WHERE c.id = ? AND (c.user_id = ? OR p.user_id = ?)`,
      [chatId, req.session.userId, req.session.userId]
    );

    if (chats.length === 0) {
      return res.status(404).json({ error: 'Chat não encontrado.' });
    }

    const chat = chats[0];
    const isDonor = chat.donor_id === req.session.userId;
    const sender = isDonor ? 'protector' : 'user';

    const [result] = await pool.query(
      'INSERT INTO chat_messages (chat_id, sender, text) VALUES (?, ?, ?)',
      [chatId, sender, text]
    );

    if (isDonor) {
      return res.status(201).json({
        id: String(result.insertId),
        sender: 'protector',
        text,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
    }

    const [petRows] = await pool.query(
      `SELECT p.name, p.user_id AS donor_id, p.protector_name
       FROM pets p WHERE p.id = ?`,
      [chat.pet_id]
    );
    const pet = petRows[0];
    const petName = pet?.name || 'pet';

    async function generateReply() {
      const [aiRows] = await pool.query(
        'SELECT ai_enabled, ai_instructions FROM ai_config WHERE user_id = ?',
        [pet?.donor_id]
      );

      if (aiRows.length === 0 || !aiRows[0].ai_enabled) {
        return null;
      }

      if (genAI.apiKey) {
        try {
          const instructions = aiRows[0].ai_instructions || 'Você é um protetor de animais respondendo um adotante interessado. Seja educado, informativo e amigável. Fale como um protetor brasileiro.';
          const model = genAI.getGenerativeModel({ model: MODEL });

          const [recent] = await pool.query(
            `SELECT sender, text FROM chat_messages WHERE chat_id = ? ORDER BY created_at DESC LIMIT 6`,
            [chatId]
          );
          const history = recent.reverse().map(m =>
            `${m.sender === 'user' ? 'Adotante' : 'Protetor'}: ${m.text}`
          ).join('\n');

          const prompt = `${instructions}\n\nConversa recente:\n${history}\n\nProtetor:`;
          const res_ = await model.generateContent(prompt);
          const reply = res_.response.text().replace(/^(Protetor:)\s*/i, '').trim();
          if (reply) return reply;
        } catch (e) {
          console.error('Gemini error, falling back to keyword', e.message);
        }
      }

      const lower = text.toLowerCase();
      if (lower.includes('vacina') || lower.includes('vacinad') || lower.includes('remedio') || lower.includes('saúde') || lower.includes('saude')) {
        return `Sim, com certeza! O ${petName} está super forte e saudável! 💉 Tem a carteira vacinal em dia e já está vermifugado.`;
      } else if (lower.includes('agendar') || lower.includes('visita') || lower.includes('marcar')) {
        return `Excelente iniciativa! Clique no botão 'Marcar Visita' no topo da conversa para agendar. 📅`;
      } else if (lower.includes('olá') || lower.includes('oi') || lower.includes('bom dia') || lower.includes('tudo bem')) {
        return `Olá! Tudo ótimo por aqui! 😍 O que você gostaria de saber sobre o ${petName}?`;
      } else if (lower.includes('criança') || lower.includes('filho') || lower.includes('bebe')) {
        return `O ${petName} é super dócil e paciente! Vai ser o melhor companheiro dos pequenos! 🧒🐾`;
      }
      return `Que bacana! Adorei sua mensagem. 🐾 Nós nos preocupamos muito com o bem-estar do ${petName}.`;
    }

    const replyText = await generateReply();

    if (replyText) {
      setTimeout(async () => {
        await pool.query(
          'INSERT INTO chat_messages (chat_id, sender, text) VALUES (?, ?, ?)',
          [chatId, 'protector', replyText]
        );
      }, 1500);
    }

    res.status(201).json({
      id: String(result.insertId),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    });
  } catch (err) {
    console.error('Send message error:', err);
    res.status(500).json({ error: 'Erro ao enviar mensagem.' });
  }
});

export default router;
