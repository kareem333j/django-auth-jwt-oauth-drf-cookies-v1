# django-auth-jwt-oauth-drf-cookies-v1

A production-ready, reusable authentication boilerplate built with **Django**, **Django REST Framework**, and **Simple JWT**, featuring **JWT + HTTP-only Cookies**, **OAuth2 (Google, Facebook, X, GitHub)**, **email-based flows**, and a minimal **React (Vite)** frontend for demonstration.

This project is designed to save time by eliminating repetitive authentication setup in Django projects while maintaining strong security standards and high extensibility.

---

## 🚀 Why this project exists

Most Django projects require rebuilding authentication from scratch:
- JWT handling
- OAuth2 integrations
- Email verification
- Password reset
- CSRF & brute-force protection

This repository solves that once — cleanly, securely, and in a reusable way.

You can plug it into **any Django project** and customize it easily.

---

## ✨ Key Features

### Authentication & Authorization
- JWT authentication (access & refresh tokens)
- JWT support via **HTTP-only cookies**
- Token blacklist support
- Authentication state checking endpoint

### OAuth2 Providers
- Google
- Facebook
- X (Twitter)
- GitHub
- Automatic user creation for OAuth users
- Secure generated passwords for social accounts

### User Management
- User registration
- Email-based account activation
- Login & logout
- Profile retrieval
- Password change
- Forgot password & reset via email

### Security
- CSRF protection (double layer):
  - Django `CommonMiddleware`
  - Custom `DoubleSubmitCSRFMiddleware`
- Brute-force attack protection using **django-axes**
- Secure cookies support
- Optional Argon2 password hashing
- Token expiration & refresh strategy

### Email System
- Gmail SMTP integration
- Activation email on registration
- Password reset email
- Configurable timeout

### Frontend
- Minimal React frontend (Vite)
- Demonstrates auth flows & OAuth callbacks
- Easily replaceable with any frontend framework

---

## 🧱 Project Structure (Root Overview)

```
.
├── backend/
│   ├── api/                      # Core API endpoints
│   ├── backend/                  # Django project (settings, urls, wsgi, asgi)
│   ├── social_auth/              # OAuth2 logic & providers
│   ├── templates/                # Email & HTML templates
│   ├── users/                    # Authentication & user management
│   │   ├── authentication.py     # Custom JWT cookie authentication
│   │   ├── middleware.py         # Double-submit CSRF middleware
│   │   ├── views.py              # Auth views (register, login, OAuth, etc.)
│   │   └── serializers.py
│   ├── manage.py
│   ├── requirements.txt
│   └── db.sqlite3                # Example database (can be replaced)
│
├── frontend/
│   ├── public/
│   ├── src/                      # React (Vite) source code
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── oauth_client_urls.txt          # OAuth2 authorization URL templates
└── README.md
```

> **Note:**  
> `venv/`, `node_modules/`, `.env` files are intentionally excluded from the repository.

---

## 🔌 API Endpoints Overview

### Authentication Tokens
```
POST   /api/token/                   # Login (access & refresh JWT)
POST   /api/token/refresh/           # Refresh access token
```

### User Management
```
POST   /api/user/register/           # Register new user
GET    /api/user/activate/<uidb64>/<token>/  # Activate account via email
POST   /api/logout/                  # Logout
GET    /api/user/profile/             # User profile
GET    /api/user/check-auth/          # Authentication status
```

### Password Management
```
POST   /api/user/change-password/
POST   /api/user/forgot-password/
POST   /api/user/reset-password/<uidb64>/<token>/
```

### CSRF (Optional – Cookie-based Auth)
```
GET    /api/get-csrf/                 # Get CSRF token
```

---

## 🔐 OAuth2 Authorization Flow

This project supports OAuth2 authentication with the following providers:
- Google
- Facebook
- X (Twitter)
- GitHub

The file `oauth_client_urls.txt` contains **ready-to-use OAuth2 authorization URL templates** that demonstrate:
- Required query parameters
- Redirect URI structure
- Example URLs for local development

These URLs are used by the frontend to initiate OAuth login flows.

---

## ⚙️ Backend Setup (Django)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/django-auth-jwt-oauth-drf-cookies-v1.git
cd django-auth-jwt-oauth-drf-cookies-v1/backend
```

### 2. Create virtual environment & install dependencies
```bash
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Environment configuration

Create a `.env` file or edit `backend/settings.py` directly.

Example `.env`:
```
DEBUG=True
SECRET_KEY=your-secret-key
FRONTEND_URL=http://localhost:5173

EMAIL_HOST_USER=your@gmail.com
EMAIL_HOST_PASSWORD=your-gmail-app-password

GOOGLE_CLIENT_ID=...
FACEBOOK_APP_ID=...
FACEBOOK_APP_SECRET=...
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
X_CLIENT_ID=...
X_CLIENT_SECRET=...

SOCIAL_SECRET_KEY=strong-random-string
```

⚠️ **Never commit secrets or `.env` files to GitHub.**

---

### 4. Database migrations & admin user
```bash
python manage.py migrate
python manage.py createsuperuser
```

### 5. Run backend server
```bash
python manage.py runserver
```

Backend will be available at:
```
http://127.0.0.1:8000
```

---

## 🎨 Frontend Setup (React + Vite)

### 1. Navigate to frontend directory
```bash
cd ../frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

Frontend will be available at:
```
http://localhost:5173
```

---

## 🔧 Customization & Reusability

- Can be used as a standalone authentication service
- Easy to integrate into existing Django projects
- Frontend can be replaced with Next.js, Vue, or mobile apps
- JWT can be used via headers or HTTP-only cookies
- User model and permissions can be extended
- Additional OAuth2 providers can be added easily

This project acts as a **foundation**, not a locked system.

---

## 🛡️ Security Notes (Production)

Before deploying to production:

- Set `DEBUG = False`
- Enable HTTPS
- Set `CSRF_COOKIE_SECURE = True`
- Use environment variables for all secrets
- Consider enabling Argon2 password hashing
- Replace SQLite with PostgreSQL or MySQL
- Review `django-axes` thresholds and lockout settings

---

## 🧭 Roadmap

Planned improvements and future work:

- Full API documentation with request/response examples
- Docker & Docker Compose support
- Rate limiting and throttling
- Additional OAuth2 providers
- Multi-tenant authentication support
- Admin audit logging

---

## 📄 License

MIT License — free to use, modify, and distribute.