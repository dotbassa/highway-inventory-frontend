# Highway Inventory Frontend

A production-ready React admin panel for managing highway infrastructure inventory and vial catalog data. Developed as freelance work for an organization modernizing their vial catalog system in collaboration with MOP (Ministerio de Obras Públicas de Chile). This system is currently deployed and actively used in production.

## Project Overview

This frontend application serves as the administrative interface for a comprehensive highway inventory management system that catalogs and tracks infrastructure elements along Chilean highways. The system enables authorized personnel to manage assets, generate reports, maintain master data, and oversee user access through a role-based permission system. It integrates with a RESTful backend API and complements a mobile application used for field data collection, forming a complete ecosystem for highway infrastructure management.

## Architecture

The application follows a **feature-based modular architecture** with clear separation of concerns across four distinct layers:

- **Presentation Layer** - Feature-specific and shared UI components with Material-UI integration
- **Business Logic Layer** - API services and custom React hooks for reusable functionality
- **Data Layer** - Zustand stores for global state, TanStack Query for server state management
- **Infrastructure Layer** - API configuration, authentication interceptors, security utilities

The codebase organizes features as self-contained modules (`assets`, `users`, `contracts`, etc.), each with their own components, types, and constants. Shared functionality is abstracted into reusable services, hooks, and UI components. For detailed architectural patterns and design decisions, see [docs/architecture.md](docs/architecture.md).

## Technology Stack

**Core Framework**

- React `^19.1.1` - Latest version with concurrent features
- TypeScript `~5.9.3` - Type safety with strict mode enabled
- Vite `^7.1.7` - Fast build tool and development server

**State Management**

- Zustand `^5.0.8` - Lightweight global state with session persistence
- TanStack Query `^5.90.5` - Server state management with caching and persistence

**Form Handling**

- React Hook Form `^7.65.0` - Performant form management with minimal re-renders
- Zod `^4.1.12` - TypeScript-first schema validation

**UI Framework**

- Material-UI `^7.3.5` - Comprehensive component library
- MUI X Data Grid `^8.17.0` - Advanced data table with server-side pagination
- Lucide React `^0.548.0` - Modern icon library
- Emotion `^11.14.0` - CSS-in-JS styling solution

**API & Authentication**

- Axios `^1.12.2` - HTTP client with interceptors
- jwt-decode `^4.0.0` - JWT token parsing for authentication

**Routing & Utilities**

- React Router DOM `^7.9.4` - Client-side routing with protected routes
- dayjs `^1.11.19` - Lightweight date manipulation
- React Hot Toast `^2.6.0` - Toast notifications

For detailed technology justifications and trade-offs, see [docs/technologies.md](docs/technologies.md).

## Key Features

- **Role-Based Access Control** - Admin and regular user roles with route-level and UI-level permissions
- **Asset Management** - Comprehensive CRUD for highway infrastructure elements with server-side pagination, advanced filtering, and photo management
- **Report Generation** - Asynchronous Excel and KMZ report generation with task-based polling and automatic downloads
- **Master Data Management** - Administration of element types, contracts, installers, and macro locations
- **User Administration** - User management with role assignment, password reset, and account activation
- **Session Security** - JWT authentication with automatic token expiration validation and inactivity timeout warnings
- **Responsive Data Tables** - Material-UI DataGrid with optimized pagination, sorting, and filtering capabilities
- **Form Validation** - Real-time validation with Zod schemas and user-friendly error messages

For detailed feature descriptions and technical implementation, see [docs/features.md](docs/features.md).

## UI/UX Highlights

The application prioritizes professional usability and accessibility for government personnel:

- **Responsive Design** - Mobile-friendly sidebar navigation with drawer menu for smaller screens
- **Consistent Component Library** - Custom-styled Material-UI components with standardized variants (primary, secondary)
- **Optimistic UI Updates** - Immediate feedback on mutations with automatic rollback on errors
- **Loading States** - Skeleton loaders, spinners, and disabled states during asynchronous operations
- **Error Handling** - User-friendly toast notifications with actionable error messages
- **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation support
- **Session Management** - Visual countdown modal with session extension option before automatic logout
- **Data Visualization** - Clear tabular displays with horizontal scroll support for wide datasets

## Related Projects

This frontend is part of a three-tier system:

- **Backend API** - [https://github.com/dotbassa/highway-inventory-backend](https://github.com/dotbassa/highway-inventory-backend)
- **Mobile App** - [https://github.com/dotbassa/highway-inventory-mobile-app](https://github.com/dotbassa/highway-inventory-mobile-app)

## Development Setup

### Prerequisites

- Node.js 20+ and npm
- Access to backend API (configure base URL in environment variables)

### Clone and Install

```bash
# Clone the repository
git clone https://github.com/dotbassa/highway-inventory-frontend.git
cd highway-inventory-frontend

# Install dependencies
npm install
```

### Environment Configuration

Create a `.env` file in the project root:

```bash
VITE_API_URL=http://localhost:8000/api
VITE_PRODUCTION=false
```

- `VITE_API_URL` - Backend API base URL
- `VITE_PRODUCTION` - Set to `true` for production builds (enables HTTPS enforcement)

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Production build output will be in the `dist/` directory.

## Production Status

**This project is currently in production** and actively used for highway infrastructure management. It is **not intended for public use or distribution**.

## License

Copyright © 2026. All rights reserved.

This software is proprietary and confidential. Unauthorized copying, modification, distribution, or use of this code is strictly prohibited without explicit written authorization.

---

**Author**: Daniel Bassano
