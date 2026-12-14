export interface Report {
    id: number;
    title: string;
    category: 'Asset' | 'Employee';
    total: number;
    status: string;
}

export const reports: Report[] = [
    {
        id: 1,
        title: 'Asset Inventory Report',
        category: 'Asset',
        total: 120,
        status: 'Completed',
    },
    {
        id: 2,
        title: 'Employee Summary Report',
        category: 'Employee',
        total: 45,
        status: 'Completed',
    },
    {
        id: 3,
        title: 'Asset Maintenance Report',
        category: 'Asset',
        total: 15,
        status: 'Pending',
    },
    {
        id: 4,
        title: 'Employee Department Report',
        category: 'Employee',
        total: 8,
        status: 'Completed',
    },
];