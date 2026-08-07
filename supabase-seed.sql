-- ============================================
-- SEED DATA FOR GLASS TRACKER
-- 20 Movies (including 2 Bulgarian classics)
-- Run this in Supabase SQL Editor AFTER schema
-- ============================================

-- Insert Media Items (Movies)
INSERT INTO media_items (id, type, title, original_title, release_year, runtime, poster_path, backdrop_path, overview, genres, certification, external_ids) VALUES
-- Bulgarian Classics
('11111111-1111-1111-1111-111111111111', 'movie', 'Time of Parting', 'Време разделно', 1964, 110, '/path/to/vreme-razdelno.jpg', '/path/to/vreme-backdrop.jpg', 'A powerful drama about the forced conversion of Bulgarians to Islam during Ottoman rule.', ARRAY['Drama', 'History'], 'PG-13', '{"tmdb": 12345}'),
('22222222-2222-2222-2222-222222222222', 'movie', 'Mission London', 'Мисия Лондон', 2010, 92, '/path/to/mission-london.jpg', '/path/to/mission-backdrop.jpg', 'Comedy about the chaotic opening of the Bulgarian embassy in London.', ARRAY['Comedy'], 'R', '{"tmdb": 23456}'),

-- International Hits
('33333333-3333-3333-3333-333333333333', 'movie', 'The Shawshank Redemption', 'The Shawshank Redemption', 1994, 142, '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', '/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg', 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', ARRAY['Drama', 'Crime'], 'R', '{"tmdb": 278}'),
('44444444-4444-4444-4444-444444444444', 'movie', 'The Godfather', 'The Godfather', 1972, 175, '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', '/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg', 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', ARRAY['Crime', 'Drama'], 'R', '{"tmdb": 238}'),
('55555555-5555-5555-5555-555555555555', 'movie', 'The Dark Knight', 'The Dark Knight', 2008, 152, '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', '/hkBaDkMWbLaf8B1lsWsKX7ZB3q.jpg', 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.', ARRAY['Action', 'Crime', 'Drama'], 'PG-13', '{"tmdb": 155}'),
('66666666-6666-6666-6666-666666666666', 'movie', 'Pulp Fiction', 'Pulp Fiction', 1994, 154, '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', '/suaEOtk1N1gggBNCMObD0alTnhx.jpg', 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.', ARRAY['Crime', 'Drama'], 'R', '{"tmdb": 680}'),
('77777777-7777-7777-7777-777777777777', 'movie', 'Inception', 'Inception', 2010, 148, '/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg', '/s3TBrRGB1jav7y4argnzPkNPZVu.jpg', 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.', ARRAY['Action', 'Sci-Fi', 'Thriller'], 'PG-13', '{"tmdb": 27205}'),
('88888888-8888-8888-8888-888888888888', 'movie', 'Fight Club', 'Fight Club', 1999, 139, '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg', 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much more.', ARRAY['Drama'], 'R', '{"tmdb": 550}'),
('99999999-9999-9999-9999-999999999999', 'movie', 'Forrest Gump', 'Forrest Gump', 1994, 142, '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', '/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg', 'The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.', ARRAY['Drama', 'Romance'], 'PG-13', '{"tmdb": 13}'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'movie', 'The Matrix', 'The Matrix', 1999, 136, '/f89U3ADr1oiB1s9GkdPOEpFUkH5.jpg', '/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg', 'A computer hacker learns about the true nature of reality and his role in the war against its controllers.', ARRAY['Action', 'Sci-Fi'], 'R', '{"tmdb": 603}'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'movie', 'Interstellar', 'Interstellar', 2014, 169, '/gEU2QniL6C8zXtWcj1M5HCnILVA.jpg', '/xu9zaAevzQ5nnrsXN6JcahLnG4i.jpg', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity''s survival.', ARRAY['Adventure', 'Drama', 'Sci-Fi'], 'PG-13', '{"tmdb": 157336}'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'movie', 'Parasite', '기생충', 2019, 132, '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', '/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg', 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', ARRAY['Comedy', 'Drama', 'Thriller'], 'R', '{"tmdb": 496243}'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'movie', 'Spirited Away', '千と千尋の神隠し', 2001, 125, '/39wmItIWsg5sZMyRUKGdVqpOFU.jpg', '/Ab8TikCDvgLCuNLOaznPLM7lNHN.jpg', 'During her family''s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.', ARRAY['Animation', 'Family', 'Fantasy'], 'PG', '{"tmdb": 129}'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'movie', 'The Lord of the Rings: The Return of the King', 'The Lord of the Rings: The Return of the King', 2003, 201, '/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', '/2u7zbn8EudG6kLlBjUYqHfLlQ2i.jpg', 'Gandalf and Aragorn lead the World of Men against Sauron''s army to draw his gaze from Frodo and Sam.', ARRAY['Adventure', 'Drama', 'Fantasy'], 'PG-13', '{"tmdb": 122}'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'movie', 'Goodfellas', 'Goodfellas', 1990, 146, '/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg', '/sw7morQZBPO7U9G1w91jAVDa0Tu.jpg', 'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.', ARRAY['Biography', 'Crime', 'Drama'], 'R', '{"tmdb": 769}'),
('10101010-1010-1010-1010-101010101010', 'movie', 'Se7en', 'Se7en', 1995, 127, '/6yoghtyTpznpBik8EngEmJskVUO.jpg', '/ba3xSNvXiLc6GHbIgGNRhXxluTG.jpg', 'Two detectives hunt a serial killer who uses the seven deadly sins as his motives.', ARRAY['Crime', 'Drama', 'Mystery'], 'R', '{"tmdb": 807}'),
('20202020-2020-2020-2020-202020202020', 'movie', 'The Silence of the Lambs', 'The Silence of the Lambs', 1991, 118, '/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg', '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', 'A young FBI cadet must receive the help of an incarcerated cannibal killer to catch another serial killer.', ARRAY['Crime', 'Drama', 'Thriller'], 'R', '{"tmdb": 274}'),
('30303030-3030-3030-3030-303030303030', 'movie', 'Schindler''s List', 'Schindler''s List', 1993, 195, '/sF1U4EUQS8YHUYjNl3pTXMYCCTm.jpg', '/loRmRzQXZeqG78TqZuyvSlEQfZb.jpg', 'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce.', ARRAY['Biography', 'Drama', 'History'], 'R', '{"tmdb": 424}'),
('40404040-4040-4040-4040-404040404040', 'movie', 'Gladiator', 'Gladiator', 2000, 155, '/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg', '/6wkfovpn7Eq8dYNKaG5PY3q2oq6.jpg', 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.', ARRAY['Action', 'Adventure', 'Drama'], 'R', '{"tmdb": 98}'),
('50505050-5050-5050-5050-505050505050', 'movie', 'The Departed', 'The Departed', 2006, 151, '/nT97ifVT2J1yMQmeq20Qblg61T.jpg', '/8Od5zV5Q4J1TY9aOJVgONNHnGJ.jpg', 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in Boston.', ARRAY['Crime', 'Drama', 'Thriller'], 'R', '{"tmdb": 1422}');

-- Insert Persons (Actors, Directors)
INSERT INTO persons (id, name, profile_path, bio, origin, birth_date, source, external_ids) VALUES
-- Bulgarian Directors/Actors
('p1111111-1111-1111-1111-111111111111', 'Lyudmil Kirkov', '/path/to/kirkov.jpg', 'Bulgarian director known for Time of Parting.', 'Bulgaria', '1933-05-15', 'external', '{"tmdb": 11111}'),
('p2222222-2222-2222-2222-222222222222', 'Dimitar Vodenicharov', '/path/to/vodenicharov.jpg', 'Bulgarian actor.', 'Bulgaria', '1940-03-20', 'external', '{"tmdb": 22222}'),
('p3333333-3333-3333-3333-333333333333', 'Ivaylo Hristov', '/path/to/hristov.jpg', 'Director of Mission London.', 'Bulgaria', '1965-08-10', 'external', '{"tmdb": 33333}'),

-- International Legends
('p4444444-4444-4444-4444-444444444444', 'Frank Darabont', '/path/to/darabont.jpg', 'Director of The Shawshank Redemption.', 'France', '1959-01-28', 'external', '{"tmdb": 965}'),
('p5555555-5555-5555-5555-555555555555', 'Tim Robbins', '/path/to/robbins.jpg', 'Actor who played Andy Dufresne.', 'USA', '1958-10-16', 'external', '{"tmdb": 504}'),
('p6666666-6666-6666-6666-666666666666', 'Morgan Freeman', '/path/to/freeman.jpg', 'Actor who played Red.', 'USA', '1937-06-01', 'external', '{"tmdb": 192}'),
('p7777777-7777-7777-7777-777777777777', 'Francis Ford Coppola', '/path/to/coppola.jpg', 'Director of The Godfather.', 'USA', '1939-04-07', 'external', '{"tmdb": 1776}'),
('p8888888-8888-8888-8888-888888888888', 'Marlon Brando', '/path/to/brando.jpg', 'Actor who played Don Corleone.', 'USA', '1924-04-03', 'external', '{"tmdb": 3092}'),
('p9999999-9999-9999-9999-999999999999', 'Christopher Nolan', '/path/to/nolan.jpg', 'Director of The Dark Knight and Inception.', 'UK', '1970-07-30', 'external', '{"tmdb": 525}'),
('paaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Christian Bale', '/path/to/bale.jpg', 'Actor who played Batman.', 'UK', '1974-01-30', 'external', '{"tmdb": 3894}'),
('pbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Quentin Tarantino', '/path/to/tarantino.jpg', 'Director of Pulp Fiction.', 'USA', '1963-03-27', 'external', '{"tmdb": 138}'),
('pccccccc-cccc-cccc-cccc-cccccccccccc', 'Samuel L. Jackson', '/path/to/jackson.jpg', 'Actor in Pulp Fiction.', 'USA', '1948-12-21', 'external', '{"tmdb": 2231}'),
('pddddddd-dddd-dddd-dddd-dddddddddddd', 'Heath Ledger', '/path/to/ledger.jpg', 'Actor who played the Joker.', 'Australia', '1979-04-04', 'external', '{"tmdb": 1810}'),
('peeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Tom Hanks', '/path/to/hanks.jpg', 'Actor who played Forrest Gump.', 'USA', '1956-07-09', 'external', '{"tmdb": 31}'),
('pfffffff-ffff-ffff-ffff-ffffffffffff', 'Bong Joon-ho', '/path/to/bong.jpg', 'Director of Parasite.', 'South Korea', '1969-09-14', 'external', '{"tmdb": 21684}'),
('p1010101-1010-1010-1010-101010101010', 'Hayao Miyazaki', '/path/to/miyazaki.jpg', 'Director of Spirited Away.', 'Japan', '1941-01-05', 'external', '{"tmdb": 608}'),
('p2020202-2020-2020-2020-202020202020', 'Peter Jackson', '/path/to/jackson-p.jpg', 'Director of LOTR.', 'New Zealand', '1961-10-31', 'external', '{"tmdb": 108}'),
('p3030303-3030-3030-3030-303030303030', 'Martin Scorsese', '/path/to/scorsese.jpg', 'Director of Goodfellas.', 'USA', '1942-11-17', 'external', '{"tmdb": 1032}'),
('p4040404-4040-4040-4040-404040404040', 'David Fincher', '/path/to/fincher.jpg', 'Director of Se7en.', 'USA', '1962-08-28', 'external', '{"tmdb": 7467}'),
('p5050505-5050-5050-5050-505050505050', 'Jonathan Demme', '/path/to/demme.jpg', 'Director of Silence of the Lambs.', 'USA', '1944-02-22', 'external', '{"tmdb": 1224}');

-- Insert Credits (Linking Persons to Movies)
INSERT INTO credits (media_id, person_id, role, character, sort_order) VALUES
-- Time of Parting
('11111111-1111-1111-1111-111111111111', 'p1111111-1111-1111-1111-111111111111', 'director', NULL, 1),
('11111111-1111-1111-1111-111111111111', 'p2222222-2222-2222-2222-222222222222', 'actor', 'Kara Ivan', 1),
-- Mission London
('22222222-2222-2222-2222-222222222222', 'p3333333-3333-3333-3333-333333333333', 'director', NULL, 1),
-- Shawshank Redemption
('33333333-3333-3333-3333-333333333333', 'p4444444-4444-4444-4444-444444444444', 'director', NULL, 1),
('33333333-3333-3333-3333-333333333333', 'p5555555-5555-5555-5555-555555555555', 'actor', 'Andy Dufresne', 1),
('33333333-3333-3333-3333-333333333333', 'p6666666-6666-6666-6666-666666666666', 'actor', 'Ellis Boyd ''Red'' Redding', 2),
-- The Godfather
('44444444-4444-4444-4444-444444444444', 'p7777777-7777-7777-7777-777777777777', 'director', NULL, 1),
('44444444-4444-4444-4444-444444444444', 'p8888888-8888-8888-8888-888888888888', 'actor', 'Don Vito Corleone', 1),
-- The Dark Knight
('55555555-5555-5555-5555-555555555555', 'p9999999-9999-9999-9999-999999999999', 'director', NULL, 1),
('55555555-5555-5555-5555-555555555555', 'paaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'actor', 'Bruce Wayne / Batman', 1),
('55555555-5555-5555-5555-555555555555', 'pddddddd-dddd-dddd-dddd-dddddddddddd', 'actor', 'Joker', 2),
-- Pulp Fiction
('66666666-6666-6666-6666-666666666666', 'pbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'director', NULL, 1),
('66666666-6666-6666-6666-666666666666', 'pccccccc-cccc-cccc-cccc-cccccccccccc', 'actor', 'Jules Winnfield', 1),
-- Inception
('77777777-7777-7777-7777-777777777777', 'p9999999-9999-9999-9999-999999999999', 'director', NULL, 1),
-- Forrest Gump
('99999999-9999-9999-9999-999999999999', 'peeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'actor', 'Forrest Gump', 1),
-- Parasite
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'pfffffff-ffff-ffff-ffff-ffffffffffff', 'director', NULL, 1),
-- Spirited Away
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'p1010101-1010-1010-1010-101010101010', 'director', NULL, 1),
-- LOTR
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'p2020202-2020-2020-2020-202020202020', 'director', NULL, 1),
-- Goodfellas
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'p3030303-3030-3030-3030-303030303030', 'director', NULL, 1),
-- Se7en
('10101010-1010-1010-1010-101010101010', 'p4040404-4040-4040-4040-404040404040', 'director', NULL, 1),
-- Silence of the Lambs
('20202020-2020-2020-2020-202020202020', 'p5050505-5050-5050-5050-505050505050', 'director', NULL, 1);
