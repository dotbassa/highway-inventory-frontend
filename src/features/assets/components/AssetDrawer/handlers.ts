import dayjs from "dayjs";
import toast from "react-hot-toast";
import type { Asset } from "../../types";
import type { AssetFormData, ImagePreview } from "./types";
import { assetService } from "../../../../services/asset.service";

export const handleImageChange = (
  event: React.ChangeEvent<HTMLInputElement>,
  images: ImagePreview[],
  setImages: (images: ImagePreview[]) => void,
) => {
  const files = event.target.files;
  if (!files || files.length === 0) return;

  // Limpiar imagen anterior si existe
  if (images.length > 0) {
    URL.revokeObjectURL(images[0].preview);
  }

  // Reemplazar con la nueva imagen (solo una)
  const newImage = {
    file: files[0],
    preview: URL.createObjectURL(files[0]),
  };

  setImages([newImage]);
};

export const handleRemoveImage = (
  index: number,
  images: ImagePreview[],
  setImages: (images: ImagePreview[]) => void,
) => {
  const newImages = [...images];
  URL.revokeObjectURL(newImages[index].preview);
  newImages.splice(index, 1);
  setImages(newImages);
};

export const handleGetLocation = (
  formData: AssetFormData,
  setFormData: (data: AssetFormData) => void,
  setGettingLocation: (loading: boolean) => void,
) => {
  if (!navigator.geolocation) {
    toast.error("Tu navegador no soporta geolocalización");
    return;
  }

  setGettingLocation(true);
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude.toFixed(6);
      const lng = position.coords.longitude.toFixed(6);
      setFormData({ ...formData, georeferenciacion: `${lat}, ${lng}` });
      toast.success("Ubicación obtenida correctamente");
      setGettingLocation(false);
    },
    () => {
      toast.error(
        "No se pudo obtener la ubicación. Verifica los permisos del navegador.",
      );
      setGettingLocation(false);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    },
  );
};

export const validateForm = (formData: AssetFormData): string | null => {
  if (!formData.id_interno.trim()) {
    return "El ID Interno es obligatorio";
  }
  if (!formData.descripcion.trim()) {
    return "La descripción es obligatoria";
  }
  if (!formData.contract_project_id) {
    return "Debe seleccionar un contrato";
  }
  if (!formData.element_type_id) {
    return "Debe seleccionar un tipo de elemento";
  }
  if (!formData.installer_id) {
    return "Debe seleccionar un instalador";
  }
  if (dayjs(formData.fecha_instalacion).isAfter(dayjs(), "day")) {
    return "La fecha de instalación no puede ser futura";
  }
  return null;
};

export const handleSubmit = async (
  formData: AssetFormData,
  images: ImagePreview[],
  isEditMode: boolean,
  asset: Asset | null,
  onSave?: () => void,
  onClose?: () => void,
) => {
  const validationError = validateForm(formData);
  if (validationError) {
    toast.error(validationError);
    throw new Error(validationError);
  }

  // Crear objeto con TODOS los datos del asset (igual para CREATE y PATCH)
  const assetData: any = {
    descripcion: formData.descripcion,
    fecha_instalacion: formData.fecha_instalacion,
    estado: formData.estado,
    ubicacion_via: formData.ubicacion_via,
    ubicacion_codigo_barra: formData.ubicacion_codigo_barra,
    contract_project_id: formData.contract_project_id,
    element_type_id: formData.element_type_id,
    installer_id: formData.installer_id,
  };

  // Solo incluir id_interno en CREATE
  if (!isEditMode) {
    assetData.id_interno = parseInt(formData.id_interno, 10);
  }

  // Campos opcionales
  if (formData.tag_bim) {
    assetData.tag_bim = formData.tag_bim;
  }
  if (formData.kilometro) {
    assetData.kilometro = parseFloat(formData.kilometro);
  }
  if (formData.georeferenciacion) {
    assetData.georeferenciacion = formData.georeferenciacion;
  }

  // Crear FormData
  const formDataToSend = new FormData();

  // Agregar el asset como JSON string en el campo 'asset' (REQUERIDO)
  formDataToSend.append("asset", JSON.stringify(assetData));

  // Agregar foto si existe
  if (images.length > 0) {
    formDataToSend.append("photo_upload", images[0].file);
  }

  if (isEditMode && asset?.id) {
    await assetService.update(asset.id, formDataToSend);

    toast.success("Activo actualizado correctamente");
  } else {
    await assetService.create(formDataToSend);
    toast.success("Activo creado correctamente");
  }

  // Llamar callback para recargar la lista
  onSave?.();
  onClose?.();
};
