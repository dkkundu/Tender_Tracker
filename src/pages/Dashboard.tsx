import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { TrendingUp, Clock, CheckCircle, AlertTriangle, FileText, Calendar } from 'lucide-react'

const pipelineData = [
  { name: 'Submitted', value: 12, color: '#3b82f6' },
  { name: 'Won', value: 8, color: '#16a34a' },
  { name: 'Lost', value: 5, color: '#dc2626' },
  { name: 'Hold', value: 3, color: '#d97706' },
  { name: 'Expired', value: 2, color: '#6b7280' },
]

const buData = [
  { name: 'Civil Engineering', submitted: 15, won: 8, lost: 4 },
  { name: 'Mechanical', submitted: 12, won: 6, lost: 3 },
  { name: 'Electrical', submitted: 10, won: 5, lost: 2 },
  { name: 'IT Services', submitted: 8, won: 4, lost: 1 },
]

const upcomingDeadlines = [
  { id: 1, title: 'Highway Construction Project', client: 'Roads & Highways', deadline: '2025-01-15', daysLeft: 3 },
  { id: 2, title: 'Water Treatment Plant', client: 'WASA', deadline: '2025-01-18', daysLeft: 6 },
  { id: 3, title: 'School Building Construction', client: 'Education Ministry', deadline: '2025-01-22', daysLeft: 10 },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Tenders</p>
              <p className="text-2xl font-bold text-gray-900">30</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Won This Month</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Deadlines</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Overdue Tasks</p>
              <p className="text-2xl font-bold text-gray-900">4</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pipeline Status Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tender Pipeline</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pipelineData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Business Unit Performance */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance by Business Unit</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={buData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="submitted" fill="#3b82f6" name="Submitted" />
                <Bar dataKey="won" fill="#16a34a" name="Won" />
                <Bar dataKey="lost" fill="#dc2626" name="Lost" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Upcoming Submission Deadlines
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {upcomingDeadlines.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.client}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{item.deadline}</p>
                  <p className={`text-sm ${
                    item.daysLeft <= 3 ? 'text-red-600' : 
                    item.daysLeft <= 7 ? 'text-amber-600' : 'text-gray-600'
                  }`}>
                    {item.daysLeft} days left
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}