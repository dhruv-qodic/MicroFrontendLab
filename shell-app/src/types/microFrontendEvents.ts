export interface EmployeeSelectedDetail {
    employeeId: number;
    employeeName: string;
    department: string;
}

export const EMPLOYEE_SELECTED_EVENT = 'employee-selected';