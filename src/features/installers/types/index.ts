export interface Installer {
    id: number;
    rut: string;
    nombre: string;
    activo: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface InstallerFilters {
    q: string;
    page: number;
    pageSize: number;
}
