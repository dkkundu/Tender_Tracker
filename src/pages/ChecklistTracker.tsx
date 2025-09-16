import React, { useState, useEffect } from 'react'
import { Search, Filter, Plus, Edit, Calendar, Clock, User, FileText, CheckCircle, AlertTriangle, PlayCircle, XCircle } from 'lucide-react'
import { format, isAfter, isBefore, parseISO } from 'date-fns'

interface ChecklistItem {
  id: string
  title: string
  owner: string
  issueDate: string
  dueDate: string
  status: 'To-Do' | 'WIP' | 'Done' | 'Overdue'
  note: string
  tenderId?: string
  tenderTitle?: string
  lastUpdated: string
  completedDate?: string
}

// Sample data with various status examples
const sampleChecklists: ChecklistItem[] = [
  {
    id: '1',
    title: 'Technical Proposal Review',
    owner: 'John Smith',
    issueDate: '2025-01-10',
    dueDate: '2025-01-20',
    status: 'WIP',
    note: 'Currently reviewing technical specifications. Need clarification on section 3.2.',
    tenderId: 'T001',
    tenderTitle: 'Highway Construction Project',
    lastUpdated: '2025-01-12T10:30:00Z'
  },
  {
    id: '2',
    title: 'Financial Analysis',
    owner: 'Jane Doe',
    issueDate: '2025-01-08',
    dueDate: '2025-01-15',
    status: 'Done',
    note: 'Complete financial breakdown prepared. All calculations verified.',
    tenderId: 'T001',
    tenderTitle: 'Highway Construction Project',
    lastUpdated: '2025-01-14T16:45:00Z',
    completedDate: '2025-01-14'
  },
  {
    id: '3',
    title: 'Legal Compliance Check',
    owner: 'Mike Johnson',
    issueDate: '2025-01-05',
    dueDate: '2025-01-12',
    status: 'Overdue',
    note: 'Pending review of contract terms. Awaiting legal department feedback.',
    tenderId: 'T002',
    tenderTitle: 'Water Treatment Plant',
    lastUpdated: '2025-01-11T09:15:00Z'
  },
  {
    id: '4',
    title: 'Quality Assurance Documentation',
    owner: 'Sarah Williams',
    issueDate: '2025-01-12',
    dueDate: '2025-01-25',
    status: 'To-Do',
    note: 'Quality standards documentation needs to be prepared.',
    tenderId: 'T003',
    tenderTitle: 'School Building Construction',
    lastUpdated: '2025-01-12T08:00:00Z'
  },
  {
    id: '5',
    title: 'Environmental Impact Assessment',
    owner: 'David Lee',
    issueDate: '2025-01-09',
    dueDate: '2025-01-18',
    status: 'WIP',
    note: 'Site survey completed. Working on environmental compliance report.',
    tenderId: 'T002',
    tenderTitle: 'Water Treatment Plant',
    lastUpdated: '2025-01-13T14:20:00Z'
  }
]

