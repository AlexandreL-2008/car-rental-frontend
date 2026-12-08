# Car Rental Management System - React & TypeScript Frontend

A ReactJS and TypeScript frontend application built with Vite for the **Car Rental Management System**. It connects to the Spring Boot REST API backend (3-layer architecture with an in-memory H2 database) to support full CRUD operations across **Cars**, **Customers**, and **Rentals**, relationship navigation, dashboard statistics, and loading/error handling.

---

## Technologies & Libraries Used

* **React** & **TypeScript**
* **Vite** (development server and production build tool)
* **React Router** (`react-router-dom`) for multi-page routing
* **Fetch / Axios** via a centralized service layer (`src/services/http.ts`, `src/services/api.ts`)
* **CSS** (`src/index.css`, `src/App.css`) for consistent layout, navigation, tables, badges, and forms

---

## Backend API Base URL & Environment Variables

* **Local Backend Base URL:** `http://localhost:8080`
* **Deployed Backend Base URL:** `<YOUR_DEPLOYED_BACKEND_URL_OR_LOCALHOST>`
* **Frontend Deployment URL:** `<YOUR_DEPLOYED_FRONTEND_URL_OR_NOT_DEPLOYED>`

Create a `.env` file in the frontend root directory to configure the backend base URL:

```env
VITE_API_BASE_URL=http://localhost:8080
```

> **Note:** Ensure the Spring Boot backend is running before starting the frontend, and do not rely on hardcoded sample data in place of the backend database.

---

## How to Run Locally

### 1. Start the Spring Boot Backend
1. Open the backend project in **IntelliJ IDEA**.
2. Run the main application class (e.g., `CarRentalApplication.java`).
3. Confirm the API is reachable at `http://localhost:8080` (H2 Console available at `http://localhost:8080/h2-console` with JDBC URL `jdbc:h2:mem:testdb`, user `sa`, and blank password).

### 2. Install & Run the React Frontend
1. Open a terminal in the frontend project folder:
   ```bash
   cd <your-frontend-folder>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure `.env` with `VITE_API_BASE_URL`.
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
5. Open the URL shown in the terminal (typically `http://localhost:5173`).

---

## Frontend Project Structure

```text
src/
├── components/
│   └── ui/
│       ├── ErrorBanner.tsx
│       ├── LoadingState.tsx
│       └── StatusBadge.tsx
├── modules/
│   ├── cars/
│   │   ├── pages/
│   │   └── types.ts
│   ├── customers/
│   │   ├── pages/
│   │   └── types.ts
│   └── rentals/
│       ├── pages/
│       └── types.ts
├── routes/
│   └── index.tsx
├── services/
│   ├── api.ts
│   └── http.ts
├── utils/
│   └── date.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

---

## Backend Endpoints Used

| Resource | Method | Endpoint | Purpose |
| :--- | :--- | :--- | :--- |
| **Cars** | `GET` | `/api/cars` | Fetch all cars |
| | `GET` | `/api/cars/{id}` | Fetch car details |
| | `POST` | `/api/cars` | Create a new car |
| | `PUT` | `/api/cars/{id}` | Update an existing car |
| | `DELETE` | `/api/cars/{id}` | Delete a car |
| **Customers** | `GET` | `/api/customers` | Fetch all customers |
| | `GET` | `/api/customers/{id}` | Fetch customer details |
| | `POST` | `/api/customers` | Create a new customer |
| | `PUT` | `/api/customers/{id}` | Update an existing customer |
| | `DELETE` | `/api/customers/{id}` | Delete a customer |
| **Rentals** | `GET` | `/api/rentals` | Fetch all rentals |
| | `GET` | `/api/rentals/{id}` | Fetch rental details |
| | `POST` | `/api/rentals` | Create a new rental |
| | `DELETE` | `/api/rentals/{id}` | Delete/cancel a rental |
| **Relationships** | `GET` | `/api/customers/{id}/rentals` | Fetch customer details with associated rentals |

---

## Screenshots

* **Dashboard:** ![Dashboard](./screenshots/dashboard/dashboard.png)
* **Cars List:** ![Cars List](./screenshots/cars/cars-list.png)
* **Car Form:** ![Car Form](./screenshots/cars/car-form.png)
* **Customers List:** ![Customers List](./screenshots/customers/customers-list.png)
* **Customer Form:** ![Customer Form](./screenshots/customers/customer-form.png)
* **Rentals List:** ![Rentals List](./screenshots/rentals/rentals-list.png)
* **Rental Form:** ![Rental Form](./screenshots/rentals/rental-form.png)