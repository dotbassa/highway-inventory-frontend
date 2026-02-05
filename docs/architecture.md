# Architecture Overview

This document describes the architectural patterns, layer responsibilities, and design decisions that structure the Highway Inventory Frontend application.

## Architectural Pattern

The application implements a **feature-based modular architecture** with layered separation of concerns. This approach organizes code by business domain (features) while maintaining clear boundaries between presentation, logic, data, and infrastructure layers.

### Why Feature-Based Architecture

Feature-based architecture was chosen for several key advantages:

- **Scalability** - New features can be added as self-contained modules without affecting existing code
- **Maintainability** - Feature boundaries make it easy to locate and modify related code
- **Team Collaboration** - Multiple developers can work on different features with minimal conflicts
- **Code Reusability** - Shared components and utilities are abstracted into dedicated directories
- **Domain Alignment** - Code structure mirrors business requirements (assets, users, contracts, etc.)

## Layer Breakdown

### 1. Presentation Layer

**Purpose**: User interface components and visual presentation logic.

**Structure**:

```
src/features/          # Feature-specific UI modules
src/components/        # Shared reusable components
  ├── ui/              # Generic UI primitives (Button, Input, Alert)
  ├── layouts/         # Page layouts (AuthenticatedLayout)
  ├── selectors/       # Dropdown selectors for master data
  └── auth/            # Authentication guards (ProtectedRoute, RoleProtectedRoute)
```

**Responsibilities**:

- Render UI components with Material-UI and custom components
- Handle user interactions and form inputs
- Display loading states, errors, and success messages
- Implement responsive layouts and navigation
- Manage local component state (form values, modal visibility)

**Key Patterns**:

- **Component Composition** - Complex UIs built from smaller reusable components
- **Controlled Components** - Form inputs managed by React Hook Form
- **Conditional Rendering** - UI adapts based on user role and application state
- **Layout Templates** - Consistent page structure through AuthenticatedLayout wrapper

---

### 2. Business Logic Layer

**Purpose**: Application logic, data transformation, and custom behavior.

**Structure**:

```
src/services/          # API communication services
src/hooks/             # Custom React hooks
src/features/*/hooks/  # Feature-specific hooks
```

**Responsibilities**:

- Define API service methods (list, create, update, delete)
- Implement custom hooks for reusable logic (session timeout, horizontal scroll)
- Transform API responses into UI-friendly formats
- Handle error extraction and normalization
- Cancel in-flight requests using AbortController

**Key Patterns**:

- **Service Layer Pattern** - Each entity (assets, users, contracts) has a dedicated service module
- **Custom Hooks** - Encapsulate complex logic (useSessionTimeout, useHorizontalScroll)
- **Error Normalization** - Consistent error handling across all API calls
- **Request Cancellation** - AbortController prevents race conditions and memory leaks

**Example Service Structure**:

```typescript
export const assetService = {
  list: async (filters, signal) => {
    /* fetch with filters */
  },
  getById: async (id, signal) => {
    /* fetch single asset */
  },
  create: async (data) => {
    /* create new asset */
  },
  update: async (id, data) => {
    /* update existing asset */
  },
  delete: async (id) => {
    /* delete asset */
  },
  bulkDelete: async (ids) => {
    /* delete multiple assets */
  },
  generateReport: async (filters) => {
    /* initiate report generation */
  },
};
```

---

### 3. Data Layer

**Purpose**: State management for both client and server data.

**Structure**:

```
src/stores/            # Zustand global stores
src/lib/query.tsx      # TanStack Query configuration
```

**Responsibilities**:

- Manage global authentication state (user, token, isAuthenticated)
- Cache server data with automatic invalidation
- Persist authentication state across browser sessions
- Synchronize server state with UI
- Handle optimistic updates and rollback

**Key Patterns**:

- **Hybrid State Management** - Zustand for global client state, TanStack Query for server state
- **Persistence** - Zustand uses sessionStorage, TanStack Query uses localStorage
- **Cache Invalidation** - Mutations automatically invalidate related queries
- **Optimistic Updates** - UI updates immediately, rolls back on error

**State Architecture**:

