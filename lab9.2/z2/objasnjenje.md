# Zašto skrivanje CSS-om nije zaštita

CSS (`display: none`) mijenja samo prikaz. Podaci su i dalje poslani pregledniku,
pa ih korisnik vidi u Network kartici, u DOM-u (Inspect) ili direktnim pozivom
`GET /prijave`.

Zato se podaci ograničavaju na serveru: upit bira samo javne kolone
(`SELECT id, naziv`), a JSON odgovor se formira samo od javnih polja. Povjerljivi
podaci tako uopće ne napuštaju server, a nova kolona u tabeli neće slučajno
postati javna, kao što bi se desilo sa `SELECT *`.
