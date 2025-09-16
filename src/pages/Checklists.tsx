import React, { useState } from 'react'
import { Plus, Edit, Trash2, Search, Filter, ToggleLeft, ToggleRight, FileText, Users } from 'lucide-react'

const checklists = [
  {
    id: 1,
    title: 'Technical Proposal Review',
    description: 'Comprehensive review of all technical aspects of the proposal including specifications, methodology, and compliance',
    owner_dept: 'Engineering',
    owner: 'John Smith',
    is_document: true,
    status: 'Active',
    created_at: '2024-12-15'
  },
  {
    id: 2,
    title: 'Financial Analysis',
    description: 'Complete financial evaluation including cost breakdown, pricing strategy, and budget allocation',
    owner_dept: 'Finance',
    owner: 'Jane Doe',
    is_document: false,
    status: 'Active',
    created_at: '2024-12-10'
  },
  {
    id: 3,
    title: 'Legal Compliance Check',
    description: 'Verification of all legal requirements, contract terms, and regulatory compliance',
    owner_dept: 'Legal',
    owner: 'Mike Johnson',
    is_document: true,
    status: 'Inactive',
    created_at: '2024-12-05'
  },
  {
    id: 4,
    title: 'Quality Assurance Review',
    description: 'Quality standards verification, testing protocols, and deliverable specifications',
    owner_dept: 'Quality',
    owner: 'Sarah Williams',
    is_document: false,
    status: 'Active',
    created_at: '2024-12-01'
  }
]

export default function Checklists() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDept, setSelectedDept] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingChecklist, setEditingChecklist] = useState<number | null>(null)

  const departments = Array.from(new Set(checklists.map(c => c.owner_dept)))

  const filteredChecklists = checklists.filter(checklist => {
    const matchesSearch = checklist.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         checklist.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         checklist.owner.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDept = selectedDept === '' || checklist.owner_dept === selectedDept
    const matchesStatus = selectedStatus === '' || checklist.status === selectedStatus
    return matchesSearch && matchesDept && matchesStatus
  })

  const getStatusColor = (status: string) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800'
  }

  const CreateChecklistForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {editingChecklist ? 'Edit Checklist' : 'Create New Checklist'}
        </h3>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter checklist title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter detailed description"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner Department <span className="text-red-500">*</span>
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Finance">Finance</option>
                <option value="Legal">Legal</option>
                <option value="Quality">Quality</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter owner name"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_document"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="is_document" className="ml-2 text-sm font-medium text-gray-700">
                Is Document Required?
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="status"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                defaultChecked
              />
              <label htmlFor="status" className="ml-2 text-sm font-medium text-gray-700">
                Active Status
              </label>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => {
                setShowCreateModal(false)
                setEditingChecklist(null)
              }}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {editingChecklist ? 'Update' : 'Create'} Checklist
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
          <h1 className="text-2xl font-bold text-gray-900">Checklist Configuration</h1>
          <p className="text-sm text-gray-600 mt-1">Manage tender review checklists and requirements</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Checklist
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
                placeholder="Search checklists by title, description, or owner..."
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
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Checklists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredChecklists.map((checklist) => (
          <div key={checklist.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  {checklist.is_document ? (
                    <FileText className="h-5 w-5 text-blue-600" />
                  ) : (
                    <Users className="h-5 w-5 text-blue-600" />
                  )}
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(checklist.status)}`}>
                  {checklist.status}
                </span>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    setEditingChecklist(checklist.id)
                    setShowCreateModal(true)
                  }}
                  className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{checklist.title}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-3">{checklist.description}</p>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Department:</span>
                <span className="font-medium text-gray-900">{checklist.owner_dept}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Owner:</span>
                <span className="font-medium text-gray-900">{checklist.owner}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Document Required:</span>
                <span className="font-medium text-gray-900">
                  {checklist.is_document ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Created:</span>
                <span className="font-medium text-gray-900">
                  {new Date(checklist.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredChecklists.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-sm font-medium text-gray-900">No checklists found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || selectedDept || selectedStatus 
              ? 'Try adjusting your search or filters' 
              : 'Get started by creating your first checklist'
            }
          </p>
          {(!searchTerm && !selectedDept && !selectedStatus) && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Checklist
            </button>
          )}
        </div>
      )}

      {/* Create/Edit Modal */}
      {showCreateModal && <CreateChecklistForm />}
    </div>
  )
}