import React, { useState } from 'react'
import { Search, Filter, Download, Calendar, Clock, DollarSign, User, Building2 } from 'lucide-react'

const tenders = [
  {
    id: 1,
    category: 'Primary RFP',
    title: 'Highway Construction Project',
    client: 'Roads & Highways Department',
    packageNo: 'RHD-2025-001',
    preBidDate: '2025-01-10',
    preBidTime: '10:00 AM',
    submissionDate: '2025-01-15',
    submissionTime: '3:00 PM',
    status: 'Submitted',
    submissionDateActual: '2025-01-15',
    owner: 'John Smith',
    bu: 'Civil Engineering',
    value: 50000000,
    checklists: [
      { title: 'Technical Proposal', owner: 'John Smith', issueDate: '2025-01-05', dueDate: '2025-01-14', status: 'Done', note: 'Completed on time' },
      { title: 'Financial Proposal', owner: 'Jane Doe', issueDate: '2025-01-05', dueDate: '2025-01-14', status: 'Done', note: 'Reviewed and approved' },
      { title: 'Legal Review', owner: 'Mike Johnson', issueDate: '2025-01-05', dueDate: '2025-01-13', status: 'WIP', note: 'In progress' },
    ]
  },
  {
    id: 2,
    category: 'BoQ',
    title: 'Water Treatment Plant',
    client: 'WASA',
    packageNo: 'WTP-2025-003',
    preBidDate: '2025-01-12',
    preBidTime: '2:00 PM',
    submissionDate: '2025-01-18',
    submissionTime: '12:00 PM',
    status: 'Won',
    owner: 'Sarah Williams',
    bu: 'Mechanical',
    value: 75000000,
    checklists: [
      { title: 'Equipment Specifications', owner: 'Sarah Williams', issueDate: '2025-01-06', dueDate: '2025-01-17', status: 'Done', note: 'All specs finalized' },
      { title: 'Cost Analysis', owner: 'Tom Brown', issueDate: '2025-01-06', dueDate: '2025-01-17', status: 'Done', note: 'Budget optimized' },
    ]
  },
  {
    id: 3,
    category: 'Addendum',
    title: 'School Building Construction',
    client: 'Education Ministry',
    packageNo: 'EDU-2025-012',
    preBidDate: '2025-01-15',
    preBidTime: '11:00 AM',
    submissionDate: '2025-01-22',
    submissionTime: '4:00 PM',
    status: 'Lost',
    reason: 'Price too high compared to competitors',
    owner: 'David Lee',
    bu: 'Civil Engineering',
    value: 25000000,
    checklists: [
      { title: 'Architectural Plans', owner: 'David Lee', issueDate: '2025-01-08', dueDate: '2025-01-21', status: 'Done', note: 'Plans completed' },
      { title: 'Structural Analysis', owner: 'Lisa Chen', issueDate: '2025-01-08', dueDate: '2025-01-20', status: 'Overdue', note: 'Delayed due to complexity' },
    ]
  }
]

export default function TenderTracker() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedTender, setSelectedTender] = useState<number | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Submitted': return 'bg-blue-100 text-blue-800'
      case 'Won': return 'bg-green-100 text-green-800'
      case 'Lost': return 'bg-red-100 text-red-800'
      case 'Hold': return 'bg-yellow-100 text-yellow-800'
      case 'Expired': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getChecklistStatusColor = (status: string) => {
    switch (status) {
      case 'Done': return 'bg-green-100 text-green-800'
      case 'WIP': return 'bg-blue-100 text-blue-800'
      case 'To-Do': return 'bg-gray-100 text-gray-800'
      case 'Overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredTenders = tenders.filter(tender => {
    const matchesSearch = tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tender.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tender.packageNo.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === '' || tender.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Tender Tracker</h1>
        <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, client, or package number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Status</option>
                <option value="Submitted">Submitted</option>
                <option value="Won">Won</option>
                <option value="Lost">Lost</option>
                <option value="Hold">Hold</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tenders Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tender Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Package No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pre-Bid Meeting</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submission</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTenders.map((tender) => (
                <React.Fragment key={tender.id}>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {tender.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {tender.category}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="font-medium">{tender.title}</div>
                      <div className="text-gray-500 flex items-center mt-1">
                        <DollarSign className="h-3 w-3 mr-1" />
                        ${tender.value.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{tender.client}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tender.packageNo}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                        {tender.preBidDate}
                      </div>
                      <div className="flex items-center mt-1">
                        <Clock className="h-4 w-4 mr-1 text-gray-400" />
                        {tender.preBidTime}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                        {tender.submissionDate}
                      </div>
                      <div className="flex items-center mt-1">
                        <Clock className="h-4 w-4 mr-1 text-gray-400" />
                        {tender.submissionTime}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(tender.status)}`}>
                        {tender.status}
                      </span>
                      {tender.reason && (
                        <div className="text-xs text-gray-500 mt-1">{tender.reason}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <button
                        onClick={() => setSelectedTender(selectedTender === tender.id ? null : tender.id)}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {selectedTender === tender.id ? 'Hide' : 'View'} Checklists
                      </button>
                    </td>
                  </tr>
                  
                  {/* Checklist Expansion */}
                  {selectedTender === tender.id && (
                    <tr>
                      <td colSpan={9} className="px-6 py-4 bg-gray-50">
                        <div className="space-y-4">
                          <h4 className="font-medium text-gray-900">Checklist Progress</h4>
                          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                              <thead className="bg-gray-100">
                                <tr>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Checklist Title</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Owner</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {tender.checklists.map((checklist, index) => (
                                  <tr key={index}>
                                    <td className="px-4 py-2 text-sm font-medium text-gray-900">{checklist.title}</td>
                                    <td className="px-4 py-2 text-sm text-gray-900 flex items-center">
                                      <User className="h-4 w-4 mr-1 text-gray-400" />
                                      {checklist.owner}
                                    </td>
                                    <td className="px-4 py-2 text-sm text-gray-900">{checklist.issueDate}</td>
                                    <td className="px-4 py-2 text-sm text-gray-900">{checklist.dueDate}</td>
                                    <td className="px-4 py-2 text-sm">
                                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getChecklistStatusColor(checklist.status)}`}>
                                        {checklist.status}
                                      </span>
                                    </td>
                                    <td className="px-4 py-2 text-sm text-gray-600">{checklist.note}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {['Submitted', 'Won', 'Lost', 'Hold', 'Expired'].map(status => {
          const count = tenders.filter(t => t.status === status).length
          return (
            <div key={status} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
              <div className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(status)} mb-2`}>
                {status}
              </div>
              <p className="text-2xl font-bold text-gray-900">{count}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}