# Users Module

Módulo de gestión de usuarios del sistema VIALPRO DATA.

## Estructura

```
users/
├── index.tsx                 # Página principal con DataGrid
├── types/
│   └── index.ts             # Interfaces y tipos TypeScript
├── services/
│   └── user.service.ts      # Servicio API para usuarios
└── components/
    ├── index.ts                    # Barrel exports
    ├── usersColumns.tsx            # Definición de columnas DataGrid
    ├── DeleteConfirmDialog.tsx     # Dialog de confirmación
    └── UserDrawer/                 # Componente modular
        ├── UserDrawer.tsx          # Componente principal
        ├── index.ts                # Export
        ├── types.ts                # Tipos del drawer
        ├── constants.ts            # Constantes
        ├── utils.ts                # Funciones auxiliares
        ├── handlers.ts             # Manejadores de eventos
        └── useUserDrawer.ts        # Custom hook
```

## Endpoints API

- **GET** `/api/v1/users/` - Listar todos los usuarios
- **GET** `/api/v1/users/{id}` - Obtener usuario por ID
- **POST** `/api/v1/users/` - Crear nuevo usuario
- **PATCH** `/api/v1/users/{id}` - Actualizar usuario
- **DELETE** `/api/v1/users/{id}` - Desactivar usuario (soft delete)

## Campos del Usuario

```typescript
{
  id: number;
  rut: string;              // Formato: 12345678-9
  nombres: string;
  apellidos: string;
  email: string;
  rol: "admin" | "regular";
  activo: boolean;
  created_at: string;
  updated_at: string;
}
```

## Roles

- **admin**: Administrador del sistema con acceso completo
- **regular**: Usuario regular con permisos limitados

## Validaciones

### Crear Usuario
- RUT: Obligatorio, formato 12345678-9
- Nombres: Obligatorio
- Apellidos: Obligatorio
- Email: Obligatorio, formato válido
- Password: Obligatorio, mínimo 6 caracteres
- Rol: Obligatorio

### Editar Usuario
- Mismas validaciones que crear
- Password: Opcional (solo si se quiere cambiar)
- Estado activo: Se puede modificar

## Características

- ✅ CRUD completo de usuarios
- ✅ Tabla con paginación, búsqueda y ordenamiento
- ✅ Validación de RUT chileno
- ✅ Validación de email
- ✅ Toggle de visibilidad de contraseña
- ✅ Soft delete (desactivar usuario)
- ✅ Chips de estado (activo/inactivo)
- ✅ Chips de rol (admin/regular)
- ✅ Modal de confirmación para eliminar
- ✅ Formulario modular y reutilizable

## Uso

La ruta `/users` está protegida y requiere autenticación. Los usuarios pueden:

1. Ver lista de todos los usuarios
2. Crear nuevos usuarios
3. Editar usuarios existentes
4. Ver detalles de usuarios
5. Desactivar usuarios (no se eliminan físicamente)

## Seguridad

- Las contraseñas no se muestran en modo edición
- Las contraseñas se envían hasheadas al backend
- Solo se permite desactivar usuarios activos
- Los usuarios inactivos no pueden iniciar sesión
