import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCards from '../components/StatCards';
import WeeklyChart from '../components/WeeklyChart';
import SystemStatus from '../components/SystemStatus';
import ClassificationsTable from '../components/ClassificationsTable';

const DashboardPage = () => {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-background-light text-text-main font-display antialiased selection:bg-primary/30 selection:text-primary">
            <Sidebar />
            <main className="flex-1 overflow-y-auto bg-slate-50/50">
                <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
                    <Header />
                    <StatCards />
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-8">
                        <WeeklyChart />
                        <SystemStatus />
                    </div>
                    <ClassificationsTable />
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;
