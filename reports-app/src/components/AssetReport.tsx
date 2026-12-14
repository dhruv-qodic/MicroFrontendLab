import { reports } from '../data/reports';

export default function AssetReport() {
    const assetReports = reports.filter(
        (report) => report.category === 'Asset'
    );

    return (
        <section>
            <h2>Asset Reports</h2>

            {assetReports.map((report) => (
                <div key={report.id}>
                    <h3>{report.title}</h3>
                    <p>Total: {report.total}</p>
                    <p>Status: {report.status}</p>
                </div>
            ))}
        </section>
    );
}