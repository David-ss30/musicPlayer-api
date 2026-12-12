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