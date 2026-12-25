import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { salesData } from "../data.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function Sales() {
  const data = {
    labels: salesData.map((item) => item.month),
    datasets: [{
      label: "Sales (PKR)",
      data: salesData.map((item) => item.amount),
      borderColor: "#16a085",
      backgroundColor: "rgba(22, 160, 133, 0.15)",
      tension: 0.3,
      fill: true
    }]
  };

  return (
    <section>
      <h2 className="page-title">Sales Report</h2>
      <div className="content-card">
        <h3>Monthly Sales Trend</h3>
        <p className="muted">This chart uses sample JSON data stored in the project.</p>
        <div className="chart-wrap"><Line data={data} options={{ responsive: true, maintainAspectRatio: false }} /></div>
      </div>
      <div className="content-card table-card">
        <h3>Monthly Details</h3>
        <div className="table-scroll">
          <table>
            <thead><tr><th>Month</th><th>Sales (PKR)</th></tr></thead>
            <tbody>
              {salesData.map((item) => (
                <tr key={item.month}><td>{item.month}</td><td>{item.amount.toLocaleString()}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
