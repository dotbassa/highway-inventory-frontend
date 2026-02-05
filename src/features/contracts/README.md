# Módulo de Contratos

Este módulo gestiona la visualización, creación, edición y eliminación de contratos en el sistema.

## Características

- ✅ Listado de contratos con paginación
- ✅ Vista de detalles por ID
- ✅ Creación de nuevos contratos
- ✅ Edición de contratos existentes
- ✅ Eliminación con confirmación
- ✅ Ordenamiento por columnas
- ✅ Interfaz responsive con Material-UI DataGrid

## Estructura de Archivos

```
src/features/contracts/
├── index.tsx                      # Página principal con listado
├── components/
│   ├── ContractDrawer.tsx         # Modal para ver/editar/crear
│   ├── DeleteConfirmDialog.tsx    # Confirmación de eliminación
│   ├── contractsColumns.tsx       # Definición de columnas de la tabla
│   └── index.ts                   # Exports
├── constants/
│   └── index.ts                   # Valores por defecto
└── types/
    └── index.ts                   # Tipos TypeScript
```

## Uso

### Navegación

La página de contratos está disponible en la ruta `/contracts` una vez autenticado.

### Operaciones

1. **Listar contratos**: Se muestra automáticamente al cargar la página
2. **Ver detalles**: Click en cualquier fila de la tabla
3. **Crear nuevo**: Click en el botón flotante (FAB) inferior izquierdo
4. **Editar**: Click en el ícono de edición en la columna de acciones
5. **Eliminar**: Click en el ícono de eliminar (requiere confirmación)

## Servicio API

El módulo consume los siguientes endpoints del backend:

- `GET /api/v1/contract-projects` - Lista contratos con paginación
- `GET /api/v1/contract-projects/:id` - Obtiene un contrato específico
- `POST /api/v1/contract-projects` - Crea un nuevo contrato
- `PUT /api/v1/contract-projects/:id` - Actualiza un contrato
- `DELETE /api/v1/contract-projects/:id` - Elimina un contrato

## Tipos de Datos

```typescript
interface Contract {
  id: number;
  nombre: string;
  created_at?: string;
  updated_at?: string;
}
```

**Nota importante**: El campo `nombre` debe ser único. El sistema validará que no existan contratos duplicados con el mismo nombre.

## Integración

El módulo está integrado con:
- Sistema de autenticación (rutas protegidas)
- Sistema de notificaciones (toast)
- Layout autenticado con navegación

## Próximas Mejoras

- [ ] Búsqueda y filtrado avanzado
- [ ] Exportación a CSV/Excel
- [ ] Importación masiva
- [ ] Historial de cambios
