# Assets Module - Estructura de Carpetas# Assets Module

## 📁 Estructura OrganizadaMódulo de gestión de activos del inventario vial.

````## 📁 Estructura

assets/

├── components/           # Componentes React```

│   ├── AssetDrawer.tsxassets/

│   ├── AssetsToolbar.tsx├── components/          # Componentes React

│   ├── DeleteConfirmDialog.tsx│   ├── AssetDrawer.tsx    # Formulario de creación/edición

│   └── index.ts│   ├── AssetsToolbar.tsx  # Barra de filtros

├── constants/           # Constantes y configuración│   └── index.ts           # Barrel exports

│   └── index.ts├── constants.ts         # Constantes y configuración

├── hooks/              # Custom React Hooks├── hooks.ts            # Hooks personalizados

│   └── index.ts├── mockData.ts         # Datos de prueba

├── mocks/              # Datos simulados para desarrollo├── styles.ts           # Estilos del DataGrid

│   └── index.ts├── types.ts            # Definiciones de tipos TypeScript

├── styles/             # Estilos CSS específicos├── utils.ts            # Utilidades (API, cache, auth)

│   └── index.css├── index.tsx           # Componente principal (página)

├── types/              # TypeScript types e interfaces└── README.md           # Este archivo

│   └── index.ts```

├── utils/              # Utilidades y helpers

│   └── index.ts## 🎯 Archivos principales

└── index.tsx           # Componente principal

### `index.tsx` (~240 líneas)

```Componente principal de la página. Maneja:

- Estado de la tabla (paginación, ordenamiento, filtros)

## 🎯 Convención- Fetch de datos (API o mock)

- Renderizado de DataGrid con toolbar integrado

- Cada carpeta tiene un `index.ts` como punto de entrada- Modal de edición/creación

- Imports desde carpetas, no archivos específicos

### `types.ts`

### ✅ CorrectoDefiniciones de tipos TypeScript:

```typescript- `Asset` - Modelo de activo

import { Asset } from "./types"- `Filters` - Filtros de búsqueda

import { useMasters } from "./hooks"- `MasterItem` - Items de catálogos

import { apiGet } from "./utils"- `PagedResponse<T>` - Respuesta paginada

````

### `hooks.ts`

### ❌ IncorrectoHooks personalizados reutilizables:

```typescript- `useMasters()` - Carga catálogos (contratos, elementos, macrolocaciones)

import { Asset } from "./types/index.ts"- `useDebounce<T>()` - Debounce para inputs de búsqueda

```- `useDragScroll()` - Drag-to-scroll para la tabla

### `utils.ts`

Funciones utilitarias:

- `authHeader()` - Headers de autenticación
- `apiGet<T>()` - Wrapper para peticiones GET
- `getCached<T>()` / `setCached<T>()` - Cache en localStorage

### `constants.ts`

Configuración y valores por defecto:

- `USE_MOCK_DATA` - Toggle para datos mock
- `defaultFilters` - Valores iniciales de filtros
- `CACHE_KEYS` - Keys para localStorage

### `styles.ts`

Estilos del DataGrid:

- Tema y colores
- Scrollbars personalizadas
- Drag-to-scroll cursor
- Responsive design

### `components/`

Componentes React separados:

- **AssetDrawer** (~200 líneas) - Formulario lateral para ver/editar activos
- **AssetsToolbar** (~140 líneas) - Barra de filtros integrada en DataGrid

### `mockData.ts`

Datos de prueba para desarrollo:

- 10 activos de ejemplo
- 4 contratos
- 5 tipos de elementos
- 4 macrolocaciones
- Función `getMockAssets()` para paginación simulada

## 🚀 Uso

```tsx
import AssetsPage from "@/features/assets";

// En routes.tsx
<Route path="/assets" element={<AssetsPage />} />;
```

## 🔧 Configuración

Para cambiar entre mock data y API real:

```ts
// constants.ts
export const USE_MOCK_DATA = false; // Usar API real
```

## 📝 Características

✅ Server-side pagination  
✅ Server-side sorting  
✅ Filtros avanzados  
✅ Drag-to-scroll en tabla  
✅ Mock data para desarrollo  
✅ Cache de catálogos (5 min)  
✅ Fallback automático a mock si falla API  
✅ TypeScript strict mode  
✅ Responsive design

## 🎨 Mejoras futuras

- [ ] Implementar POST/PATCH para crear/editar activos
- [ ] Validación con Zod en el formulario
- [ ] Subida de imágenes (código de barras)
- [ ] Mapa interactivo para georreferenciación
- [ ] Export a Excel
- [ ] Filtros avanzados con date picker
- [ ] Búsqueda con highlighting
- [ ] Bulk operations (edición múltiple)
