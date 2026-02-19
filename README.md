# IconVote ⭐ — React + Firebase

Sistema de votação de ícones de app com crossfade animado entre variações de cor, backend Firestore e ranking em tempo real.

---

## 📁 Estrutura do projeto

```
iconvote/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── icons/
│       ├── icon_01a.png   ← variação de cor A
│       ├── icon_01b.png   ← variação de cor B
│       ├── icon_02a.png
│       ├── icon_02b.png
│       └── ... (até icon_08b.png)
└── src/
    ├── main.jsx            ← entry point
    ├── App.jsx             ← roteamento entre páginas
    ├── index.css           ← todos os estilos globais
    ├── firebase-config.js  ← carrega variáveis de ambiente
    ├── firebase.js         ← inicialização do Firebase
    ├── icons.js            ← ⚠️ configure nomes e caminhos
    ├── hooks/
    │   ├── useVariant.js   ← loop de crossfade (2s)
    │   └── useToast.js
    └── components/
        ├── IconDisplay.jsx ← ícone com animação de variação
        ├── Stars.jsx       ← estrelas clicáveis
        ├── VotePage.jsx    ← tela de votação
        ├── ThanksPage.jsx  ← tela de agradecimento
        ├── RankingPage.jsx ← ranking com média
        └── Toast.jsx
```

---

## ⚙️ Setup

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar Firebase
1. Copie o arquivo `env.example` para `.env`:
```bash
cp env.example .env
```

2. Edite o arquivo `.env` com suas credenciais do [Firebase Console](https://console.firebase.google.com/):
```env
VITE_FIREBASE_API_KEY=sua_api_key_aqui
VITE_FIREBASE_AUTH_DOMAIN=seu_auth_domain_aqui
VITE_FIREBASE_DATABASE_URL=sua_database_url_aqui
VITE_FIREBASE_PROJECT_ID=seu_project_id_aqui
VITE_FIREBASE_STORAGE_BUCKET=seu_storage_bucket_aqui
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id_aqui
VITE_FIREBASE_APP_ID=seu_app_id_aqui
VITE_FIREBASE_MEASUREMENT_ID=seu_measurement_id_aqui
```

⚠️ **Importante**: O arquivo `.env` não será commitado no Git, mantendo suas credenciais seguras.

Regras do Firestore para desenvolvimento:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /icon_votes/{doc} {
      allow read, write: if true;
    }
  }
}
```

### 3. Adicionar imagens
Coloque suas imagens em `public/icons/` seguindo a convenção:
- `icon_01a.png` → variação de cor A do ícone 1
- `icon_01b.png` → variação de cor B do ícone 1
- ...até `icon_08b.png`

### 4. Configurar os ícones
Edite `src/icons.js` com os nomes e descrições reais:
```js
const ICONS = [
  { id: "icon_01", name: "Meu App", desc: "Um subtítulo", img: "/icons/icon_01a.png", img2: "/icons/icon_01b.png" },
  ...
];
```

### 5. Rodar
```bash
npm run dev
```

### 6. Build para produção
```bash
npm run build
```

---

## 🔥 Como funciona a animação

O hook `useVariant` usa `setInterval` de 2 segundos para alternar um estado booleano `showB`. Quando `showB` é `true`, a classe `show-b` é aplicada ao container do ícone, que via CSS inverte a opacidade das duas imagens com `transition: opacity 0.7s ease-in-out`, criando um crossfade suave e contínuo.

No ranking, todos os ícones compartilham o mesmo `useVariant` no componente pai (`RankingPage`), então alternam de forma sincronizada.
