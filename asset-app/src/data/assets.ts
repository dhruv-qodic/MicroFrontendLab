export interface Asset {
    id: number;
    name: string;
    category: string;
    status: 'Available' | 'Allocated' | 'Maintenance';
    price: number;
    employeeId: number | null;
}

export const assets: Asset[] = [
    {
        id: 1,
        name: 'MacBook Pro',
        category: 'Laptop',
        status: 'Allocated',
        price: 2000,
        employeeId: 1,
    },
    {
        id: 2,
        name: 'Dell Monitor',
        category: 'Monitor',
        status: 'Allocated',
        price: 500,
        employeeId: 1,
    },
    {
        id: 3,
        name: 'Wireless Keyboard',
        category: 'Accessories',
        status: 'Available',
        price: 100,
        employeeId: null,
    },
    {
        id: 4,
        name: 'HP Printer',
        category: 'Printer',
        status: 'Maintenance',
        price: 300,
        employeeId: 2,
    },
];