```typescript
// Global State (Zustand)
authStore: {
  user: User | null,
  accessToken: string | null,
  isAuthenticated: boolean,
  actions: { login, logout, setUser, updateToken }
}

// Server State (TanStack Query)
queryClient: {
  staleTime: 60000,           // 1 minute freshness
  gcTime: 600000,             // 10 minute cache retention
  retry: 1,                   // Single retry on failure
  persistence: localStorage   // 30 minute max age
}
```

---

### 4. Infrastructure Layer

**Purpose**: Core application configuration, utilities, and cross-cutting concerns.

**Structure**:

```
src/lib/api.ts         # Axios client with interceptors
src/config/            # Configuration files
src/utils/             # Utility functions
src/types/             # TypeScript type definitions
```

**Responsibilities**:

- Configure HTTP client with base URL, timeout, credentials
- Attach JWT tokens to requests via interceptors
- Validate token expiration before each request
- Handle authentication errors globally (401/403)
- Provide security utilities (JWT parsing, secure storage)
- Define API endpoint constants

**Key Patterns**:

- **Request Interceptors** - Automatic token attachment and expiration validation
- **Response Interceptors** - Global error handling and automatic logout
- **Centralized Configuration** - API endpoints defined in single config file
- **Security Utilities** - JWT decoding, token validation, secure storage

**API Client Flow**:

```typescript
// Request Flow
User Action → Component → Service Method → Axios Request
                                             ↓
                              Request Interceptor (attach token, validate expiration)
                                             ↓
                              HTTP Request → Backend API
                                             ↓
                              Response Interceptor (handle 401/403)
                                             ↓
                              Return Data or Throw Error
```

---

## Design Patterns

### 1. Service Layer Pattern

All API communication is abstracted into service modules. Components never call Axios directly.

**Benefits**:

- Centralized API logic
- Easy to test and mock
- Consistent error handling
- Reusable across components

### 2. Custom Hooks Pattern

Complex logic is extracted into custom React hooks for reusability.

**Examples**:

- `useSessionTimeout` - Inactivity detection and automatic logout
- `useHorizontalScroll` - DataGrid scroll button management

**Benefits**:

- Logic separation from UI
- Reusable across components
- Easier to test
- Follows React composition model

### 3. Protected Route Pattern

Authentication and authorization are enforced at the routing level.

**Implementation**:

- `ProtectedRoute` - Validates JWT token and authentication status
- `RoleProtectedRoute` - Validates user role for admin-only routes

**Benefits**:

- Security enforced before component render
- Automatic redirect to login
- No protected content leakage

### 4. Repository Pattern (Service Layer)

Each entity has a dedicated service acting as a repository.

**Characteristics**:

- Consistent CRUD methods across all services
- Encapsulates data access logic
- Hides Axios implementation details

### 5. Interceptor Pattern

Axios interceptors handle cross-cutting concerns globally.

**Request Interceptor**:

- Token attachment
- Expiration validation
- FormData Content-Type handling

**Response Interceptor**:

- Authentication error handling
- Automatic logout on 401/403
- Error normalization

### 6. Observer Pattern (TanStack Query)

Components subscribe to queries and automatically re-render on data changes.

**Benefits**:

- Automatic cache synchronization
- No manual state updates needed
- Built-in loading and error states

---

## Data Flow Example: Asset Creation

This example demonstrates how data flows through all architectural layers when creating a new highway asset.

### Step 1: User Interaction (Presentation Layer)

User fills out the asset form in `AssetDrawer` component and clicks "Save".

```typescript
// Component renders form with React Hook Form + Zod validation
const form = useForm<AssetFormData>({
  resolver: zodResolver(assetSchema),
});

// On submit
const handleSubmit = (data) => {
  createAssetMutation.mutate(data);
};
```

### Step 2: Mutation Trigger (Data Layer)

TanStack Query mutation is invoked.

```typescript
const createAssetMutation = useMutation({
  mutationFn: assetService.create,
  onSuccess: () => {
    queryClient.invalidateQueries(["assets"]); // Refresh asset list
    toast.success("Asset created successfully");
    onClose(); // Close drawer
  },
  onError: (error) => {
    toast.error(error.message);
  },
});
```

