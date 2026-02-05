import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Avatar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import BuildIcon from "@mui/icons-material/Build";
import DescriptionIcon from "@mui/icons-material/Description";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import { useAuthStore } from "../../stores/authStore";
import { authService } from "../../services/auth.service";
import { useSessionTimeout } from "../../hooks/useSessionTimeout";
import { SessionTimeoutModal } from "../SessionTimeoutModal";
import { getSessionTimeoutConfig } from "../../config/sessionTimeout.config";
import { hasAccess } from "../../utils/roles";

export function AuthenticatedLayout() {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);

  // Sistema de timeout de sesión
  const {
    showWarning,
    countdown,
    extendSession,
    handleLogout: handleSessionLogout,
  } = useSessionTimeout(getSessionTimeoutConfig());

  const handleLogout = async () => {
    try {
      await authService.logout();
      toast.success("Sesión cerrada correctamente");
      navigate("/login");
    } catch (error) {
      toast.error("Error al cerrar sesión");
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogoutClick = () => {
    handleMenuClose();
    handleLogout();
  };

  const menuItems = [
    { text: "Activos", path: "/assets", icon: <InventoryIcon /> },
    { text: "Tipos de Elementos", path: "/element-types", icon: <CategoryIcon /> },
    { text: "Instaladores", path: "/installers", icon: <BuildIcon /> },
    { text: "Contratos", path: "/contracts", icon: <DescriptionIcon /> },
    { text: "Usuarios", path: "/users", icon: <PeopleIcon /> },
    { text: "Reportes", path: "/reports", icon: <AssessmentIcon /> },
  ];

  // Filtrar menú según el rol del usuario
  const visibleMenuItems = menuItems.filter((item) => hasAccess(user, item.path));

  const handleMenuClick = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  return (
    <div className="authenticated-layout">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            {isMobile && (
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={() => setDrawerOpen(true)}
                sx={{ mr: 1 }}
              >
                <MenuIcon />
              </IconButton>
            )}
            <div className="app-title">VIALPRO DATA</div>
            {!isMobile && (
              <nav className="main-nav">
                {visibleMenuItems.map((item) => (
                  <Link 
                    key={item.path}
                    to={item.path} 
                    className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
                  >
                    {item.text}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          {!isMobile && (
            <div className="header-right">
              <IconButton
                onClick={handleMenuOpen}
                size="small"
                sx={{ ml: 2 }}
                aria-controls={menuOpen ? "account-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={menuOpen ? "true" : undefined}
              >
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "primary.main",
                    fontSize: "16px",
                  }}
                >
                  <PersonIcon />
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={menuOpen}
                onClose={handleMenuClose}
                onClick={handleMenuClose}
                PaperProps={{
                  elevation: 3,
                  sx: {
                    overflow: "visible",
                    filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.15))",
                    mt: 1.5,
                    minWidth: 200,
                    "& .MuiAvatar-root": {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                  },
                }}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              >
                <Box sx={{ px: 2, py: 1.5, borderBottom: "1px solid #e0e0e0" }}>
                  <Box sx={{ fontWeight: 600, fontSize: "14px", color: "text.primary" }}>
                    {user?.name || user?.email}
                  </Box>
                  {user?.role && (
                    <Box sx={{ fontSize: "12px", color: "text.secondary", mt: 0.5 }}>
                       {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </Box>
                  )}
                </Box>
                <MenuItem onClick={handleLogoutClick} sx={{ py: 1.5 }}>
                  <ListItemIcon>
                    <LogoutIcon fontSize="small" />
                  </ListItemIcon>
                  Cerrar Sesión
                </MenuItem>
              </Menu>
            </div>
          )}
        </div>
      </header>

      {/* Drawer para móvil */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 280 },
        }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Box sx={{ fontWeight: 700, fontSize: "16px", color: "primary.main" }}>
              VIALPRO DATA
            </Box>
            <Box sx={{ fontSize: "12px", color: "text.secondary", mt: 0.5 }}>
              {user?.name || user?.email}
            </Box>
          </Box>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {visibleMenuItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton 
                onClick={() => handleMenuClick(item.path)}
                selected={location.pathname === item.path}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Cerrar Sesión" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      <main className="app-main">
        <Outlet />
      </main>

      {/* Modal de advertencia de sesión inactiva */}
      <SessionTimeoutModal
        open={showWarning}
        countdown={countdown}
        onExtend={extendSession}
        onLogout={handleSessionLogout}
      />
    </div>
  );
}
