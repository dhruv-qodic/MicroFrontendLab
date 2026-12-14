export interface EmployeeContext {
    id: number;
    name: string;
    department: string;
}

export interface AssetRoutesProps {
    selectedEmployee: EmployeeContext | null;
}