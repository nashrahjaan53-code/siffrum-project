import { motion } from 'framer-motion';
import { 
  FiFolder, 
  FiGrid, 
  FiCalendar,
  FiArrowUp,
  FiArrowDown 
} from 'react-icons/fi';
import { 
  BsLightningCharge, 
  BsGraphUp,
  BsHexagon 
} from 'react-icons/bs';

const stats = [
  { label: "Projects", value: 2, icon: FiFolder, trend: 15 },
  { label: "Insights", value: 0, icon: BsGraphUp, trend: -5 },
  { label: "Applications", value: 1, icon: FiGrid, trend: 8 },
  { label: "Bookings", value: 0, icon: FiCalendar, trend: 0 },
];

const StatCard = ({ stat, index }) => {
  const Icon = stat.icon;
  const isPositive = stat.trend > 0;
  const isNegative = stat.trend < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="stat-card"
    >
      <div className="stat-card-inner">
        <BsHexagon className="stat-hex" />

        <div className="stat-header">
          <div className="stat-icon">
            <Icon />
          </div>

          {stat.trend !== 0 && (
            <div className={`trend ${isPositive ? 'up' : 'down'}`}>
              {isPositive && <FiArrowUp />}
              {isNegative && <FiArrowDown />}
              {Math.abs(stat.trend)}%
            </div>
          )}
        </div>

        <div className="stat-body">
          <h2>
            {stat.value}
            <span> total</span>
          </h2>
          <p>
            {stat.label}
            <BsLightningCharge />
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const AdminDashboard = () => {
  return (
    <>
      {/* ✅ PURE CSS ADDED — NO LOGIC CHANGED */}
      <style>{`
        .admin-dashboard-root {
          padding: 24px;
          color: #e5e7eb;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .dashboard-header {
          margin-bottom: 32px;
        }

        .dashboard-header h1 {
          font-size: 28px;
          font-weight: 700;
        }

        .dashboard-header p {
          color: #94a3b8;
          margin-top: 4px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-card {
          background: rgba(15, 23, 42, 0.9);
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          overflow: hidden;
        }

        .stat-card-inner {
          padding: 18px;
          position: relative;
        }

        .stat-hex {
          position: absolute;
          right: -20px;
          bottom: -20px;
          font-size: 90px;
          opacity: 0.05;
        }

        .stat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: linear-gradient(135deg, #38bdf8, #818cf8);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .trend {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          padding: 4px 8px;
          border-radius: 999px;
        }

        .trend.up {
          color: #22c55e;
          background: rgba(34,197,94,0.15);
        }

        .trend.down {
          color: #ef4444;
          background: rgba(239,68,68,0.15);
        }

        .stat-body h2 {
          margin-top: 16px;
          font-size: 32px;
          font-weight: 700;
        }

        .stat-body h2 span {
          font-size: 14px;
          color: #94a3b8;
        }

        .stat-body p {
          margin-top: 4px;
          font-size: 14px;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 6px;
        }
      `}</style>

      <div className="admin-dashboard-root">
        <div className="dashboard-header">
          <h1>Dashboard Overview</h1>
          <p>Real-time platform activity snapshot</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
