# AssetDrawer Component

Componente modular para crear, editar y visualizar activos.

## Estructura

```
AssetDrawer/
├── AssetDrawer.tsx           # Componente principal
├── index.ts                  # Export punto de entrada
├── types.ts                  # Interfaces y tipos TypeScript
├── constants.ts              # Constantes (valores válidos, etc.)
├── utils.ts                  # Funciones auxiliares
├── handlers.ts               # Manejadores de eventos
├── useAssetDrawer.ts         # Custom hook principal
└── sections/                 # Secciones del formulario
    ├── BasicInfoSection.tsx          # Información básica
    ├── BIMInstallerSection.tsx       # BIM e Instalador
    ├── ClassificationSection.tsx     # Clasificación y ubicación
    ├── GeoreferenceSection.tsx       # Georreferenciación
    ├── ImagesSection.tsx             # Gestión de imágenes
    └── MetadataSection.tsx           # Metadatos (solo edición)
```

## Uso

```tsx
import { AssetDrawer } from '@/features/assets/components/AssetDrawer';

<AssetDrawer
  open={isOpen}
  onClose={handleClose}
  asset={selectedAsset}
  mode="view" // "view" | "edit" | "create"
  onSave={handleSave}
/>
```

## Modos

- **view**: Solo lectura, muestra todos los datos del activo
- **edit**: Permite editar un activo existente (ID interno no editable)
- **create**: Crea un nuevo activo

## Características

### Carga de Imágenes
- Las fotos se cargan desde el endpoint `/api/public/v1/assets/by-id-interno/{id_interno}`
- El campo `photo_base64` se convierte a Blob URL para mostrar la imagen
- Limpieza automática de URLs al desmontar el componente

### Validaciones
- Campos obligatorios: ID Interno, Descripción, Contrato, Tipo de Elemento, Instalador
- Fecha de instalación no puede ser futura
- Coordenadas geográficas en formato "lat, lng"

### Geolocalización
- Botón para obtener ubicación automática del navegador
- Usa `navigator.geolocation` con alta precisión

### Submit
- **Con foto**: Envía FormData con:
  - `asset`: JSON string con todos los datos
  - `photo_upload`: Archivo de imagen
- **Sin foto**: Envía JSON puro

## Dependencias

- Material-UI (MUI) para componentes UI
- dayjs para manejo de fechas
- react-hot-toast para notificaciones
- Custom hooks: `useMasters` para catálogos maestros
