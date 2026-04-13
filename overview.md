# Food Management System - Technical Overview

Here is a detailed, technical overview of the Food Management System project based on an analysis of the codebase.

## 1. Frontend Architecture
The frontend is built for a responsive and modern user interface, structured around a component-based approach.

* **Tech Stack:** **React 18** and **Next.js 16** are the core frameworks.
* **Routing Strategy:** It uses Next.js's traditional **Pages Router** approach (via the `frontend/pages` directory). Distinct routes are set up for `index.js`, `login.js`, `cart.js`, `orders.js`, `admin.js`, and more.
* **Component Organization:** You are employing a hybrid directory structure. The root `pages/` directory acts as the entry point for Next.js routes, while underlying pure React components are kept mapped out logically inside the `frontend/src/` folder (`src/components`, `src/context`, `src/pages`).
* **Styling:** The frontend utilizes **CSS Modules** (`Home.module.css`, `BuyNow.module.css`, etc.) to scope CSS locally to specific pages, avoiding side effects and styling collisions across the app.

## 2. Backend Architecture
The backend is mapped cleanly adopting a traditional Model-View-Controller (MVC) API paradigm without the "View" layer, as it functions purely as an API.

* **Tech Stack:** **Node.js** running an **Express.js** web server.
* **Key Dependencies:** 
  * `bcryptjs`: For securely hashing passwords before storing them.
  * `jsonwebtoken`: For issuing JWT tokens allowing stateless token-based authentication.
  * `cors`, `dotenv`: standard environment and cross-origin controls.
* **Routing & API Structure:** The API handles requests over port 5000 and is broken up into modules. Standard routes exposed include:
  * `/api/auth` (Registers and logs in users, handles token issuing).
  * `/api/foods` (Retrieves food items for the catalogue/menu).
  * `/api/orders` (Handles the checkout flow and order history tracking).
  * `/api/users` (Retrieves and modifies profile data).
* **Middlewares:** Uses custom error handling via `notFound` and standard `errorHandler` to return clean error JSON objects instead of crashing the server when an exception natively occurs.

## 3. Database Layer
Interestingly, the database exists in two formats: a planned relational database and a live temporary memory store.

* **In-Memory Store (Currently Active):** Instead of connecting to a real database engine, the backend is currently reading and writing data directly to arrays located in `backend/config/db.js`. It holds structured objects for `users[]`, `foods[]`, and `orders[]` and mathematically simulates Auto-Increment primary keys (`sequences`).
* **Relational Schema Design (Planned Migration):** Under the `database/` folder, you have a `schema.sql` which outlines a future **MySQL/Relational Database** design. When implemented, it relies on four main tables:
  1. `users`: Stores core credentials and whether a user has a "user" or "admin" role.
  2. `foods`: Stores the menu items, images, rating, and prices.
  3. `orders`: Tethers a `user_id` to a `status` (e.g. pending) and total cost.
  4. `order_items`: A junction/mapping table creating a Many-to-Many relationship so a single Order ID can be linked to multiple Food IDs and track the quantity of each.

## 4. End-to-End Technical Data Flow
To picture how these layers talk to each other, here is the technical flow of an action like a user ordering food:

1. **Client Interaction:** A user on the Next.js frontend clicks "Add to Cart" and then "Buy Now". The React state updates to reflect the cart items. 
2. **HTTP Request:** The Next.js frontend packages the request data as JSON and triggers an HTTP `POST` request (likely via `fetch` or `axios`) targeted at your backend server's `http://localhost:5000/api/orders`. 
3. **Authentication Verification:** Since placing an order requires a user account, the frontend passes its stored JWT token in the `Authorization: Bearer <token>` header. Your Express server validates the signature of this token to confirm the user's identity. 
4. **Controller Logic:** The route directs traffic to the `orderController.js`. The controller strips the items from the request body, calculates/verifies the total price, and asks the Model layer to persist the data.
5. **Data Persistence:** The Models interface with `config/db.js` to push the new Order object into the `orders` array inside the active memory.
6. **Response:** A `201 Created` or `200 OK` JSON response is dispatched back to the client. Next.js catches this confirmation, routing the user dynamically via the router to an `order-success.js` page.
