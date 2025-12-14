import { useData } from '../../context/DataContext';
import { Folder, Package, TrendingUp, AlertCircle } from 'lucide-react';
import AdminLayout from './AdminLayout';

const Dashboard = () => {
    const { categories, products } = useData();

    const stats = [
        { label: 'Categorii Totale', value: categories.length, icon: Folder, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Produse Totale', value: products.length, icon: Package, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Vizitatori (Azi)', value: '142', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
        { label: 'Mesaje Noi', value: '3', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-100' },
    ];

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <div key={idx} className="bg-white rounded-xl shadow-sm p-6 flex items-center border border-gray-100">
                            <div className={`p-4 rounded-lg ${stat.bg} mr-4`}>
                                <Icon size={24} className={stat.color} />
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Activitate Recentă</h2>
                <div className="text-gray-500 text-sm italic">
                    Nicio activitate recentă de afișat.
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
