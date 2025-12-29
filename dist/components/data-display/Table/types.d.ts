export interface Pageable {
    page: number;
    rowsPerPage: number;
    total: number;
    lastPage?: number;
}
