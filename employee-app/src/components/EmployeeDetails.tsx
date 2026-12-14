import { Link, useParams } from 'react-router-dom';
import { employees } from '../data/employees';

export default function EmployeeDetails() {
    const { employeeId } = useParams();

    const employee = employees.find(
        (item) => item.id === Number(employeeId)
    );

    if (!employee) {
        return (
            <section>
                <h2>Employee Not Found</h2>
                <Link to="/employees">Back to Employees</Link>
            </section>
        );
    }

    return (
        <section>
            <h2>Employee Details</h2>

            <h3>{employee.name}</h3>

            <p>Employee ID: {employee.id}</p>
            <p>Department: {employee.department}</p>
            <p>Role: {employee.role}</p>
            <p>Email: {employee.email}</p>

            <Link to="/employees">Back to Employees</Link>
        </section>
    );
}