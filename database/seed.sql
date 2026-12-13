USE music_player;

INSERT INTO artists (name, country) VALUES
  ('Clairo', 'USA'),
  ('Frank Ocean', 'USA'),
  ('Jordan lee', 'USA'),
  ('Jorge ben jor', 'Brasil');
  

INSERT INTO songs (title, release_year, duration_seconds, file_path, artist_id) VALUES
  ('Juna', 2024, 195, 'storage/song-01.mp3', 1),
  ('Monks', 2012, 200, 'storage/song-02.mp3', 2),
  ('What Do i Know', 2016, 246, 'storage/song-03.mp3', 3),
  ('Amante amado', 1978, 269, 'storage/song-04.mp3', 4);

  -- USUÁRIOS DE TESTE
-- admin@example.com / admin123 (admin: pode criar, alterar e excluir)
-- user@example.com  / user1234 (user: recebe 403 nas rotas de escrita)
INSERT INTO users (name, email, password_hash, role) VALUES
  ('Admin', 'admin@example.com', '$2b$10$dtuQSfU8RSml7Z2Av4f7g.32fV8vUV8Rf1H04S9HshfpEAUz5psly', 'admin'),
  ('Listener', 'user@example.com', '$2b$10$O90.zrPUR1fuRGt315jTQOZEzgutnm4VwFKi5KREEwb1lS4HBmqmq', 'user');