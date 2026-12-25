import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import { salesData, customers } from "../data.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const chartData = {
    labels: salesData.map((item) => item.month),
    datasets: [{
      label: "Sales (PKR)",
      data: salesData.map((item) => item.amount),
      backgroundColor: "#4f83f1",
      borderRadius: 5
    }]
  };

  const totalSales = salesData.reduce((total, item) => total + item.amount, 0);

  return (
    <section>
      <h2 className="page-title">Dashboard Overview</h2>
      <div className="stats-grid">
        <article className="stat-card"><p>Total Sales</p><h3>PKR {totalSales.toLocaleString()}</h3></article>
        <article className="stat-card"><p>Total Customers</p><h3>{customers.length}</h3></article>
        <article className="stat-card"><p>Average Monthly Sales</p><h3>PKR {Math.round(totalSales / salesData.length).toLocaleString()}</h3></article>
      </div>

      <div className="content-card chart-card">
        <h3>Sales Summary</h3>
        <p className="muted">Monthly sample sales for the first half of the year.</p>
        <div className="chart-wrap"><Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} /></div>
      </div>
    </section>
  );
}
