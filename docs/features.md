# Features

This document provides detailed descriptions of the Highway Inventory Frontend's core features, technical implementations, and use cases.

## Authentication & Authorization

### User Authentication

**Technical Implementation**:

- JWT-based authentication with token stored in sessionStorage
- Two-step login process: email/password authentication followed by temporary password verification
- Zod schema validation for login forms with real-time error feedback
- React Hook Form for performant form state management
- Automatic token attachment to all API requests via Axios interceptors
- Token expiration validation before each request to prevent invalid API calls

**Security Features**:

- **Pre-request Token Validation** - Interceptor checks token expiration before sending requests
- **Automatic Logout** - User logged out immediately when token expires or on 401/403 responses
- **Secure Storage** - Tokens stored in sessionStorage (cleared on browser close) with base64 obfuscation
- **HTTPS Enforcement** - Production mode automatically upgrades HTTP to HTTPS
- **Password Visibility Toggle** - User-friendly password input with show/hide functionality

**User Flow**:

1. User enters email and password on login page
2. Backend validates credentials and returns JWT token
3. If temporary password detected, user redirected to verification page
4. User sets new password, receives fresh token
5. Token and user data stored in Zustand store with sessionStorage persistence
6. All subsequent requests include token in Authorization header
7. On token expiration or logout, user redirected to login page

**Use Cases**:

- Government personnel accessing administrative panel
- Role-based access control for different permission levels
- Secure session management for sensitive infrastructure data

---

### Role-Based Access Control (RBAC)

**Roles**:

- **Admin** - Full access to all features including user management, master data, and reports
- **Regular** - Limited access to asset viewing and basic operations

**Implementation**:

- Route-level protection using `RoleProtectedRoute` component
- UI-level conditional rendering based on user role
- Helper functions (`hasAccess`, `canModify`) for granular permission checks
- Admin-only routes return 403 AccessDenied page for regular users

**Protected Routes**:

- `/element-types` - Element type management (admin only)
- `/installers` - Installer company management (admin only)
- `/contracts` - Contract management (admin only)
- `/users` - User administration (admin only)
- `/reports` - Report generation (admin only)

**Technical Details**:

- Role extracted from decoded JWT token
- Role validation happens both client-side (UI/routing) and server-side (API)
- Navigation menu dynamically filtered based on user role
- Action buttons (edit, delete) hidden for users without modify permissions

**Use Cases**:

- Restricting sensitive operations to authorized personnel
- Preventing accidental data modification by regular users
- Auditing user actions by role

---

### Session Management

**Inactivity Timeout**:

- **Warning Timeout** - 1 hour of inactivity triggers warning modal
- **Warning Duration** - 2-minute countdown with option to extend session
- **Maximum Session** - 2 hours total before forced logout

**Technical Implementation**:

- Custom `useSessionTimeout` hook monitors user activity
- Activity detection via mouse movements, keyboard input, touch events, and scrolling
- Debounced activity handler prevents excessive state updates
- Modal displays countdown timer with "Extend Session" button
- Automatic logout when countdown reaches zero
- Timer reset on any user interaction
- Test mode available via localStorage flag for development

**User Experience**:

- Visual warning modal appears before automatic logout
- Clear countdown display showing remaining time
- Single click extends session and dismisses modal
- Automatic logout redirects to login page with session expired message

**Use Cases**:

- Security compliance for government systems
- Preventing unauthorized access to unattended workstations
- Reducing server load by cleaning up idle sessions

---

## Asset Management

### Asset Inventory

**Core Functionality**:

- Comprehensive CRUD operations for highway infrastructure elements (signs, barriers, posts, etc.)
- Server-side pagination with configurable page size
- Advanced filtering: text search, date ranges, element types, contracts, installers, macro locations
- Photo management with upload and display capabilities
- Bulk delete operations for multiple assets
- Individual asset detail viewing and editing via drawer interface

**Technical Implementation**:

- **MUI X DataGrid** - Professional data table with sorting, pagination, and column management
- **TanStack Query** - Server state management with automatic cache invalidation
- **AbortController** - Cancel in-flight requests when filters change to prevent race conditions
- **Optimistic Updates** - Immediate UI feedback on mutations with automatic rollback on errors
- **Custom Hooks** - `useHorizontalScroll` for DataGrid scroll button management
- **Drawer Component** - AssetDrawer for detail view and editing without leaving table view

**Data Table Features**:

- Server-side pagination (prevents loading all records at once)
- Sortable columns (sort state sent to backend)
- Dynamic column visibility
- Row selection for bulk operations
- Loading skeletons during data fetch
- Empty state messaging
- Horizontal scroll buttons for wide tables

**Filtering Capabilities**:

- **Text Search** - Search by asset name, description, or ID
- **Date Range** - Filter by creation or modification date
- **Element Type** - Filter by infrastructure element category
- **Contract** - Filter by associated project/contract
- **Installer** - Filter by installation company
- **Macro Location** - Filter by geographic region
- **Combined Filters** - All filters work together (AND logic)

**Use Cases**:

- Cataloging highway infrastructure elements
- Tracking asset installation dates and responsible parties
- Generating filtered reports for specific regions or contracts
- Bulk operations for data cleanup or updates
- Photo documentation for field verification

---

### Report Generation

**Report Types**:

- **Assets Report** - Excel export of filtered asset data
- **Installers Report** - Excel export of installer company data
- **KMZ Export** - Geographic data export for mapping applications

**Technical Implementation**:

- **Asynchronous Processing** - Backend creates task, frontend polls for completion
- **Task-Based Polling** - Frontend checks task status at intervals until completion
- **Blob Download** - Completed report downloaded as binary blob
- **Automatic Filename** - Generated with timestamp for organization
- **Error Handling** - User-friendly messages for failed report generation

**User Flow**:

1. User selects report type and applies filters
2. Frontend sends report request to backend
3. Backend returns task ID immediately
4. Frontend polls task status endpoint every few seconds
5. When task completes, frontend downloads report file
6. Browser triggers automatic file download
7. User receives Excel or KMZ file

**Technical Details**:

```typescript
// Report service pattern
1. POST /api/reports/assets/ → { task_id: "abc123" }
2. Poll GET /api/reports/task/abc123/ → { status: "pending" }
3. Poll GET /api/reports/task/abc123/ → { status: "completed", file_url: "..." }
4. Download file via axios with responseType: 'blob'
5. Create blob URL and trigger browser download
```

**Use Cases**:

- Generating filtered asset reports for management
- Exporting data for external analysis
- Creating geographic visualizations in GIS software
- Sharing data with stakeholders

---

## Master Data Management

### Element Types

**Functionality**:

- Create, read, update, delete highway element type definitions
- Categorizes assets (e.g., "Road Sign", "Safety Barrier", "Reflective Post")
- Client-side pagination and sorting (full dataset loaded)
- Protection against deleting types with associated assets

**Technical Implementation**:

- MUI DataGrid with client-side data source
- Form validation with Zod schemas
- Confirmation dialogs before deletion
- Foreign key validation on backend prevents orphaned assets

**Use Cases**:

- Standardizing asset categorization
- Adding new infrastructure element types
- Maintaining consistent taxonomy across system

---

### Contracts

**Functionality**:

- Manage project contracts and work orders
- Associate assets with specific contracts
- Track contract details and status

**Technical Implementation**:

- Client-side DataGrid with full dataset
- CRUD operations with form validation
- Used as foreign key in asset records

**Use Cases**:

- Organizing assets by project or contract
- Tracking infrastructure work by contractor
- Generating contract-specific reports

---

### Installers

**Functionality**:

- Manage installation company records
- Chilean RUT (tax ID) validation
- Active/inactive status management
- Track which companies installed which assets

**Technical Implementation**:

- Client-side DataGrid with search and filter
- RUT format validation with Zod
- Status toggle for deactivating companies without deletion
- Foreign key relationship with assets

**Use Cases**:

- Maintaining installer company database
- Tracking installation responsibility
- Filtering assets by installer for quality audits

---

## User Management

### User Administration

**Functionality** (Admin Only):

- Create new user accounts
- Assign user roles (admin or regular)
- Activate/deactivate user accounts (soft delete)
- Reset user passwords (generates temporary password)
- View user list with role and status

**Technical Implementation**:

- Role-based access control (only admins can access)
- TanStack Query mutations for user operations
- Optimistic UI updates with automatic rollback
- Password generation handled by backend
- Soft delete (deactivation) instead of hard delete

**User Fields**:

- Email (unique identifier)
- Full name
- Role (admin/regular)
- Active status (boolean)
- Created/modified timestamps

**Security Considerations**:

- Temporary passwords generated by backend
- Password sent via email (handled by backend)
- Users forced to change temporary password on first login
- Deactivation instead of deletion preserves audit trail

**Use Cases**:

- Onboarding new personnel
- Managing access permissions
- Deactivating departed employees
- Resetting forgotten passwords
- Auditing user accounts and roles