### Step 3: Service Call (Business Logic Layer)

Service method formats data and calls API client.

```typescript
// src/services/asset.service.ts
export const assetService = {
  create: async (data: CreateAssetDTO) => {
    const response = await api.post(API_ENDPOINTS.assets.create, data);
    return response.data;
  },
};
```

### Step 4: HTTP Request (Infrastructure Layer)

Axios client sends request with interceptors.

```typescript
// Request Interceptor
const token = authStore.getState().accessToken
if (token) {
  // Validate expiration
  if (isTokenExpired(token)) {
    authStore.getState().logout()
    throw new Error('Session expired')
  }
  // Attach to request
  config.headers.Authorization = `Bearer ${token}`
}

// Send request to backend
POST /api/assets/
Headers: { Authorization: Bearer <token> }
Body: { asset data }
```

### Step 5: Backend Processing

Backend API validates token, checks permissions, saves to database, returns created asset.

### Step 6: Response Handling (Infrastructure Layer)

Response interceptor processes the response.

```typescript
// Response Interceptor
if (error.response?.status === 401 || error.response?.status === 403) {
  authStore.getState().logout();
  navigate("/login");
}
return Promise.reject(error);
```

### Step 7: Cache Update (Data Layer)

On success, TanStack Query invalidates the assets cache, triggering automatic refetch.

```typescript
queryClient.invalidateQueries(["assets"]);
// All components using useQuery(['assets']) automatically refetch
```

### Step 8: UI Update (Presentation Layer)

- Toast notification displays success message
- Drawer closes automatically
- Assets table refreshes with new data
- Loading states resolve

**Complete Flow**:

```
User Input → Form Validation → Mutation Trigger → Service Call →
Request Interceptor → HTTP Request → Backend → Response Interceptor →
Mutation Success → Cache Invalidation → Auto Refetch → UI Update
```

---

## Folder Responsibilities

### `src/features/`

Feature modules with dedicated components, types, constants, and hooks. Each feature is self-contained.

**Examples**: `assets/`, `users/`, `contracts/`, `elementTypes/`, `installers/`

### `src/components/`

Shared components used across multiple features.

**Subdirectories**:

- `ui/` - Generic UI primitives (Button, Input, Alert)
- `layouts/` - Page layouts (AuthenticatedLayout)
- `selectors/` - Reusable dropdown selectors
- `auth/` - Authentication route guards

### `src/services/`

API service modules for each entity. One service per entity type.

**Pattern**: `<entity>.service.ts`

### `src/stores/`

Zustand stores for global client state.

**Current**: `authStore.ts` (authentication state)

### `src/hooks/`

Global custom hooks used across features.

**Current**: `useSessionTimeout.ts`

### `src/lib/`

Core libraries and configurations.

**Files**:

- `api.ts` - Axios client with interceptors
- `query.tsx` - TanStack Query setup and provider

### `src/config/`

Application configuration files.

**Files**:

- `api.config.ts` - API endpoints and base URL
- `sessionTimeout.config.ts` - Session timeout settings

### `src/utils/`

Utility functions and helpers.

**Files**:

- `jwt.ts` - JWT decoding and validation
- `roles.ts` - Role-based access control helpers
- `secureStorage.ts` - Secure sessionStorage wrapper

### `src/types/`

Global TypeScript type definitions.

**Pattern**: `<entity>.ts`

---

## Architecture Benefits

**Separation of Concerns**:
Each layer has clear responsibilities, making the codebase easier to understand and modify.

**Testability**:
Layers can be tested independently. Services can be mocked, hooks can be tested with React Testing Library.

**Scalability**:
New features are added as isolated modules. Shared functionality is abstracted into reusable utilities.

**Maintainability**:
Clear structure makes it easy to locate code. Feature-based organization aligns with business requirements.

**Type Safety**:
TypeScript types defined separately ensure compile-time validation across all layers.

**Performance**:
TanStack Query caching, request cancellation, and optimistic updates provide a responsive user experience.

**Security**:
Centralized authentication logic in interceptors ensures consistent token validation and error handling.
