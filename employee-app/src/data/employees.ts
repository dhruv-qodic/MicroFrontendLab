export interface Employee {
    id: number;
    name: string;
    department: string;
    role: string;
    email: string;
}

export const employees: Employee[] = [
    {
        id: 1,
        name: 'Rahul Patel',
        department: 'IT',
        role: 'Developer',
        email: 'rahul@example.com',
    },
    {
        id: 2,
        name: 'Priya Shah',
        department: 'HR',
        role: 'HR Manager',
        email: 'priya@example.com',
    },
    {
        id: 3,
        name: 'Amit Joshi',
        department: 'Finance',
        role: 'Accountant',
        email: 'amit@example.com',
    },
    {
        id: 4,
        name: 'Neha Mehta',
        department: 'IT',
        role: 'Designer',
        email: 'neha@example.com',
    },
];