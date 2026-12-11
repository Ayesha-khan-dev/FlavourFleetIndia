# 🍽️ FlavourFleetIndia

A full-stack food ordering application built to make online food ordering simple and convenient. The project includes a customer-facing frontend, a backend API, and an admin panel for managing food items and orders.

## 🚀 Features

### Customer Frontend
- Browse available food items.
- Add and remove items from the cart.
- Update cart quantities and view the total amount.
- User registration and login.
- Authentication using tokens.
- Place food orders.
- Complete order verification.
- View order history in My Orders.
- Persistent cart functionality.

### Admin Panel
- Add new food items.
- View and manage food listings.
- View customer orders.
- Manage order information.

### Backend
- REST API endpoints.
- User authentication.
- Food item management.
- Cart management.
- Order creation and management.
- MongoDB database integration.
- Organized routes, controllers, models, and middleware.

## 🛠️ Tech Stack

**Frontend**
- React 18
- Vite
- JavaScript
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- REST APIs
- Authentication

**Admin**
- React
- Vite
- JavaScript

## 📁 Project Structure

```text
FlavourFleetIndia/
│
├── frontEnd/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── package.json
│
├── admin/
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Ayesha-khan-dev/FlavourFleetIndia.git
cd FlavourFleetIndia
```

### 2. Install dependencies

Install dependencies separately inside the frontend, backend, and admin folders.

```bash
cd frontEnd
npm install
```

```bash
cd ../backend
npm install
```

```bash
cd ../admin
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder and add the environment variables required by the backend configuration, including your MongoDB connection details.

Do not upload your `.env` file or database credentials to GitHub.

### 4. Run the applications

Open separate terminals for the frontend, backend, and admin applications.

Inside each folder, use the development/start script defined in that folder's `package.json`.

The backend API is configured to run at:

```text
http://localhost:4000
```

## 🔐 Security

- Environment files are excluded from version control.
- Dependencies and generated build files are excluded.
- Uploaded files are excluded from the repository.

## 👩‍💻 Author

**Ayesha Fatima Saba**

- GitHub: [@Ayesha-khan-dev](https://github.com/Ayesha-khan-dev)
- Repository: [FlavourFleetIndia](https://github.com/Ayesha-khan-dev/FlavourFleetIndia)
