USE petmatch;

-- 1. Create the unified characteristics tables
CREATE TABLE IF NOT EXISTS characteristics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS pet_characteristics (
  pet_id INT NOT NULL,
  characteristic_id INT NOT NULL,
  type ENUM('temperament', 'socialization') NOT NULL DEFAULT 'temperament',
  PRIMARY KEY (pet_id, characteristic_id, type),
  FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
  FOREIGN KEY (characteristic_id) REFERENCES characteristics(id) ON DELETE CASCADE
);

-- 2. Migrate existing temperaments
INSERT IGNORE INTO characteristics (name)
SELECT DISTINCT temperament FROM pet_temperaments;

INSERT IGNORE INTO pet_characteristics (pet_id, characteristic_id, type)
SELECT pt.pet_id, c.id, 'temperament'
FROM pet_temperaments pt
JOIN characteristics c ON c.name = pt.temperament;

-- 3. Migrate existing socializations
INSERT IGNORE INTO characteristics (name)
SELECT DISTINCT social_with FROM pet_socialized;

INSERT IGNORE INTO pet_characteristics (pet_id, characteristic_id, type)
SELECT ps.pet_id, c.id, 'socialization'
FROM pet_socialized ps
JOIN characteristics c ON c.name = ps.social_with;

-- 4. Drop the old tables
DROP TABLE IF EXISTS pet_temperaments;
DROP TABLE IF EXISTS pet_socialized;
