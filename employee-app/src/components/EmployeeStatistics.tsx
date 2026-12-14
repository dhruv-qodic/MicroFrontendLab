import { employees } from '../data/employees';

export default function EmployeeStatistics() {
    const totalEmployees = employees.length;

    const departments = new Set(
        employees.map((employee) => employee.department)
    );

    return (
        <section>
            <h2>Employee Statistics</h2>

            <div style={{ display: 'flex', gap: '30px' }}>
                <div>
                    <h3>Total Employees</h3>
                    <p>{totalEmployees}</p>
                </div>

                <div>
                    <h3>Total Departments</h3>
                    <p>{departments.size}</p>
                </div>
            </div>
        </section>
    );
}