CREATE DATABASE IF NOT EXISTS petmatch
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE petmatch;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('adopter', 'donor') NOT NULL DEFAULT 'adopter',
  location VARCHAR(150) DEFAULT '',
  photo_url TEXT,
  residence_type ENUM('house', 'apartment') DEFAULT 'house',
  has_yard TINYINT(1) DEFAULT 0,
  active_level ENUM('low', 'medium', 'high') DEFAULT 'medium',
  has_children TINYINT(1) DEFAULT 0,
  has_other_pets TINYINT(1) DEFAULT 0,
  stays_home ENUM('always', 'sometimes', 'rarely') DEFAULT NULL,
  travel_availability TINYINT(1) DEFAULT NULL,
  preferred_species VARCHAR(20) DEFAULT 'all',
  preferred_size VARCHAR(50) DEFAULT 'small,medium',
  preferred_age VARCHAR(50) DEFAULT 'cub,young,adult',
  collection_address TEXT,
  can_deliver_pet TINYINT(1) DEFAULT 0,
  sign_up_completed TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de pets
CREATE TABLE IF NOT EXISTS pets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  species VARCHAR(30) NOT NULL,
  breed VARCHAR(100) DEFAULT '',
  color VARCHAR(50) DEFAULT '',
  age VARCHAR(50) DEFAULT '',
  age_group ENUM('cub', 'young', 'adult', 'senior') DEFAULT 'young',
  size ENUM('small', 'medium', 'large') DEFAULT 'medium',
  energy ENUM('low', 'medium', 'high') DEFAULT 'medium',
  description TEXT,
  photo_url TEXT,
  photo_urls TEXT,
  location VARCHAR(150) DEFAULT '',
  protector_name VARCHAR(100) DEFAULT '',
  protector_phone VARCHAR(20) DEFAULT '',
  is_adopted TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Temperamentos do pet (relação N:N)
CREATE TABLE IF NOT EXISTS pet_temperaments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pet_id INT NOT NULL,
  temperament VARCHAR(50) NOT NULL,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
);

-- Socialização do pet (relação N:N)
CREATE TABLE IF NOT EXISTS pet_socialized (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pet_id INT NOT NULL,
  social_with VARCHAR(50) NOT NULL,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
);

-- Matches (likes/dislikes)
CREATE TABLE IF NOT EXISTS matches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pet_id INT NOT NULL,
  liked TINYINT(1) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
  UNIQUE KEY unique_match (user_id, pet_id)
);

-- Chats
CREATE TABLE IF NOT EXISTS chats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pet_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
  UNIQUE KEY unique_chat (user_id, pet_id)
);

-- Mensagens do chat
CREATE TABLE IF NOT EXISTS chat_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chat_id INT NOT NULL,
  sender ENUM('user', 'protector') NOT NULL DEFAULT 'user',
  text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE
);

-- Agendamentos de visita
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pet_id INT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled', 'contract_pending_adopter', 'adopted') DEFAULT 'pending',
  notes TEXT,
  contract_terms TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
);

-- Configuração de IA para protetores
CREATE TABLE IF NOT EXISTS ai_config (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  ai_enabled TINYINT(1) DEFAULT 0,
  ai_instructions TEXT,
  welcome_message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Welcome_message column added inline above; for existing DBs, run manually:
-- ALTER TABLE ai_config ADD COLUMN welcome_message TEXT AFTER ai_instructions;
