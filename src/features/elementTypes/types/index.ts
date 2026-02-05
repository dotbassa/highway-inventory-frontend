export interface ElementType {
    id: string;
    nombre: string;
    activo: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface ElementTypeFilters {
    q: string;
    page: number;
    pageSize: number;
}
