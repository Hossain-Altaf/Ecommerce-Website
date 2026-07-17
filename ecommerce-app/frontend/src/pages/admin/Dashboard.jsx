import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fetchDashboardStats, fetchSalesReport, fetchTopProducts } from "../../api/services/adminService";
import Loader from "../../components/Loader";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [sales, setSales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchDashboardStats(), fetchSalesReport(30), fetchTopProducts()])
      .then(([s, sr, tp]) => {
        setStats(s);
        setSales(sr);
        setTopProducts(tp);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="admin-dashboard">
      <h1>Dashboard</h1>

      <div className="stat-cards">
        <div className="stat-card"><h3>Total Users</h3><p>{stats.totalUsers}</p></div>
        <div className="stat-card"><h3>Total Products</h3><p>{stats.totalProducts}</p></div>
        <div className="stat-card"><h3>Total Orders</h3><p>{stats.totalOrders}</p></div>
        <div className="stat-card"><h3>Total Revenue</h3><p>{stats.totalRevenue.toFixed(2)} tk</p></div>
      </div>

      <div className="orders-by-status">
        <h2>Orders by Status</h2>
        <ul>
          {Object.entries(stats.ordersByStatus).map(([status, count]) => (
            <li key={status}>{status}: {count}</li>
          ))}
        </ul>
      </div>

      <h2>Sales — Last 30 Days</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={sales}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="_id" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#4f46e5" />
        </LineChart>
      </ResponsiveContainer>

      <h2>Top Selling Products</h2>
      <table>
        <thead><tr><th>Product</th><th>Units Sold</th><th>Revenue</th></tr></thead>
        <tbody>
          {topProducts.map((p) => (
            <tr key={p._id}><td>{p.name}</td><td>{p.totalSold}</td><td>{p.revenue.toFixed(2)} tk</td></tr>
          ))}
        </tbody>
      </table>

      {stats.lowStockProducts.length > 0 && (
        <div className="low-stock-alert">
          <h2>Low Stock Alert</h2>
          <ul>
            {stats.lowStockProducts.map((p) => (
              <li key={p._id}>{p.name} — {p.stock} left</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
