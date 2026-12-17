# ☕ CoffeeHaven – Coffee Shop Web Application

## Project Overview

CoffeeHaven is a full-stack coffee shop web application developed using **React.js and Django REST Framework**. It provides a simple and user-friendly platform for customers to explore coffee products, manage shopping cart items, and access customer registration and login functionality.

The project aims to provide an online coffee ordering experience with customer authentication, product management, and order processing.

## Current Project Progress

### Frontend

- React frontend setup completed.
- Home page created.
- Coffee menu page created.
- Shopping cart interface implemented.
- Add to Cart functionality implemented.
- Quantity update and item removal supported.
- Cart page UI completed.
- Login page created.
- Registration page created.
- Frontend form validation implemented.
- Axios configured for backend API communication.
- Basic JWT token handling implemented.

### Backend

- Django project setup completed.
- Django REST Framework installed and configured.
- SQLite database configured.
- Customer app created.
- Customer model created.
- User registration API implemented.
- User login API configured using JWT authentication.
- Customer profile API implemented.
- Database migrations configured.
- Environment variables configured for Django SECRET_KEY.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios

### Backend
- Python
- Django
- Django REST Framework
- SQLite
- Django REST Framework Simple JWT
- django-cors-headers

### Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
CoffeeHaven/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── coffeehaven_backend/
│   ├── customer/
│   ├── manage.py
│   └── requirements.txt
│
└── README.md
```

## Features Under Development

- Complete frontend and backend integration.
- Dynamic coffee product management through APIs.
- Persistent shopping cart functionality.
- Checkout page implementation.
- Order and OrderItem model development.
- Order placement API.
- Customer dashboard.
- Order history and tracking.
- Improved authentication and error handling.

## Planned Features

- Display coffee products dynamically from the database.
- Search and filter coffee products.
- Add products to the shopping cart.
- Update product quantities and remove items.
- Secure customer authentication.
- Place and manage customer orders.
- View previous orders.
- Customer profile management.
- Online payment gateway integration.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MALATHI252/CoffeeHaven.git
cd CoffeeHaven
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv myvirtualvenv
```

Activate the virtual environment on Windows:

```bash
myvirtualvenv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

## Development Status

🚧 **Project Status: Under Development**

The basic frontend pages, shopping cart interface, customer registration, login functionality, and initial backend APIs have been developed.

Dynamic product management, complete cart persistence, checkout, order processing, and full frontend-backend integration are currently in progress.

## Future Enhancements

- Integrate an online payment gateway.
- Implement real-time order status updates.
- Improve responsive design and user experience.
- Add comprehensive API testing.
- Deploy the application.

## Author

**Malathi Sreekumar**

GitHub: [MALATHI252](https://github.com/MALATHI252)

