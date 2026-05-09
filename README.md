# 🛒 Full Stack E-Commerce Web Application

A complete Full Stack E-Commerce Web Application built using:

- React.js
- Node.js
- Express.js
- MongoDB
- JWT Authentication

This project includes:

✅ User Authentication  
✅ Product Catalog  
✅ Add To Cart  
✅ Checkout System  
✅ Order Tracking  
✅ Admin/User Roles  
✅ REST APIs  
✅ MongoDB Integration  

---

# 📁 Project Structure

```bash
Ecommerce-App/
│
├── backend/
│
├── frontend/
│
└── README.md
```

---

# 🚀 Features

## 👤 User Features

- User Registration
- User Login
- View Products
- Add Products to Cart
- Checkout Orders
- Order Tracking

---

## 🛠 Admin Features

- Add Products
- Edit Products
- Delete Products
- Manage Orders

---

# 🧰 Tech Stack

## Frontend

- React.js
- Axios
- React Router DOM
- CSS

## Backend

- Node.js
- Express.js
- JWT Authentication
- bcryptjs

## Database

- MongoDB Atlas

---

# ⚙️ Installation

# 1️⃣ Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

---

# 2️⃣ Backend Setup

Go to backend folder:

```bash
cd backend
```

Install packages:

```bash
npm install
```

Run backend server:

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# 3️⃣ Frontend Setup

Open new terminal:

```bash
cd frontend
```

Install packages:

```bash
npm install
```

Run frontend:

```bash
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# 🔐 Environment Variables

Create `.env` inside backend folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=mysecretkey
```

---

# 🌐 API Routes

## User Routes

| Method | Route | Description |
|--------|------|-------------|
| POST | /api/users/register | Register User |
| POST | /api/users/login | Login User |

---

## Product Routes

| Method | Route | Description |
|--------|------|-------------|
| GET | /api/products | Get Products |
| POST | /api/products | Add Product |

---

## Order Routes

| Method | Route | Description |
|--------|------|-------------|
| POST | /api/orders | Create Order |

---

# 🗄 MongoDB Setup

1. Create MongoDB Atlas account
2. Create Cluster
3. Create Database User
4. Copy connection string
5. Paste inside `.env`

Example:

```env
mongodb+srv://username:password@cluster.mongodb.net/ecommerce
```

---

# 📦 Sample Product Data

```json
{
  "name": "Laptop",
  "price": 800,
  "image": "https://via.placeholder.com/200",
  "description": "Gaming Laptop",
  "stock": 5
}
```

---

# 🔑 Default Roles

## User

Can:
- Browse Products
- Add to Cart
- Checkout Orders

## Admin

Can:
- Manage Products
- Manage Orders

---

# ☁️ Deployment

## Frontend Deployment

- Vercel
- Netlify

## Backend Deployment

- Render
- Railway

---

# 📚 Future Improvements

- Razorpay Integration
- Stripe Payments
- Product Search
- Wishlist
- Product Reviews
- Image Upload
- Email Notifications
- Responsive UI
- Redux Toolkit

---

# 🧑‍💻 Author

Developed by Your Name

---

# 📜 License

This project is licensed under the MIT License.

---

# 🎉 Final Output

✅ Authentication System  
✅ Product Management  
✅ Cart System  
✅ Checkout System  
✅ Order Management  
✅ MongoDB Database  
✅ REST API Backend  
✅ React Frontend  

🚀 Full Stack E-Commerce Project Completed