import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import bcrypt from '../backend/node_modules/bcryptjs/index.js';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '..', '.env') });

const PASSWORD = '123456';

const PROTETORES = [
  { name: 'Maria Oliveira', email: 'maria@protetor.com', phone: '(11) 99999-0001' },
  { name: 'João Santos', email: 'joao@protetor.com', phone: '(11) 99999-0002' },
  { name: 'Ana Costa', email: 'ana@protetor.com', phone: '(11) 99999-0003' },
  { name: 'Carlos Souza', email: 'carlos@protetor.com', phone: '(11) 99999-0004' },
  { name: 'Juliana Lima', email: 'juliana@protetor.com', phone: '(11) 99999-0005' },
  { name: 'Pedro Rocha', email: 'pedro@protetor.com', phone: '(11) 99999-0006' },
  { name: 'Lucia Mendes', email: 'lucia@protetor.com', phone: '(11) 99999-0007' },
];

const ADOTANTE = { name: 'Teste Adotante', email: 'teste@adotante.com', phone: '(11) 99999-0000' };

const PETS = [
  // Maria (5 pets)
  { userIdx: 0, name: 'Caramelo', species: 'dog', breed: 'SRD', color: 'Caramelo', age: '2 anos', ageGroup: 'young', size: 'medium', energy: 'high', temperament: ['amigável', 'brincalhão'], location: 'São Paulo - SP', description: 'Caramelo é um vira-lata carismático que foi resgatado das ruas. Muito dócil e amoroso.' },
  { userIdx: 0, name: 'Luna', species: 'cat', breed: 'SRD', color: 'Tricolor', age: '1 ano', ageGroup: 'young', size: 'small', energy: 'medium', temperament: ['calma', 'carinhosa'], location: 'São Paulo - SP', description: 'Luna foi encontrada filhote e está vacinada e castrada. Muito apegada.' },
  { userIdx: 0, name: 'Thor', species: 'dog', breed: 'Labrador', color: 'Chocolate', age: '3 anos', ageGroup: 'adult', size: 'large', energy: 'medium', temperament: ['protetor', 'leal'], location: 'São Paulo - SP', description: 'Thor é um labrador puro sangue, muito educado e obediente.' },
  { userIdx: 0, name: 'Mimi', species: 'cat', breed: 'Siamês', color: 'Creme', age: '6 meses', ageGroup: 'cub', size: 'small', energy: 'high', temperament: ['brincalhona', 'curiosa'], location: 'São Paulo - SP', description: 'Mimi é uma filhote cheia de energia e muito dócil.' },
  { userIdx: 0, name: 'Bolinha', species: 'dog', breed: 'SRD', color: 'Preto', age: '4 anos', ageGroup: 'adult', size: 'small', energy: 'low', temperament: ['tranquilo', 'amoroso'], location: 'São Paulo - SP', description: 'Bolinha é um cãozinho idoso que precisa de um lar tranquilo' },
  // João (5 pets)
  { userIdx: 1, name: 'Mel', species: 'dog', breed: 'Golden', color: 'Dourado', age: '1 ano', ageGroup: 'young', size: 'large', energy: 'high', temperament: ['amigável', 'inteligente'], location: 'Rio de Janeiro - RJ', description: 'Mel é uma golden retriever cheia de alegria, vacinada e castrada.' },
  { userIdx: 1, name: 'Pipoca', species: 'cat', breed: 'SRD', color: 'Branco', age: '2 anos', ageGroup: 'adult', size: 'small', energy: 'medium', temperament: ['calma', 'independente'], location: 'Rio de Janeiro - RJ', description: 'Pipoca é uma gata que prefere adultos. Muito limpa.' },
  { userIdx: 1, name: 'Rex', species: 'dog', breed: 'Pastor', color: 'Tan e Preto', age: '5 anos', ageGroup: 'adult', size: 'large', energy: 'medium', temperament: ['protetor', 'fiel'], location: 'Rio de Janeiro - RJ', description: 'Rex é um pastor alemão treinado, excelente cão de guarda.' },
  { userIdx: 1, name: 'Nina', species: 'cat', breed: 'SRD', color: 'Preto', age: '8 meses', ageGroup: 'cub', size: 'small', energy: 'high', temperament: ['brincalhona', 'curiosa'], location: 'Rio de Janeiro - RJ', description: 'Nina é uma filhote brincalhona que se dá bem com crianças.' },
  { userIdx: 1, name: 'Toddy', species: 'dog', breed: 'SRD', color: 'Marrom', age: '3 anos', ageGroup: 'adult', size: 'medium', energy: 'medium', temperament: ['amigável', 'tranquilo'], location: 'Rio de Janeiro - RJ', description: 'Toddy é um vira-lata resgatado da enchente. Muito grato e carinhoso.' },
  // Ana (5 pets)
  { userIdx: 2, name: 'Bela', species: 'dog', breed: 'SRD', color: 'Branco e Marrom', age: '3 anos', ageGroup: 'adult', size: 'medium', energy: 'medium', temperament: ['calma', 'carinhosa'], location: 'Belo Horizonte - MG', description: 'Bela foi resgatada de maus-tratos. Superou o trauma e é uma cachorra amorosa.' },
  { userIdx: 2, name: 'Paçoca', species: 'cat', breed: 'SRD', color: 'Laranja', age: '2 anos', ageGroup: 'adult', size: 'small', energy: 'medium', temperament: ['amigável', 'guloso'], location: 'Belo Horizonte - MG', description: 'Paçoca é um gato que adora carinho e comida. Vacinas em dia.' },
  { userIdx: 2, name: 'Duke', species: 'dog', breed: 'Boxer', color: 'Tigrado', age: '4 anos', ageGroup: 'adult', size: 'large', energy: 'high', temperament: ['brincalhão', 'protetor'], location: 'Belo Horizonte - MG', description: 'Duke é um boxer cheio de energia. Precisa de espaço para correr.' },
  { userIdx: 2, name: 'Frajola', species: 'cat', breed: 'SRD', color: 'Preto e Branco', age: '1 ano', ageGroup: 'young', size: 'small', energy: 'high', temperament: ['brincalhão', 'curioso'], location: 'Belo Horizonte - MG', description: 'Frajola foi resgatado filhote. Muito esperto e amoroso.' },
  { userIdx: 2, name: 'Amora', species: 'dog', breed: 'SRD', color: 'Preto', age: '6 meses', ageGroup: 'cub', size: 'small', energy: 'high', temperament: ['brincalhona', 'inteligente'], location: 'Belo Horizonte - MG', description: 'Amora é uma filhote cheia de vida que adora crianças.' },
  // Carlos (5 pets)
  { userIdx: 3, name: 'Bruce', species: 'dog', breed: 'SRD', color: 'Preto', age: '5 anos', ageGroup: 'adult', size: 'large', energy: 'low', temperament: ['tranquilo', 'leal'], location: 'Curitiba - PR', description: 'Bruce é um cão grande mas de energia baixa. Ótimo para apartamento.' },
  { userIdx: 3, name: 'Lilica', species: 'cat', breed: 'Persa', color: 'Branco', age: '4 anos', ageGroup: 'adult', size: 'small', energy: 'low', temperament: ['calma', 'independente'], location: 'Curitiba - PR', description: 'Lilica é uma gata persa de pelagem longa. Higiênica.' },
  { userIdx: 3, name: 'Tobias', species: 'dog', breed: 'SRD', color: 'Caramelo', age: '2 anos', ageGroup: 'young', size: 'medium', energy: 'high', temperament: ['amigável', 'brincalhão'], location: 'Curitiba - PR', description: 'Tobias foi encontrado perdido. Muito sociável com outros cães.' },
  { userIdx: 3, name: 'Sushi', species: 'cat', breed: 'SRD', color: 'Cinza', age: '1 ano', ageGroup: 'young', size: 'small', energy: 'medium', temperament: ['tranquilo', 'carinhoso'], location: 'Curitiba - PR', description: 'Sushi é um gato que adora colo e dormir no sol.' },
  { userIdx: 3, name: 'Estrela', species: 'dog', breed: 'SRD', color: 'Branco', age: '7 meses', ageGroup: 'cub', size: 'medium', energy: 'high', temperament: ['brincalhona', 'curiosa'], location: 'Curitiba - PR', description: 'Estrela é uma filhote que adora brincar e está com vacinas em dia.' },
  // Juliana (5 pets)
  { userIdx: 4, name: 'Pituco', species: 'dog', breed: 'SRD', color: 'Marrom', age: '1 ano', ageGroup: 'young', size: 'small', energy: 'high', temperament: ['brincalhão', 'amigável'], location: 'Porto Alegre - RS', description: 'Pituco é pequeno mas cheio de energia. Ideal para quem tem tempo.' },
  { userIdx: 4, name: 'Pretinha', species: 'cat', breed: 'SRD', color: 'Preto', age: '3 anos', ageGroup: 'adult', size: 'small', energy: 'medium', temperament: ['calma', 'amorosa'], location: 'Porto Alegre - RS', description: 'Pretinha foi resgatada grávida. Agora castrada e vacinada.' },
  { userIdx: 4, name: 'Buddy', species: 'dog', breed: 'Beagle', color: 'Tricolor', age: '2 anos', ageGroup: 'young', size: 'medium', energy: 'high', temperament: ['amigável', 'farejador'], location: 'Porto Alegre - RS', description: 'Buddy é um beagle cheio de energia que adora farejar tudo.' },
  { userIdx: 4, name: 'Xaninha', species: 'cat', breed: 'SRD', color: 'Tricolor', age: '5 meses', ageGroup: 'cub', size: 'small', energy: 'high', temperament: ['brincalhona', 'curiosa'], location: 'Porto Alegre - RS', description: 'Xaninha é a filhote mais brincalhona da ninhada.' },
  { userIdx: 4, name: 'Zeca', species: 'dog', breed: 'SRD', color: 'Preto e Bege', age: '6 anos', ageGroup: 'adult', size: 'medium', energy: 'low', temperament: ['tranquilo', 'fiel'], location: 'Porto Alegre - RS', description: 'Zeca é um cão idoso que precisa de um lar tranquilo.' },
  // Pedro (4 pets)
  { userIdx: 5, name: 'Pantera', species: 'cat', breed: 'SRD', color: 'Preto', age: '2 anos', ageGroup: 'adult', size: 'small', energy: 'medium', temperament: ['independente', 'carinhosa'], location: 'Salvador - BA', description: 'Pantera é uma gata preta cheia de personalidade. Castrada.' },
  { userIdx: 5, name: 'Costelinha', species: 'dog', breed: 'SRD', color: 'Caramelo', age: '1 ano', ageGroup: 'young', size: 'medium', energy: 'high', temperament: ['amigável', 'brincalhão'], location: 'Salvador - BA', description: 'Costelinha foi resgatado da praia. Muito apegado a humanos.' },
  { userIdx: 5, name: 'Fofinha', species: 'cat', breed: 'SRD', color: 'Branco e Cinza', age: '3 anos', ageGroup: 'adult', size: 'small', energy: 'low', temperament: ['calma', 'amorosa'], location: 'Salvador - BA', description: 'Fofinha é uma gata que adora carinho e dormir no colo.' },
  { userIdx: 5, name: 'Trovão', species: 'dog', breed: 'SRD', color: 'Preto', age: '4 anos', ageGroup: 'adult', size: 'large', energy: 'medium', temperament: ['protetor', 'leal'], location: 'Salvador - BA', description: 'Trovão é um cão grande de porte atlético. Vigia bem o terreno.' },
  // Lucia (4 pets)
  { userIdx: 6, name: 'Princesa', species: 'dog', breed: 'SRD', color: 'Branco', age: '3 anos', ageGroup: 'adult', size: 'small', energy: 'medium', temperament: ['calma', 'carinhosa'], location: 'Recife - PE', description: 'Princesa é uma cadelinha delicada que se dá bem com todos.' },
  { userIdx: 6, name: 'Gato Preto', species: 'cat', breed: 'SRD', color: 'Preto', age: '1 ano', ageGroup: 'young', size: 'small', energy: 'medium', temperament: ['amigável', 'brincalhão'], location: 'Recife - PE', description: 'Gato Preto foi resgatado filhote. Muito sociável e vacinado.' },
  { userIdx: 6, name: 'Bisteca', species: 'dog', breed: 'SRD', color: 'Marrom', age: '2 anos', ageGroup: 'young', size: 'medium', energy: 'high', temperament: ['brincalhão', 'amigável'], location: 'Recife - PE', description: 'Bisteca é um cão alegre que ama correr na praia.' },
  { userIdx: 6, name: 'Neguinho', species: 'cat', breed: 'SRD', color: 'Cinza Escuro', age: '4 anos', ageGroup: 'adult', size: 'small', energy: 'low', temperament: ['tranquilo', 'reservado'], location: 'Recife - PE', description: 'Neguinho é um gato adulto que prefere ambientes calmos.' },
];

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  });

  console.log('Conectado ao MySQL. Iniciando seed...');

  try {
    await connection.query('USE petmatch');

    await connection.query('SET FOREIGN_KEY_CHECKS = 0');
    await connection.query('TRUNCATE TABLE chat_messages');
    await connection.query('TRUNCATE TABLE chats');
    await connection.query('TRUNCATE TABLE matches');
    await connection.query('TRUNCATE TABLE appointments');
    await connection.query('TRUNCATE TABLE pet_temperaments');
    await connection.query('TRUNCATE TABLE pet_socialized');
    await connection.query('TRUNCATE TABLE pets');
    await connection.query('TRUNCATE TABLE users');
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');

    const hash = await bcrypt.hash(PASSWORD, 10);

    const userIds = [];

    for (const p of PROTETORES) {
      const [r] = await connection.query(
        `INSERT INTO users (name, email, phone, password_hash, role, sign_up_completed)
         VALUES (?, ?, ?, ?, 'donor', 1)`,
        [p.name, p.email, p.phone, hash]
      );
      userIds.push(r.insertId);
    }

    const [r2] = await connection.query(
      `INSERT INTO users (name, email, phone, password_hash, role, sign_up_completed)
       VALUES (?, ?, ?, ?, 'adopter', 0)`,
      [ADOTANTE.name, ADOTANTE.email, ADOTANTE.phone, hash]
    );
    const adopterId = r2.insertId;

    for (let i = 0; i < PETS.length; i++) {
      const pet = PETS[i];
      const userId = userIds[pet.userIdx];

      const [rp] = await connection.query(
        `INSERT INTO pets (user_id, name, species, breed, color, age, age_group, size, energy, description, photo_url, location, protector_name, protector_phone)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId, pet.name, pet.species, pet.breed, pet.color,
          pet.age, pet.ageGroup, pet.size, pet.energy,
          pet.description, `https://picsum.photos/seed/${pet.name.toLowerCase()}/400/400`, pet.location,
          PROTETORES[pet.userIdx].name, PROTETORES[pet.userIdx].phone
        ]
      );

      const petId = rp.insertId;

      for (const t of (pet.temperament || [])) {
        await connection.query(
          'INSERT INTO pet_temperaments (pet_id, temperament) VALUES (?, ?)',
          [petId, t]
        );
      }
    }

    console.log(`Seed concluído!`);
    console.log(`${PROTETORES.length} protetores criados`);
    console.log(`${PETS.length} pets cadastrados`);
    console.log(`1 adotante criado: ${ADOTANTE.email}`);
    console.log(`Senha padrão de todos: ${PASSWORD}`);
  } catch (err) {
    console.error('Erro no seed:', err.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

seed();
