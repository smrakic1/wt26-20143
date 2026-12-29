-- Import u phpMyAdmin (kartica Import) prije pokretanja aplikacija.
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS wt_lab9 CHARACTER SET utf8mb4;
USE wt_lab9;

DROP TABLE IF EXISTS artikli, prijave, stavka;

CREATE TABLE artikli (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kolicina INT UNSIGNED NOT NULL
);
INSERT INTO artikli (naziv, kolicina) VALUES
  ('Olovka', 100), ('Sveska', 25), ('Marker', 8), ('Klamerica', 0);

CREATE TABLE prijave (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kontakt VARCHAR(100) NOT NULL,
  internaNapomena VARCHAR(255)
);
INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
  ('Kvar rasvjete', 'amina@example.com', 'Proslijediti domaru'),
  ('Spora mreža', 'tarik@example.com', 'Ponovljena prijava'),
  ('Pokvaren projektor', 'lejla@example.com', 'Čeka se rezervni dio');

CREATE TABLE stavka (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kategorija VARCHAR(50) NOT NULL,
  kolicina INT UNSIGNED NOT NULL
);
INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
  ('Laptop', 'Elektronika', 5), ('Monitor', 'Elektronika', 7), ('Miš', 'Elektronika', 20),
  ('Stolica', 'Namještaj', 12), ('Stol', 'Namještaj', 6),
  ('Papir', 'Kancelarija', 40);
