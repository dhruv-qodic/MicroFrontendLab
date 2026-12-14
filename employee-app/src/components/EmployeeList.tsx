import { useNavigate } from 'react-router-dom';
import { employees } from '../data/employees';
import { useAppStore, type Employee } from '@microfrontend/shared-store';

type EmployeeListProps = {
    onEmployeeSelect?: (employee: Employee) => void;
};

export default function EmployeeList({ onEmployeeSelect }: EmployeeListProps) {
    const setSelectedEmployee = useAppStore(
        (state) => state.setSelectedEmployee
    );
    const navigate = useNavigate();

    const handleSelect = (employee: Employee) => {
        if (onEmployeeSelect) {
            onEmployeeSelect(employee);
        } else {
            setSelectedEmployee(employee);
        }
    };
    return (
        <div>
            <h2>Employee List</h2>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.department}</td>
                            <td>{employee.role}</td>
                            <td>
                                {/* <button
                                    onClick={() => onEmployeeSelect(employee.id)}
                                >
                                    Select Employee
                                </button> */}
                                {/* <button onClick={() => handleSelectEmployee(employee)}>
                                    Select Employee
                                </button> */}
                                <button
                                    onClick={() => handleSelect(employee)}
                                >
                                    Select Employee
                                </button>

                                {' '}

                                <button
                                    onClick={() => {
                                        navigate(`/assets?employeeId=${employee.id}`);
                                    }}
                                >
                                    View Employee Assets
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}