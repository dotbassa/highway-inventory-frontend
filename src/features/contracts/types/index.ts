export interface Contract {
    id: number;
    nombre: string;
    activo: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface ContractFilters {
    q: string;
    page: number;
    pageSize: number;
}