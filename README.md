# 🎓 CGPA Calculator

A **modern, real‑world, industry‑standard CGPA Calculator** built with **React, Tailwind CSS v4, and Ant Design**, featuring a clean UI, accurate calculations, and flexible grading support suitable for universities worldwide.

---

## ✨ Features

- 📚 **Course & Semester Management**

  - Add / remove courses dynamically
  - Clear all courses at once
  - Credit‑hour–based weighted calculation

- 🧮 **Accurate GPA / CGPA Calculation**

  - Industry‑standard weighted formula
  - Precision up to 2 decimal places
  - Handles decimal credit hours (e.g. 1.5, 2, 3, 4, 6)

- 🎨 **Modern UI / UX**

  - Tailwind CSS v4 + CSS variables
  - Ant Design components (Buttons, Inputs)
  - Geist & Geist Mono typography
  - Light / Dark mode via CSS tokens

- 🌍 **Real‑World Ready**

  - Supports multiple university grading patterns
  - Extendable for country‑specific grading systems
  - Production‑grade structure

---

## 🛠️ Tech Stack

| Category      | Technology        |
| ------------- | ----------------- |
| Frontend      | React (Vite)      |
| Styling       | Tailwind CSS v4   |
| UI Components | Ant Design        |
| Fonts         | Geist, Geist Mono |
| Icons         | Lucide Icons      |
| State         | React Hooks       |

---

## 📐 GPA / CGPA Formula

**GPA**:

```
GPA = Σ (Credit Hour × Grade Point) / Σ Credit Hours
```

**CGPA**:

```
CGPA = Σ (All Semester Grade Points) / Σ (All Semester Credits)
```

✔ Weighted
✔ Decimal‑safe
✔ Matches real university systems

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/cgpa-calculator.git
cd cgpa-calculator
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run the Development Server

```bash
npm run dev
```

Open: **[http://localhost:5173](http://localhost:5173)**

---

## 📁 Project Structure

```
src/
 ├─ components/        # UI components
 ├─ utils/             # CGPA calculation logic
 ├─ styles/            # Global styles (Tailwind, tokens)
 ├─ App.jsx
 └─ main.jsx
```

---

## 🎨 Styling & Theme

- Tailwind v4 with CSS variables
- shadcn‑style design tokens
- OKLCH color system
- Fully responsive & accessible

Fonts:

- **Geist** → UI text
- **Geist Mono** → Numbers / code

---

## 🧪 Validation Rules

- Credit hour: any positive decimal number
- Grade point: validated against grading scale
- Prevents invalid / empty input

---

## 🔮 Future Enhancements

- 📄 Export CGPA as PDF
- 🔗 Shareable result link
- 🏫 University preset grading systems
- 🌐 Multi‑language support
- 💾 Local storage / cloud save

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a feature branch
3. Commit changes
4. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Naim Howlader**
Built with ❤️ for students and educators.

---

## ⭐ Support

If you find this project helpful:

- ⭐ Star the repository
- 🐛 Report issues
- 💡 Suggest features

---

Happy calculating! 🎯
