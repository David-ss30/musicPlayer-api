CREATE DATABASE IF NOT EXISTS music_player
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE music_player;

CREATE TABLE artists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name varchar(50) NOT NULL,
    country varchar(100) NOT NULL
);

CREATE TABLE songs (
    id int AUTO_INCREMENT PRIMARY KEY,
    title varchar(50) NOT NULL,
    release_year INT NOT NULL,
    duration_seconds INT NOt NULL,
    file_path varchar(200) NOT NULL,
    artist_id INT NOT NULL,
    FOREIGN KEY (artist_id) REFERENCES artists(id)

);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user'
);

CREATE TABLE sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token_hash CHAR(64) NOT NULL UNIQUE,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);