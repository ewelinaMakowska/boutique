🛒 E-Commerce Storefront (React / Next.js / Node.js)
A modern e-commerce storefront built with React, Next.js, and Node.js.
It allows users to browse products, place orders, and pay securely via Stripe.

⚠️ This project focuses solely on the customer-facing experience — it does not include store management tools or admin features like order processing or inventory control.

✨ Features
✅ Product listing and detail views

🛍️ Cart functionality and order summary

💳 Stripe Checkout integration for secure payments

🌐 Server-side rendering with Next.js for performance and SEO

🔒 Basic backend validation and order handling

🚫 Inventory decrementing is disabled for demo purposes

🚫 There's no real package locker selection as InPost doesn't share any kind of testing version of its plugin for devs - you have to have a company to access an api key

🛠 Tech Stack
Frontend: React, Next.js, Tailwind CSS

Backend: Node.js, Express

Database: MySQL (via Sequelize ORM)

Payments: Stripe

Deployment: Dockerized setup

🐳 Run with Docker
To run the project using Docker:

1. Clone the repository
bash
Kopiuj
Edytuj
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
2. Create .env files in backend and frontend directories
Create a .env file based on .env.example with your environment variables:

env frontend
Kopiuj
Edytuj
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=
NODE_ENV=
SERVER_API_URL=

env backend
BACKEND_URL=
DB_DIALECT=
DB_HOST=
DB_PORT=
FRONTEND_URL=
MYSQL_DATABASE=
MYSQL_PASSWORD=
MYSQL_ROOT_PASSWORD=
MYSQL_USER=
NODE_ENV=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

3. Run the containers
Go to root/app directory and
bash
Kopiuj
Edytuj
docker-compose up --build
This will build and run your Next.js frontend, backend, and connect to the database.

📄 License
This project is licensed under the **CC BY-NC 4.0** license.  
You are free to use it for **educational and non-commercial purposes** with proper attribution.  
[View the license](https://creativecommons.org/licenses/by-nc/4.0/)


