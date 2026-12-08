**IZVJEŠTAJ: GET zahtjev na The Movie DB**

**Zahtjev**

Poslala sam GET zahtjev na https://api.themoviedb.org/3/search/movie. Koristila sam parametre api_key (moj ključ, koji ne objavljujem) i query s vrijednošću Star Wars, što je pojam koji pretražujem.

**Statusni kod**

200 OK, što znači da je zahtjev uspješno obrađen.

**Vrijeme**

Odgovor je stigao za 30 ms, a veličina mu je 4,97 KB.

**Tip sadržaja odgovora**

application/json;charset=utf-8

**Zaglavlja odgovora**

- Content-Type: application/json;charset=utf-8. Odgovor je JSON u UTF-8 kodiranju.
- Transfer-Encoding: chunked. Tijelo se šalje u dijelovima.
- Connection: keep-alive. Veza ostaje otvorena za naredne zahtjeve.
- Date: Tue, 08 Dec 2026 01:28:18 GMT. Datum i vrijeme odgovora.
- Cache-Control: public, max-age=6876. Odgovor se smije keširati 6876 sekundi.
- Content-Encoding: gzip. Tijelo je komprimirano gzip-om.
- Server: openresty. Serverski softver.
- X-Gateway-Cache-Status: HIT. Ulazni server je odgovor uzeo iz svog keša.
- Etag: W/"16ee0e5ec5832a7cded75f1fbe7249dc2a360ba588f0b411fc93a5c3c33f6096". Oznaka verzije odgovora, W/ znači slaba oznaka.
- X-Az: us-east-1c. Zona data centra koja je obradila zahtjev.
- X-Task-Id: ca5b60902efa454a882f7d9d9f0b2682. Interna oznaka procesa na serveru.
- X-Cache: Miss from cloudfront. CloudFront (CDN) nije imao odgovor u kešu.
- Via: 1.1 5cac25c3f8a8e7707f05f3c2c47aa970.cloudfront.net (CloudFront). Posrednik kroz koji je odgovor prošao.
- X-Amz-Cf-Pop: IAD61-P9. CloudFront lokacija koja je poslužila zahtjev.
- Alt-Svc: h3=":443"; ma=86400. Server nudi i HTTP/3 na portu 443, 86400 sekundi.
- X-Amz-Cf-Id: YyL4SmV2eyPJXMeNBwdoHFHY2IqVrnqViOy6Z-TEHZhT2YrinAIPmw==. Jedinstvena oznaka zahtjeva na CloudFront-u.
- Vary: Origin. Keširani odgovor zavisi od zaglavlja Origin.

**Tijelo odgovora (skraćeno)**

Odgovor je u JSON formatu. Dobila sam 183 rezultata na 10 stranica, a prikazana je prva stranica.

```json
{
  "page": 1,
  "results": [
    {
      "id": 11,
      "title": "Star Wars",
      "original_language": "en",
      "release_date": "1977-05-25",
      "vote_average": 8.207,
      "vote_count": 23291
    }
  ],
  "total_pages": 10,
  "total_results": 183
}
```