---

## Form Handling & Validation

### React Hook Form Integration

**Technical Approach**:

- Controlled components with minimal re-renders
- Zod schema validation for type-safe validation rules
- Real-time validation on change and blur events
- Automatic error message extraction and display
- Form state management (dirty, touched, errors)

**Validation Patterns**:

```typescript
// Zod schema defines validation rules
const assetSchema = z.object({
  name: z.string().min(1, "Name is required"),
  element_type: z.number().positive("Element type is required"),
  installation_date: z.string().optional(),
});

// React Hook Form uses schema for validation
const form = useForm({
  resolver: zodResolver(assetSchema),
  mode: "onChange", // Real-time validation
});
```

**User Experience**:

- Inline error messages below fields
- Field-level validation on blur
- Form-level validation on submit
- Disabled submit button while invalid
- Loading state during submission

**Use Cases**:

- Ensuring data quality before submission
- Providing immediate feedback to users
- Preventing invalid data from reaching backend
- Type-safe form data handling

---

## UI Components & Patterns

### Custom Component Library

**Standardized Components**:

- **Button** - Primary/secondary variants, loading states, full-width option
- **Input** - Label support, error display, icon slots, password toggle
- **Alert** - Success/error/warning/info variants with color coding

**Material-UI Integration**:

- DataGrid for tabular data with advanced features
- Drawers for side panel detail views
- Modals for confirmations and warnings
- Dropdowns for master data selection
- Date pickers for date range filtering

**Consistent Styling**:

- CSS modules for component-specific styles
- Emotion CSS-in-JS for Material-UI theming
- Responsive breakpoints for mobile adaptation
- Consistent color palette and typography

**Use Cases**:

- Building consistent user interfaces
- Reducing development time with reusable components
- Maintaining design system compliance
- Ensuring accessibility standards

---

## Error Handling & User Feedback

### Toast Notifications

**Implementation**:

- React Hot Toast library for non-blocking notifications
- Success messages for completed operations
- Error messages with actionable information
- Auto-dismiss after timeout
- Manual dismiss option

**Notification Types**:

- Success (green) - Operation completed successfully
- Error (red) - Operation failed with reason
- Loading (blue) - Long-running operation in progress

**Use Cases**:

- Confirming successful saves
- Displaying validation errors
- Notifying users of background tasks
- Providing feedback without blocking interaction

---

### Error Boundary Strategy

**Layer-Specific Handling**:

1. **Service Layer** - Catch and transform errors into user-friendly messages
2. **Component Layer** - Display errors via toast notifications
3. **Interceptor Layer** - Handle authentication errors globally (automatic logout)
4. **Query Layer** - TanStack Query error handling with automatic retries

**Error Message Extraction**:

```typescript
// Prioritize error message sources
1. error.response?.data?.detail
2. error.response?.data?.message
3. error.message
4. "An unexpected error occurred"
```

**Use Cases**:

- Providing clear feedback on failures
- Preventing application crashes
- Logging errors for debugging
- Graceful degradation on API failures

---

## Performance Optimizations

### Data Loading Strategies

**Techniques**:

- **Server-Side Pagination** - Load only visible page of data for large datasets
- **Request Cancellation** - AbortController prevents stale data and memory leaks
- **Query Caching** - TanStack Query caches responses for 10 minutes
- **Optimistic Updates** - Immediate UI feedback without waiting for server response
- **Debounced Filters** - Prevent excessive API calls during rapid filter changes

**Caching Configuration**:

- Stale time: 60 seconds (data considered fresh)
- Garbage collection: 10 minutes (cache retention)
- Persistence: localStorage with 30-minute max age
- Automatic refetch on window focus: disabled

**Use Cases**:

- Handling large datasets without performance degradation
- Reducing server load and bandwidth usage
- Providing responsive user experience
- Minimizing unnecessary API calls

---

## Accessibility Features

**Keyboard Navigation**:

- Tab order follows logical flow
- Enter key submits forms
- Escape key closes modals and drawers
- Arrow keys navigate DataGrid

**Screen Reader Support**:

- ARIA labels on interactive elements
- Semantic HTML structure
- Form field descriptions
- Error announcements

**Visual Accessibility**:

- High contrast text and backgrounds
- Focus indicators on interactive elements
- Loading states with visual feedback
- Error messages with color and text

**Use Cases**:

- Ensuring government accessibility compliance
- Supporting users with disabilities
- Improving keyboard-only navigation
- Meeting WCAG 2.1 guidelines
