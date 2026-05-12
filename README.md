# ⚔️ RPG Manager

> **Offline-first character manager — no login, no backend, no internet required.**

Build and manage complete RPG character sheets directly in your browser. Every stat, skill, spell, and piece of equipment is saved automatically to `localStorage` and ready when you return — even without a connection. Ideal for tabletop sessions in basements, cabins, or anywhere Wi-Fi goes to die.

---

## ✨ Features

- **Full character sheets** — attributes, skills, spells, and equipment all in one place
- **100% offline** — works without internet; perfect for mid-campaign use
- **No account needed** — no login, no server, no data leaving your device
- **Auto-save** — all changes persist instantly via `localStorage`
- **Runs in the browser** — just open the file, no install required

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/rpg-manager.git

# Open in your browser
cd rpg-manager
open index.html
```

No build step. No `npm install`. Just open `index.html` and start rolling.

---

## 🗂️ Project Structure

```
rpg-manager/
├── index.html        # Entry point
├── style.css         # Styles
├── app.js            # Core logic & localStorage persistence
└── README.md
```

---

## 💾 Data & Persistence

All character data is stored in your browser's `localStorage` under the key `rpg-manager`. Nothing is sent to any server.

To **back up** a character, export the data as JSON from the app. To **restore**, import the file on any device.

> ⚠️ Clearing browser data or site storage will erase saved characters. Use the export feature to keep permanent copies.

---

## 🧩 Character Sheet

Each character sheet supports:

| Section | Fields |
|---|---|
| **Attributes** | STR, DEX, CON, INT, WIS, CHA (or system equivalent) |
| **Skills** | Proficiency toggles, bonus calculation |
| **Spells** | Spell slots, spell list, prepared/known tracking |
| **Equipment** | Item list, weight, quantity, description |

---

## 🛠️ Built With

- **HTML / CSS / Vanilla JS** — zero dependencies, zero build tools
- **localStorage API** — client-side persistence
- **No frameworks, no backend** — intentionally lightweight

---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'add my feature'`)
4. Push and open a PR

---

## 📄 License

[MIT](LICENSE)
