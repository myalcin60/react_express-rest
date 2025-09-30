-- Active: 1750235362805@@127.0.0.1@3306@express_rest
CREATE DATABASE express_rest;
use express_rest;
CREATE Table personnes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100),
    prenom VARCHAR(100),
    age INT
    );

INSERT INTO personnes VALUES 
(null, "Wick", "Jhon", 45),
(null, "Dalton", "Jack", 55),
(null, "Maggio", "Sophie", 35);


SELECT * FROM personnes

DELETE FROM personnes where id=14

UPDATE personnes SET non = ?, prenom=?, age=? WHERE id = ? ;