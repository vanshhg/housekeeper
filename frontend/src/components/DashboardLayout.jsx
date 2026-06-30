import Sidebar from './Sidebar';
import '../components/Sidebar.css';

const DashboardLayout = ({ links, title, children }) => (
  <div className="dashboard-layout">
    <Sidebar links={links} title={title} />
    <main className="dashboard-main">{children}</main>
  </div>
);

export default DashboardLayout;
