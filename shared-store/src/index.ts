import { create } from 'zustand';

export interface Employee {
    id: number;
    name: string;
    department: string;
}

export interface AssetFilterAppliedDetail {
    employeeId: number | null;
    employeeName: string | null;
    filteredCount: number;
    assetNames: string[];
}

export const ASSET_FILTER_APPLIED_EVENT = 'asset-filter-applied';

interface AppState {
    selectedEmployee: Employee | null;

    setSelectedEmployee: (employee: Employee) => void;
    clearSelectedEmployee: () => void;
}

export const useAppStore = create<AppState>((set) => ({
    selectedEmployee: null,

    setSelectedEmployee: (employee) =>
        set({ selectedEmployee: employee }),

    clearSelectedEmployee: () =>
        set({ selectedEmployee: null }),
}));