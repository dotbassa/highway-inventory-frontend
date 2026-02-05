/**
 * ScrollButtons - Botones flotantes para scroll horizontal
 */

import { IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface ScrollButtonsProps {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  onScrollLeft: () => void;
  onScrollRight: () => void;
}

export default function ScrollButtons({
  canScrollLeft,
  canScrollRight,
  onScrollLeft,
  onScrollRight,
}: ScrollButtonsProps) {
  const buttonStyle = {
    position: "fixed" as const,
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 1000,
    backgroundColor: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    "&:hover": {
      backgroundColor: "grey.100",
    },
  };

  return (
    <>
      {/* Botón izquierdo */}
      {canScrollLeft && (
        <IconButton
          onClick={onScrollLeft}
          sx={{ ...buttonStyle, left: 16 }}
        >
          <ChevronLeftIcon />
        </IconButton>
      )}

      {/* Botón derecho */}
      {canScrollRight && (
        <IconButton
          onClick={onScrollRight}
          sx={{ ...buttonStyle, right: 16 }}
        >
          <ChevronRightIcon />
        </IconButton>
      )}
    </>
  );
}
