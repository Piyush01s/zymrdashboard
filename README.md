# ZYMR Dashboard

A responsive web dashboard built using React, Vite, and Tailwind CSS. This project visualizes user data from a public MockAPI endpoint and includes interactive charts, a searchable user list, and detailed user profiles.

## 🚀 Live Demo

[View the deployed dashboard](https://68b43f0adc90502e90855a2b--zymardashboard.netlify.app/)  

---

## 📦 Tech Stack

- **React + Vite** – Fast frontend development
- **Tailwind CSS** – Utility-first styling
- **Recharts** – Data visualization (Bar & Pie charts)
- **React Router** – Page navigation
- **MockAPI** – Simulated backend for user data

---

## 📊 Features

### Dashboard
- ✅ Total Users tile
- ✅ Users Created Per Day (Last 30 Days) – Bar chart
- ✅ Avatar Distribution – Pie chart
- ✅ Recently Joined Users – List of 5 newest users

### User List
- ✅ Paginated table (10 users per page)
- ✅ Search by name or email
- ✅ Sort by name or creation date
- ✅ Clickable rows to view user details

### User Details
- ✅ Full profile view on `/user/:id`
- ✅ Avatar, name, email, and signup timestamp

---

## 🧠 Project Structure

```
src/
├── pages/
│   ├── Dashboard.jsx
│   ├── Users.jsx
│   └── UserDetails.jsx
├── components/
│   └── (Reusable UI blocks)
├── App.jsx
├── index.css
└── main.jsx
```

---

## 🛠️ Getting Started

```bash
# Clone the repo
git clone https://github.com/Piyush01s/zymrdashboard.git
cd zymrdashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🌐 Deployment

This project is ready to deploy on:
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)

Set build command: `npm run build`  
Set publish directory: `dist`

---

## 📮 Submission Notes

This project was built as part of the Zymr frontend assessment. It demonstrates:
- Real-world dashboard design
- Agile-based development workflow
- Clean code, responsive layout, and modular structure

---

## 🙋‍♂️ Author

**Piyush Bhidikar**  
Aspiring frontend developer | React & Tailwind enthusiast  
[LinkedIn](https://www.linkedin.com/in/piyushbhidikar) 

---

## 📄 License

This project is open-source and free to use for educational purposes.
```

---

Let me know if you want to customize the tone, add screenshots, or include a changelog. You’re presenting this like a professional—Zymr will notice.
