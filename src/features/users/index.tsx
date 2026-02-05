/**
 * Página principal de gestión de usuarios
 */

import { useState } from "react";
import { Box, Fab, Tooltip } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AddIcon from "@mui/icons-material/Add";
import toast from "react-hot-toast";
import { userService } from "../../services/user.service";
import { getUsersColumns } from "./components/usersColumns";
import { UserDrawer, DeleteConfirmDialog } from "./components";
import type { User } from "./types";

export default function UsersPage() {
  const queryClient = useQueryClient();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [drawerMode, setDrawerMode] = useState<"view" | "edit" | "create">("view");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Query para obtener usuarios
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: userService.getAll,
  });

  // Mutation para eliminar usuario
  const deleteMutation = useMutation({
    mutationFn: (id: number) => userService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Usuario desactivado correctamente");
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al desactivar usuario");
    },
  });

  // Handlers
  const handleCreate = () => {
    setSelectedUser(null);
    setDrawerMode("create");
    setDrawerOpen(true);
  };

  const handleView = (user: User) => {
    setSelectedUser(user);
    setDrawerMode("view");
    setDrawerOpen(true);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setDrawerMode("edit");
    setDrawerOpen(true);
  };

  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      deleteMutation.mutate(userToDelete.id);
    }
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedUser(null);
  };

  const handleSave = () => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
  };

  const columns = getUsersColumns({
    onView: handleView,
    onEdit: handleEdit,
    onDelete: handleDeleteClick,
  });

  return (
    <Box
      sx={{
        height: "calc(100vh - 64px)",
        display: "flex",
        flexDirection: "column",
        px: 2,
        py: 2,
      }}
    >
      {/* Tabla */}
      <Box sx={{ flexGrow: 1, width: "100%", position: "relative", minHeight: 0 }}>
        <Box sx={{ height: "100%", width: "100%" }}>
          <DataGrid
            rows={users}
            columns={columns}
            loading={isLoading}
            pageSizeOptions={[10, 25, 50, 100]}
            initialState={{
              pagination: { paginationModel: { pageSize: 25 } },
            }}
            density="compact"
            onRowClick={(params) => handleView(params.row)}
            slots={{ toolbar: GridToolbar }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
                quickFilterProps: { debounceMs: 500 },
              },
            }}
            disableRowSelectionOnClick
            sx={{
              border: "none",
              "& .MuiDataGrid-main": {
                border: "none",
              },
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f5f5f5",
                borderBottom: "2px solid #e0e0e0",
              },
              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#f5f5f5",
                cursor: "pointer",
              },
            }}
          />
        </Box>
      </Box>

      {/* Botón flotante para crear */}
      <Tooltip title="Crear Usuario" placement="left">
        <Fab
          color="primary"
          aria-label="crear usuario"
          onClick={handleCreate}
          sx={{
            position: "fixed",
            bottom: 32,
            left: 32,
            zIndex: 1000,
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      {/* Drawer */}
      <UserDrawer
        open={drawerOpen}
        onClose={handleDrawerClose}
        user={selectedUser}
        mode={drawerMode}
        onSave={handleSave}
      />

      {/* Delete Dialog */}
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        userName={userToDelete ? `${userToDelete.nombres} ${userToDelete.apellidos}` : ""}
        loading={deleteMutation.isPending}
      />
    </Box>
  );
}
