# ProbaIT / LSAC_IT - Platformă de Vloguri pentru Departamentul IT

Website-ul unde membrii și pasionații departamentului IT pot posta vloguri, pot vedea cele mai apreciate clipuri din platformă, pot filtra conținutul după tag-uri și își pot gestiona propriul profil. Practic, un hub video dedicat comunității IT.

Am folosit MongoDB, Express, React și Node.js, utilizând JavaScript atât pentru Backend, cât și pentru Frontend.

## Tehnologii Folosite

Am utilizat o serie de tehnologii și librării:

* **Frontend:** React, React Router Dom (`react-router-dom`), CSS (pentru layout și componente responsive).

* **Backend:** Node.js, Express.

* **Baza de date:** MongoDB cu Mongoose (inspectată și gestionată local folosind MongoDB Compass).

* **Auth & Securitate:** Rute dedicate pentru autentificare și recuperare cont (`SignUp`, `Sign-in`, `Forgot-password`).

* **Fișiere & Media:** Upload de fișiere video în formularul de creare vlog (`Adaugare_Vlog`).

* **Tooling & Control versiuni:** Git și GitHub (`Trif-Andrei/LSAC_IT`).

## Cum instalezi și rulezi aplicatia (Usage)

Pentru a rula proiectul local, ai nevoie de Node.js instalat și de un server de MongoDB pornit.

### 1. Clonare și instalare

Deschide terminalul și rulează comenzile:

```bash
git clone https://github.com/Trif-Andrei/LSAC_IT.git
cd LSAC_IT
```

Instalare dependențe Backend:

```bash
cd BACKEND
npm install
```

Instalare dependențe Frontend:

```bash
cd FRONTEND
npm install
```

### 2. Configurare `.env`

În folderul `BACKEND`, creează un fișier numit `.env` și adaugă variabilele necesare pentru serverul Express, conexiunea la MongoDB și autentificare:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lsac_it
JWT_SECRET=un_string_secret_random
```

### 3. Pornire

Ai nevoie de două terminale deschise.

În primul terminal (Backend):

```bash
cd BACKEND
npm run dev
```

În al doilea terminal (Frontend):

```bash
cd FRONTEND
npm run dev
```

Aplicația va fi accesibilă în browser la adresa locală afișată de serverul de dezvoltare (ex. `http://localhost:5173` sau `http://localhost:3000`).

## Funcționalități Implementate și Abordare

### 1. Autentificare și Resetare Parolă (`SignUp`, `Sign-in`, `Forgot-password`)

Am implementat un sistem complet de autentificare conectat la rutele de backend (`/api/signup` și `/api/login`).

* **Securitate cont:** Gestionarea datelor de autentificare și salvarea utilizatorilor în baza de date MongoDB.

* **Forgot Password:** Am implementat pagina și fluxul `Forgot-password` pentru utilizatorii care își uită parola și au nevoie să își recupereze accesul.

### 2. Postarea Vlogurilor (`Adaugare_Vlog`)

Utilizatorii pot crea și publica vloguri noi în platformă.

* **Upload Video:** Am adăugat funcționalitatea de încărcare a fișierelor video direct din interfața `Adaugare_Vlog`, conectată la serverul de backend pentru procesarea și stocarea metadatelor în MongoDB.

### 3. Explorare, Căutare și Filtrare (`Search` & `Most Liked`)

* **Căutare și Tag-uri:** Utilizatorii pot căuta vloguri și le pot filtra după tag-uri pentru a găsi rapid conținutul relevant.

* **Most Liked:** Secțiune dedicată celor mai apreciate vloguri din platformă.

### 4. Profil Utilizator (`ProfilePage`)

* **Profil:** Utilizatorul își poate vizualiza informațiile contului și vlogurile asociate în pagina proprie de profil (`ProfilePage`).

## Probleme Întâmpinate

Dezvoltarea aplicației a presupus mai multe iterații și rezolvarea unor provocări tehnice pe parcurs:

### 1. Upload-ul și gestionarea fișierelor video

* **Problema:** Trimiterea fișierelor video din formularul `Adaugare_Vlog` către backend și corelarea lor cu înregistrările din MongoDB a generat erori inițiale de format și salvare.

* **Rezolvare:** Am ajustat logica de preluare a fișierului în frontend și modul în care backend-ul procesează cererea, verificând ulterior datele salvate direct în MongoDB Compass.

### 2. Sincronizarea rutelor și autentificării Frontend–Backend

* **Problema:** La conectarea paginilor `SignUp`, `Sign-in` și `Forgot-password` cu API-ul Express (`/api/signup`, `/api/login`), au apărut neconcordanțe între datele trimise din formulare și validările din backend.

* **Rezolvare:** Am standardizat payload-urile JSON și am testat fiecare flux pas cu pas până la stabilizarea autentificării.

### 3. Structurarea UI-ului și a componentelor React

* **Problema:** Construirea interfeței (pagini, bare de navigare, input-uri custom, filtrarea pe tag-uri și secțiunea `Most Liked`) a necesitat mai multe refaceri de layout și CSS pentru a arăta coerent.

* **Rezolvare:** Am abordat dezvoltarea iterativ: am pornit de la componente funcționale cu date de test/mock și am rafinat treptat stilurile și rutarea cu `react-router-dom`.

### 4. Background-ul care dispărea în aplicație

* **Problema:** Pe parcursul modificărilor de CSS și al structurării componentelor și rutelor din React, imaginea/stilul de background ajungea să nu se mai vadă pe anumite pagini (fie din cauza căilor relative ale imaginilor, fie pentru că containerele copil suprascriau fundalul sau nu aveau înălțimea corectă setată).

* **Rezolvare:** Am verificat ierarhia CSS, dimensiunile containerelor principale (`min-height: 100vh`) și modul de referențiere al resurselor statice pentru a mă asigura că background-ul rămâne vizibil pe toate paginile.

### 5. Ce am învățat din acest proiect

* **Navigare și Rutare cu `react-router-dom`:** Prima dată am încercat să gestionez trecerea între pagini prin link-uri clasice (`<a>`), ceea ce ducea la reîncărcarea completă a paginii și pierderea stării aplicației. Ulterior am descoperit `react-router-dom` și avantajele pe care le oferă într-un Single Page Application (SPA): navigare instantanee fără refresh, păstrarea stării componentelor, gestionarea curată a rutelor și o experiență mult mai fluidă pentru utilizator.

* **Arhitectura Full-Stack (MERN):** Am înțeles concret cum comunică o aplicație React cu un server Node.js/Express prin cereri HTTP, cum se structurează rutele API și cum se modelează și verifică datele într-o bază de date MongoDB cu Mongoose.

* **Autentificare:** Am învățat cum se gestionează fluxurile de înregistrare, autentificare și resetare a parolei între frontend și backend.

* **Lucrul cu fișiere media și Debugging:** Am căpătat experiență practică în gestionarea upload-urilor de fișiere video, depanarea erorilor între frontend și backend, organizarea componentelor reutilizabile în React și menținerea unui cod curat folosind Git și GitHub.
