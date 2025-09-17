Testitud endpointid
1) POST /pet – uue looma loomine  
2) GET /pet/{id} – loomade otsimine ID järgi  
3) PUT /pet – olemasoleva looma andmete uuendamine  
4) GET /pet/{id} (negatiivne juhtum)** – otsing vale ID-ga (eeldatud 404)  
5) DELETE /pet/{id} – looma kustutamine  

Testistsenaariumid
- Funktsionaalsed testid: loomise, lugemise, uuendamise ja kustutamise voog töötas edukalt.  
- Negatiivne test: päring vale ID-ga tagastas 404, nagu oodatud.  
- HTTP meetodid: kasutatud kõik nõutud meetodid – GET, POST, PUT, DELETE.  

Vaatused ja tähelepanekud
- Petstore API on üldiselt stabiilne, kuid mõnikord võivad tulemused sõltuda serveri seisust.  
- Negatiivsed testid on olulised, sest API võib mõnel juhul tagastada ootamatuid vastuseid.  
- Edge-case’id (nt väga suured ID väärtused või puuduvad väljad) võiks veel lisada täiendava katvuse jaoks.  

Kasutatud tööriistad
- Jest – testiraamistik  
- Supertest – HTTP päringute tegemiseks  
- Node.js – testide käivitamiseks  

Kokkuvõte
Kõik nõutud eesmärgid said täidetud: vähemalt viis teststsenaariumi, erinevad HTTP meetodid, funktsionaalsed ja negatiivsed juhtumid. Projekti saab kasutada näidisena API testimise automatiseerimise oskuste näitamiseks.
