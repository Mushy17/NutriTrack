SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS nutritrack
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE nutritrack;

CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    type ENUM('Meal', 'Activity') NOT NULL,
    UNIQUE KEY uq_category_name_type (name, type)
);

CREATE TABLE entries (
   id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
   user_id INT UNSIGNED NOT NULL,
   category_id INT UNSIGNED NULL,
   name VARCHAR(100) NOT NULL,
   completed BOOLEAN NOT NULL DEFAULT FALSE,
   type ENUM('Meal', 'Activity') NOT NULL,
   calories INT UNSIGNED NOT NULL,
   date DATE NOT NULL,
   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

   CONSTRAINT fk_entries_user
        FOREIGN KEY (user_id)
            REFERENCES users(id)
            ON DELETE CASCADE,

   CONSTRAINT fk_entries_category
        FOREIGN KEY (category_id)
             REFERENCES categories(id)
             ON DELETE SET NULL,

   INDEX idx_entries_user (user_id)
);

INSERT INTO users (id, name, email, password_hash) VALUES
   (1, 'Ana Demo', 'ana@nutritrack.local', '$2b$10$DbUSOVQvJh5Rtsrtc8Vf0unuIfO8znfs/wjTQ54wN8iFz4XT6W/ES'),
   (2, 'Bogdan Demo', 'bogdan@nutritrack.local', '$2b$10$DbUSOVQvJh5Rtsrtc8Vf0unuIfO8znfs/wjTQ54wN8iFz4XT6W/ES');

INSERT INTO categories (name, type) VALUES
        ('Breakfast', 'Meal'),
        ('Lunch', 'Meal'),
        ('Dinner', 'Meal'),
        ('Snack', 'Meal'),
        ('Cardio', 'Activity'),
        ('Strength', 'Activity'),
        ('Flexibility', 'Activity'),
        ('Other', 'Activity');

INSERT INTO entries (user_id, category_id, name, completed, type, calories, date) VALUES
      (
          1,
          1,
          'Greek Yogurt Breakfast',
          TRUE,
          'Meal',
          420,
          CURDATE()
      ),
      (
          1,
          5,
          'Morning Run',
          FALSE,
          'Activity',
          320,
          CURDATE()
      ),
      (
          1,
          2,
          'Vegetable Pasta Lunch',
          FALSE,
          'Meal',
          560,
          CURDATE()
      );

INSERT INTO entries (
    user_id,
    category_id,
    name,
    completed,
    type,
    calories,
    date
) VALUES
      (2, 5, 'Evening Run', FALSE, 'Activity', 380, CURDATE()),
      (2, 3, 'Chicken Dinner', TRUE, 'Meal', 650, CURDATE());
