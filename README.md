# Device-Dashboard-python
A modern DeviceLab Dashboard built with React — track devices, check-out/return, view usage stats, and manage inventory with a clean UI and sidebar navigation.
# DeviceLab Dashboard

A modern, interactive **DeviceLab Dashboard** built using **React + Tailwind CSS**.  
This app allows teams to **track devices**, check out and return hardware, view usage statistics, and filter devices easily using a sidebar navigation system.

### 🚀 Live Features
- 📦 **Inventory tracking** for phones, tablets, laptops, etc.  
- 🔄 **Check-out & return system** with a clean modal.  
- 📊 **Dashboard statistics** showing:  
  - Total devices  
  - In-use count  
  - Available count  
  - Visual usage percentage bar  
- 🔍 **Search bar** to filter by device or user.  
- 📁 **Sidebar navigation** to filter by:  
  - All devices  
  - Available  
  - In Use  
- ✨ **Smooth animations** for card entry, hover, and progress bars.  
- 🧩 Fully modular components (DeviceCard, CheckoutModal, Sidebar, Stats).  
- 🖥 Responsive layout for all screen sizes.  

---

src/
│
├── App.jsx
├── index.css
│
└── components/
├── Sidebar.jsx
├── DeviceLabDashboard.jsx
├── DeviceCard.jsx
├── DashboardStats.jsx
└── CheckoutModal.jsx


Install dependencies
npm install


Start development server

npm run dev



Components Overview
DeviceLabDashboard.jsx

Central dashboard logic

Handles filters, search, animations, state, and modals

DeviceCard.jsx

Displays each device card with status (Available / In Use)

CheckoutModal.jsx

Modal for checking-out or returning a device

DashboardStats.jsx

Shows total devices, available, in-use

Animated usage progress bar

Sidebar.jsx

Collapsible sidebar with filters

Triggers dashboard filter states

📸 UI Highlights

Dark-themed modern dashboard

Glassmorphism-like card style

Smooth animations and transitions

Fully responsive grid layout

📦 Deployment

You can deploy easily on:

Vercel (Recommended)
npm run build
vercel deploy

Netlify

Just drag dist/ into Netlify.

GitHub Pages
npm run build
npm run deploy

🤝 Contributing

Feel free to submit issues or PRs to improve:

UI components

Backend integration

API support

📜 License

This project is open-source under the MIT License.

👨‍💻 Author

Murali Krishna Raju Saripella

🎉 Enjoy your new DeviceLab Dashboard Repository!

This README is polished and professional — perfect for employer review, GitHub portfolio, or sharing with your team.

## 📂 Project Structure

