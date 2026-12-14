import { reports } from '../data/reports';

export default function EmployeeReport() {
    const employeeReports = reports.filter(
        (report) => report.category === 'Employee'
    );

    return (
        <section>
            <h2>Employee Reports</h2>

            {employeeReports.map((report) => (
                <div key={report.id}>
                    <h3>{report.title}</h3>
                    <p>Total: {report.total}</p>
                    <p>Status: {report.status}</p>
                </div>
            ))}
        </section>
    );
}