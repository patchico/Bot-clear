# 🤖 Bot Clear - Suppression de messages Discord

Bot simple pour supprimer des messages avec la commande `!clear <nombre>`.

---

## 🚀 Étape 1 : Créer le bot sur Discord

1. Va sur https://discord.com/developers/applications
2. Clique **"New Application"** → donne un nom (ex: "ClearBot")
3. Va dans l'onglet **"Bot"** → clique **"Reset Token"** puis **"Copy"** (garde ce token précieusement)
4. Active **Message Content Intent** (dans la section "Privileged Gateway Intents")

## 🔗 Étape 2 : Inviter le bot sur ton serveur

1. Va dans l'onglet **"OAuth2" → "URL Generator"**
2. Coche **"bot"** dans Scopes
3. Coche **"Manage Messages"** et **"Read Messages/View Channels"** dans Bot Permissions
4. Copie l'URL générée, ouvre-la dans ton navigateur
5. Sélectionne ton serveur et autorise le bot

## 🖥️ Étape 3 : Lancer le bot en local (test)

```bash
cd bot-clear
DISCORD_TOKEN="ton_token_ici" npm start
```

## ☁️ Étape 4 : Déployer sur Monkey Network (24/7 gratuit)

1. Va sur https://monkey-network.xyz → **Open dashboard**
2. Crée un compte (email + mot de passe, pas de carte)
3. **Create a server** → choisis **Node.js**
4. Notes les identifiants **SFTP** donnés par le panel
5. Utilise FileZilla / WinSCP pour uploader ces fichiers :
   - `package.json`
   - `index.js`
   - `node_modules/` (ou bien installe via console: `npm install`)
6. Va dans l'onglet **Startup** → mets `npm start`
7. Va dans l'onglet **Environment** → ajoute `DISCORD_TOKEN` = ton token
8. **Start** le bot ✅

---

## 📝 Utilisation

Dans un salon Discord :
```
!clear 10   → supprime les 10 derniers messages
!clear 100  → supprime les 100 derniers messages (max)
```

Le bot a besoin de la permission **"Gérer les messages"** sur le salon.
