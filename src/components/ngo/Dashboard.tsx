import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Period = '1m' | '3m' | '6m' | '1y' | '3y';

const data1Month = [
  { name: 'Week 1', requests: 12 },
  { name: 'Week 2', requests: 19 },
  { name: 'Week 3', requests: 15 },
  { name: 'Week 4', requests: 22 },
];

const data3Months = [
  { name: 'Month 1', requests: 68 },
  { name: 'Month 2', requests: 82 },
  { name: 'Month 3', requests: 75 },
];

const data6Months = [
  { name: 'Jan', requests: 65 },
  { name: 'Feb', requests: 78 },
  { name: 'Mar', requests: 82 },
  { name: 'Apr', requests: 71 },
  { name: 'May', requests: 88 },
  { name: 'Jun', requests: 92 },
];

const data1Year = [
  { name: 'Jan', requests: 65 },
  { name: 'Feb', requests: 78 },
  { name: 'Mar', requests: 82 },
  { name: 'Apr', requests: 71 },
  { name: 'May', requests: 88 },
  { name: 'Jun', requests: 92 },
  { name: 'Jul', requests: 85 },
  { name: 'Aug', requests: 95 },
  { name: 'Sep', requests: 87 },
  { name: 'Oct', requests: 91 },
  { name: 'Nov', requests: 83 },
  { name: 'Dec', requests: 97 },
];

const data3Years = [
  { name: '2023', requests: 856 },
  { name: '2024', requests: 1024 },
  { name: '2025', requests: 987 },
];

const dataMap = {
  '1m': data1Month,
  '3m': data3Months,
  '6m': data6Months,
  '1y': data1Year,
  '3y': data3Years,
};

const periodLabels = {
  '1m': '1 Month',
  '3m': '3 Months',
  '6m': '6 Months',
  '1y': '1 Year',
  '3y': '3 Years',
};

export function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('1m');

  const periods: Period[] = ['1m', '3m', '6m', '1y', '3y'];

  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-6">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Total Accepted</p>
          <p className="text-3xl text-gray-900">1,247</p>
          <p className="text-sm text-green-600 mt-2">↑ 12% from last month</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Pending Requests</p>
          <p className="text-3xl text-gray-900">18</p>
          <p className="text-sm text-[#ff6e32] mt-2">Requires attention</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:col-span-2 lg:col-span-1">
          <p className="text-sm text-gray-500 mb-1">Food Distributed</p>
          <p className="text-3xl text-gray-900">45.2 tons</p>
          <p className="text-sm text-green-600 mt-2">↑ 8% from last month</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <h3 className="text-lg text-gray-900">Accepted Requests</h3>
          <div className="flex flex-wrap gap-2">
            {periods.map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-3 md:px-4 py-2 rounded-lg text-sm transition-all ${
                  selectedPeriod === period
                    ? 'bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {periodLabels[period]}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full h-[300px] md:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataMap[selectedPeriod]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff5f3f" />
                  <stop offset="100%" stopColor="#fda600" />
                </linearGradient>
              </defs>
              <Bar dataKey="requests" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
