import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { Asset } from "../../types";
import type { AssetFormData, ImagePreview } from "./types";
import { useMasters } from "../../hooks";
import { getInitialFormData, assetToFormData } from "./utils";
import * as handlers from "./handlers";

interface UseAssetDrawerProps {
  asset: Asset | null;
  mode: "view" | "edit" | "create";
  open: boolean;
  onSave?: () => void;
  onClose?: () => void;
}

export const useAssetDrawer = ({
  asset,
  mode,
  open,
  onSave,
  onClose,
}: UseAssetDrawerProps) => {
  const isViewMode = mode === "view";
  const isEditMode = mode === "edit";
  const isCreateMode = mode === "create";

  // Cargar catálogos maestros SOLO cuando NO sea view mode Y el drawer esté abierto
  const shouldLoadMasters = !isViewMode && open;
  const {
    loading: loadingMasters,
    error: mastersError,
    contracts,
    elements: elementTypes,
    installers,
  } = useMasters(shouldLoadMasters);

  // Estados
  const [formData, setFormData] = useState<AssetFormData>(getInitialFormData());
  const [images, setImages] = useState<ImagePreview[]>([]);
  const [saving, setSaving] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [detailedAsset, setDetailedAsset] = useState<Asset | null>(asset);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const displayAsset = detailedAsset ?? asset;

  // Limpiar URLs de preview al desmontar
  useEffect(() => {
    return () => {
      images.forEach((img) => URL.revokeObjectURL(img.preview));
      if (photoUrl) {
        URL.revokeObjectURL(photoUrl);
      }
    };
  }, [images, photoUrl]);

  // Cargar asset y su foto cuando cambia
  useEffect(() => {
    setDetailedAsset(asset);
    setLoadingDetails(false);

    // Limpiar foto anterior antes de cargar nueva
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
      setPhotoUrl(null);
    }

    // Si el asset tiene foto, cargarla usando el endpoint by-id-interno
    if (asset?.nombre_foto_codigo_barra && asset?.id_interno) {
      const loadPhoto = async () => {
        try {
          const response = await fetch(
            `${
              import.meta.env.VITE_API_URL
            }/api/public/v1/assets/by-id-interno/${asset.id_interno}`
          );

          if (!response.ok) {
            setPhotoUrl(null);
            return;
          }

          const data = await response.json();

          // Solo si hay photo_base64 y no es null, convertirlo a blob URL
          if (data.photo_base64) {
            try {
              const byteCharacters = atob(data.photo_base64);
              const byteNumbers = new Array(byteCharacters.length);
              for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
              }
              const byteArray = new Uint8Array(byteNumbers);
              const blob = new Blob([byteArray], { type: "image/jpeg" });
              const imageUrl = URL.createObjectURL(blob);
              setPhotoUrl(imageUrl);
            } catch (error) {
              setPhotoUrl(null);
            }
          } else {
            // Si photo_base64 es null, no hay imagen
            setPhotoUrl(null);
          }
        } catch (error) {
          setPhotoUrl(null);
        }
      };

      loadPhoto();
    }
  }, [asset, mode]);

  // Poblar formulario cuando cambie el asset
  useEffect(() => {
    if (detailedAsset) {
      setFormData(assetToFormData(detailedAsset));
    } else {
      setFormData(getInitialFormData());
    }
  }, [detailedAsset]);

  // Handlers
  const handleImageChangeWrapper = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    handlers.handleImageChange(event, images, setImages);
  };

  const handleRemoveImageWrapper = (index: number) => {
    handlers.handleRemoveImage(index, images, setImages);
  };

  const handleGetLocationWrapper = () => {
    handlers.handleGetLocation(formData, setFormData, setGettingLocation);
  };

  const handleSubmitWrapper = async () => {
    try {
      setSaving(true);
      await handlers.handleSubmit(
        formData,
        images,
        isEditMode,
        asset,
        onSave,
        onClose
      );
    } catch (error: any) {
      toast.error(error.message || "Error al guardar el activo");
    } finally {
      setSaving(false);
    }
  };

  return {
    // Estados de modo
    isViewMode,
    isEditMode,
    isCreateMode,

    // Estados del formulario
    formData,
    setFormData,
    images,
    saving,
    gettingLocation,
    displayAsset,
    loadingDetails,
    photoUrl,

    // Catálogos maestros
    loadingMasters,
    mastersError,
    contracts,
    elementTypes,
    installers,

    // Handlers
    handleImageChange: handleImageChangeWrapper,
    handleRemoveImage: handleRemoveImageWrapper,
    handleGetLocation: handleGetLocationWrapper,
    handleSubmit: handleSubmitWrapper,
  };
};
