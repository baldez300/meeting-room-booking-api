# ANALYYSI

## 1. Mitä tekoäly teki hyvin?

Tekoäly tuotti nopeasti toimivan perusratkaisun, joka täytti tehtävän keskeiset vaatimukset. Se loi Express.js + TypeScript -pohjaisen REST API:n, jossa oli selkeästi määritellyt endpointit varauksen luontiin, poistoon ja listaamiseen. Perusliiketoimintasäännöt, kuten päällekkäisten varausten estäminen sekä aloitus- ja lopetusajan vertailu, oli huomioitu oikeansuuntaisesti. Lisäksi tekoäly hyödynsi UUID-tunnisteita ja TypeScript-rajapintoja, mikä paransi koodin ymmärrettävyyttä ja tyyppiturvaa verrattuna puhtaaseen JavaScript-ratkaisuun.

## 2. Mitä tekoäly teki huonosti?

Tekoälyn tuottama ratkaisu oli rakenteellisesti yksinkertainen mutta liian monoliittinen. Kaikki sovelluslogiikka oli sijoitettu suoraan HTTP-controlleriin, mikä vaikeutti koodin ylläpidettävyyttä ja testattavuutta. Syötevalidointi oli puutteellista: esimerkiksi virheellisiä tai epäkelpoja päivämääräarvoja ei käsitelty riittävän tarkasti. Päällekkäisyystarkistus toimi perus tapauksissa, mutta ei huomioinut kaikkia reunatapauksia eksplisiittisesti. Lisäksi virheenkäsittely oli hajanaista eikä noudattanut yhtenäistä rakennetta, ja globaali muistissa oleva taulukko oli kytketty liian tiukasti HTTP-kerrokseen.

## 3. Mitkä olivat tärkeimmät parannukset, jotka teit tekoälyn tuottamaan koodiin ja miksi?

Keskeisin parannus oli sovelluksen rakenteen selkeyttäminen jakamalla vastuut eri kerroksiin. Erotin reitityksen, controller-logiikan, liiketoimintasäännöt ja tallennuslogiikan omiin moduuleihinsa, mikä paransi koodin luettavuutta ja noudatti paremmin yleisiä ohjelmistoarkkitehtuurin periaatteita. Lisäsin keskitetyn ja johdonmukaisen syötevalidoinnin sekä tarkemman päivämäärien käsittelyn, jotta virheelliset syötteet havaitaan luotettavasti. Päällekkäisyystarkistus täsmennettiin ja virheenkäsittelyä parannettiin palauttamalla selkeät HTTP-virhekoodit ja -viestit. Näiden muutosten tavoitteena oli tehdä lopullisesta ratkaisusta tuotantokelpoisempi, helpommin laajennettava ja ammattimaisempi kuin alkuperäinen tekoälyn tuottama versio.