export default function ChecklistTracker() {
  const [checklists, setChecklists] = useState<ChecklistItem[]>(sampleChecklists)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedOwner, setSelectedOwner] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null)

  // Automatic status calculation function
  const calculateStatus = (item: ChecklistItem): 'To-Do' | 'WIP' | 'Done' | 'Overdue' => {
    const today = new Date()
    const dueDate = parseISO(item.dueDate)
    
    // If manually marked as Done, keep it Done
    if (item.status === 'Done' || item.completedDate) {
      return 'Done'
    }
    
    // If past due date and not done, mark as Overdue
    if (isAfter(today, dueDate)) {
      return 'Overdue'
    }
    
    // If work has started (WIP) and still within due date
    if (item.status === 'WIP') {
      return 'WIP'
    }
    
    // Default to To-Do if not started and within due date
    return 'To-Do'
  }

  // Update statuses automatically on component mount and periodically
  useEffect(() => {
    const updateStatuses = () => {
      setChecklists(prev => prev.map(item => ({
        ...item,
        status: item.status === 'Done' ? 'Done' : calculateStatus(item)
      })))
    }

    updateStatuses()
    const interval = setInterval(updateStatuses, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'To-Do': return <FileText className="h-4 w-4" />
      case 'WIP': return <PlayCircle className="h-4 w-4" />
      case 'Done': return <CheckCircle className="h-4 w-4" />
      case 'Overdue': return <AlertTriangle className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'To-Do': return 'bg-gray-100 text-gray-800'
      case 'WIP': return 'bg-blue-100 text-blue-800'
      case 'Done': return 'bg-green-100 text-green-800'
      case 'Overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date()
    const due = parseISO(dueDate)
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const owners = Array.from(new Set(checklists.map(c => c.owner)))

  const filteredChecklists = checklists.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.note.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.tenderTitle && item.tenderTitle.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = selectedStatus === '' || item.status === selectedStatus
    const matchesOwner = selectedOwner === '' || item.owner === selectedOwner
    return matchesSearch && matchesStatus && matchesOwner
  })

  const updateChecklistStatus = (id: string, newStatus: 'To-Do' | 'WIP' | 'Done' | 'Overdue') => {
    setChecklists(prev => prev.map(item => 
      item.id === id 
        ? { 
            ...item, 
            status: newStatus,
            completedDate: newStatus === 'Done' ? format(new Date(), 'yyyy-MM-dd') : undefined,
            lastUpdated: new Date().toISOString()
          }
        : item
    ))
  }

  const updateChecklistNote = (id: string, newNote: string) => {
    setChecklists(prev => prev.map(item => 
      item.id === id 
        ? { ...item, note: newNote, lastUpdated: new Date().toISOString() }
        : item
    ))
  }

  const CreateEditModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {editingItem ? 'Edit Checklist Item' : 'Create New Checklist Item'}
        </h3>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Checklist Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              defaultValue={editingItem?.title || ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter checklist title"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue={editingItem?.owner || ''}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter owner name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tender (Optional)
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">Select Tender</option>
                <option value="T001">Highway Construction Project</option>
                <option value="T002">Water Treatment Plant</option>
                <option value="T003">School Building Construction</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Issue Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                defaultValue={editingItem?.issueDate || format(new Date(), 'yyyy-MM-dd')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Due Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                defaultValue={editingItem?.dueDate || ''}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Note
            </label>
            <textarea
              rows={3}
              defaultValue={editingItem?.note || ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter additional notes or instructions"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => {
                setShowCreateModal(false)
                setEditingItem(null)
              }}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {editingItem ? 'Update' : 'Create'} Checklist
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Checklist Tracker</h1>
          <p className="text-sm text-gray-600 mt-1">Monitor and manage checklist progress with automatic status updates</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Checklist Item
        </button>
      </div>

      {/* Status Explanation Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-blue-900 mb-2">Automatic Status Calculation</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-800">
              <FileText className="h-3 w-3 mr-1" />
              To-Do
            </span>
            <span className="text-gray-600">Not started, due date in future</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-100 text-blue-800">
              <PlayCircle className="h-3 w-3 mr-1" />
              WIP
            </span>
            <span className="text-gray-600">In progress, due date in future</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-800">
              <CheckCircle className="h-3 w-3 mr-1" />
              Done
            </span>
            <span className="text-gray-600">Completed successfully</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full bg-red-100 text-red-800">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Overdue
            </span>
            <span className="text-gray-600">Past due date, not completed</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, owner, note, or tender..."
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
                <option value="To-Do">To-Do</option>
                <option value="WIP">WIP</option>
                <option value="Done">Done</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
            <select
              value={selectedOwner}
              onChange={(e) => setSelectedOwner(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Owners</option>
              {owners.map(owner => (
                <option key={owner} value={owner}>{owner}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {['To-Do', 'WIP', 'Done', 'Overdue'].map(status => {
          const count = checklists.filter(c => c.status === status).length
          return (
            <div key={status} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
              <div className={`inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(status)} mb-2`}>
                {getStatusIcon(status)}
                <span className="ml-1">{status}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{count}</p>
            </div>
          )
        })}
      </div>

      {/* Checklist Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Checklist Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Note</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredChecklists.map((item) => {
                const daysUntilDue = getDaysUntilDue(item.dueDate)
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="font-medium">{item.title}</div>
                      {item.tenderTitle && (
                        <div className="text-xs text-gray-500 mt-1">
                          Tender: {item.tenderTitle}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-gray-400" />
                        {item.owner}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        {format(parseISO(item.issueDate), 'MMM dd, yyyy')}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        {format(parseISO(item.dueDate), 'MMM dd, yyyy')}
                      </div>
                      <div className={`text-xs mt-1 ${
                        daysUntilDue < 0 ? 'text-red-600' : 
                        daysUntilDue <= 3 ? 'text-amber-600' : 'text-gray-500'
                      }`}>
                        {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` :
                         daysUntilDue === 0 ? 'Due today' :
                         `${daysUntilDue} days left`}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <select
                        value={item.status}
                        onChange={(e) => updateChecklistStatus(item.id, e.target.value as any)}
                        className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full border-0 ${getStatusColor(item.status)} focus:ring-2 focus:ring-blue-500`}
                      >
                        <option value="To-Do">To-Do</option>
                        <option value="WIP">WIP</option>
                        <option value="Done">Done</option>
                      </select>
                      {item.completedDate && (
                        <div className="text-xs text-gray-500 mt-1">
                          Completed: {format(parseISO(item.completedDate), 'MMM dd')}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                      <textarea
                        value={item.note}
                        onChange={(e) => updateChecklistNote(item.id, e.target.value)}
                        className="w-full text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        rows={2}
                        placeholder="Add notes..."
                      />
                      <div className="text-xs text-gray-400 mt-1">
                        Updated: {format(parseISO(item.lastUpdated), 'MMM dd, HH:mm')}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <button
                        onClick={() => {
                          setEditingItem(item)
                          setShowCreateModal(true)
                        }}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {filteredChecklists.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-sm font-medium text-gray-900">No checklist items found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || selectedStatus || selectedOwner 
              ? 'Try adjusting your search or filters' 
              : 'Get started by creating your first checklist item'
            }
          </p>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showCreateModal && <CreateEditModal />}
    </div>
  )
}