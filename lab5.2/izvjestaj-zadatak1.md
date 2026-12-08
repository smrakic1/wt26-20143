**IZVJEŠTAJ: HTTP zahtjevi za etf.unsa.ba**

**a) HTTP metoda**

Zahtjev se šalje metodom GET, jer od servera samo tražim stranicu. Prvi zahtjev na http://etf.unsa.ba/ je dobio status 307 Temporary Redirect, pa me preglednik preusmjerio na https://etf.unsa.ba/, gdje je odgovor bio 200 OK.

**b) Vrijeme prvog i posljednjeg odgovora**

Za prvi odgovor (sam HTML dokument, 200 OK) trebalo je ukupno 404,87 ms, od čega sam na server čekala 46,36 ms. Posljednji odgovor je stigao nakon 8,76 s (Finish), a stranica se učitala za 8,72 s (Load).

**c) Zahtjev i odgovor za sliku**

Posmatrala sam sliku sigmund_lm_c_Q6h_Qo10_unsplash_e55e6e48bd.jpg. Veličina tijela odgovora je 223072 bajta.

Zaglavlja odgovora:

- Accept-Ranges: bytes. Server dozvoljava da se traži samo dio fajla, u bajtima.
- Content-Length: 223072. Veličina slike u bajtima.
- Content-Type: image/jpeg. Server šalje JPEG sliku.
- Date: Tue, 08 Dec 2026 01:04:28 GMT. Kada je odgovor poslan.
- Etag: "68e00444-36760". Oznaka verzije slike, po njoj preglednik zna je li se slika promijenila.
- Last-Modified: Fri, 03 Oct 2025 17:13:40 GMT. Kada je slika zadnji put izmijenjena.
- Server: nginx/1.24.0. Softver koji radi na serveru.

Zaglavlja zahtjeva:

- :authority: etf.unsa.ba. Server kojem šaljem zahtjev.
- :method: GET. Metoda zahtjeva.
- :path: /uploads/sigmund_lm_c_Q6h_Qo10_unsplash_e55e6e48bd.jpg. Putanja do slike.
- :scheme: https. Protokol koji se koristi.
- Accept: image/jxl, image/avif, image/webp, image/apng, image/svg+xml, image/*, */*;q=0.8. Formati koje preglednik prihvata.
- Accept-Encoding: gzip, deflate, br, zstd. Kompresije koje preglednik podržava.
- Accept-Language: bs-BA,bs;q=0.9,en-US;q=0.8,en;q=0.7. Najradije bosanski, pa engleski.
- Cache-Control: no-cache. Ne koristiti keširanu kopiju bez provjere, jer mi je uključeno Disable cache.
- Cookie: _ga, _gid, GATSBY_LOCALE=bs (vrijednosti skraćene). Podaci koje je stranica ranije sačuvala u pregledniku, za analitiku i izabrani jezik.
- Pragma: no-cache. Isto što i Cache-Control: no-cache, za starije servere.
- Priority: i. Koliko je zahtjev prioritetan.
- Referer: https://etf.unsa.ba/. Stranica s koje se slika traži.
- Sec-Ch-Ua: "Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158". Preglednik i njegova verzija.
- Sec-Ch-Ua-Mobile: ?0. Ne koristim mobilni uređaj.
- Sec-Ch-Ua-Platform: "Windows". Operativni sistem.
- Sec-Fetch-Dest: image. Tražim sliku.
- Sec-Fetch-Mode: no-cors. Način na koji se resurs dohvata, uobičajeno za slike.
- Sec-Fetch-Site: same-origin. Slika je na istoj adresi kao i stranica.
- User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36. Preglednik i sistem koji koristim.

**d) Zaglavlje s web pretraživačem**

To je zaglavlje User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36. Iz njega se vidi da koristim Chrome na Windowsu.

**e) Ukupan broj zahtjeva**

Ukupno je upućeno 66 zahtjeva.
