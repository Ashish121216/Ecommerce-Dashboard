# Admin Dashboard - Product & Orders Management System

A full-featured admin dashboard built with React, TypeScript, Redux Toolkit, and Tailwind CSS for managing products and orders with mock data and localStorage persistence.

## 🎯 Features

### Dashboard
- **Summary Cards**: Display total products, active products, total orders, pending orders, and revenue
- **Charts**: 
  - Bar chart showing orders per day (last 7 days)
  - Pie chart showing order status distribution

### Products Management
- **List Products**: Responsive table (desktop) and card view (mobile)
- **Search**: Filter products by name (with debouncing)
- **Filter**: By category and status (active/inactive)
- **Sort**: By price or updated date (ascending/descending)
- **Pagination**: 10 products per page
- **CRUD Operations**:
  - Create new products
  - Edit existing products
  - Toggle status (active/inactive)
  - Soft delete products
- **Validation**:
  - Product name: minimum 3 characters
  - Price: must be greater than 0
  - Stock: must be >= 0
  - Category: required
  - Rating: 1-5 scale

### Orders Management
- **Create Orders**: 
  - Add products from inventory to cart
  - Adjust quantities before placing order
  - Calculate total automatically
- **View Orders**: List with status filter
- **Order Details**: View items in order with product details
- **Update Status**: Change order status from pending → completed/cancelled
- **Filter**: By status (pending, completed, cancelled)

## 🛠️ Tech Stack

- **React** 18.2 - UI library
- **TypeScript** - Type safety
- **Redux Toolkit** - State management with persistence
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Chart visualization
- **Vite** - Fast build tool

## 📦 Project Structure

```
src/
├── components/           # Reusable components
├── hooks/               # Custom hooks (useDebounce, usePagination, etc.)
├── mock/
│   ├── api.ts          # Mock API with simulated delays
│   ├── products.json   # Initial product data
│   └── orders.json     # Initial order data
├── pages/
│   ├── Dashboard.tsx
│   ├── Products/
│   │   ├── ProductsList.tsx
│   │   └── ProductForm.tsx
│   └── Orders/
│       ├── OrdersList.tsx
│       ├── OrderDetails.tsx
│       └── CreateOrder.tsx
├── store/
│   ├── index.ts        # Store configuration with persistence
│   ├── hooks.ts        # useAppDispatch & useAppSelector
│   └── slices/
│       ├── productsSlice.ts
│       ├── ordersSlice.ts
│       └── cartSlice.ts
├── types/
│   └── index.ts        # TypeScript type definitions
└── utils/
    └── dashboardUtils.ts  # Dashboard calculation utilities
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at http://localhost:5173

### Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## 💾 Data Persistence

State is persisted to localStorage automatically:
- **Products**: Saved after any product operation
- **Orders**: Saved after any order operation
- **Cart**: Saved as you add/remove items

On app reload, data is rehydrated from localStorage. **Note**: Loading/error states are not persisted (transient UI state).

## 🔧 Custom Hooks

### useDebounce(value, delay)
Debounces value changes for search functionality

### usePagination(data, pageSize)
Manages pagination state with navigation controls

### useFilters(products, filters)
Filters products by categories and statuses

### useSort(data, sortKey, sortOrder)
Sorts data by specified field and order

### useLocalStorage(key, initialValue)
Manages state with localStorage persistence

## 📊 Mock API

All API calls are simulated on the frontend with 300-800ms random delays to mimic real network requests. Data is kept in memory and survives page reloads via localStorage.

### Available API Functions

**Products:**
- `productsAPI.getAll()` - Fetch all products
- `productsAPI.getById(id)` - Get specific product
- `productsAPI.create(product)` - Create new product
- `productsAPI.update(id, updates)` - Update product
- `productsAPI.delete(id)` - Soft delete product
- `productsAPI.toggleStatus(id)` - Toggle active/inactive

**Orders:**
- `ordersAPI.getAll()` - Fetch all orders
- `ordersAPI.getById(id)` - Get specific order
- `ordersAPI.create(order)` - Create new order
- `ordersAPI.updateStatus(id, status)` - Update order status
- `ordersAPI.getByStatus(status)` - Filter by status

## ✅ Validation Rules

### Products
- Name: 3+ characters
- Price: > 0
- Stock: ≥ 0
- Category: Required
- Rating: 1-5

### Orders
- Customer Name: Required
- At least 1 item in cart
- Quantities must be valid

## 🎨 Responsive Design

- **Desktop**: Full table views with all features
- **Tablet**: Optimized layouts (sm/md breakpoints)
- **Mobile**: Card-based views for products and orders

## 🔐 State Management

Redux Toolkit is used with:
- **Slices** for products, orders, and cart
- **Async Thunks** for API calls
- **Typed Hooks** (useAppDispatch, useAppSelector)
- **Middleware** for automatic localStorage persistence

## 📝 Notes

- Mock data is initialized from JSON files on first load
- API calls have realistic delays (300-800ms)
- No external UI frameworks - pure Tailwind CSS
- All state changes are properly typed with TypeScript
- Derived lists use useMemo for performance optimization
