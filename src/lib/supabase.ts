import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

// Types
export interface Checklist {
  id: string
  title: string
  description: string
  owner_dept: string
  owner: string
  is_document: boolean
  status: 'Active' | 'Inactive'
  created_at: string
}

export interface Tender {
  id: string
  category: 'Primary RFP' | 'Addendum' | 'BoQ' | 'Forms'
  client_name: string
  project_title: string
  tender_package_no: string
  tender_value: number
  invitation_to_tender_no: string
  pre_bid_meeting_date?: string
  pre_bid_meeting_time?: string
  submission_date: string
  submission_time: string
  bid_security?: string
  bid_validity?: string
  commitment?: string
  submission_method: string
  submission_address: string
  owner_bu: string
  owner: string
  status: 'Submitted' | 'Won' | 'Lost' | 'Hold' | 'Expired'
  submission_date_actual?: string
  reason?: string
  created_at: string
}

export interface TenderTask {
  id: string
  tender_id: string
  checklist_id: string
  issue_date: string
  due_date: string
  status: 'To-Do' | 'WIP' | 'Done' | 'Overdue'
  note?: string
  created_at: string
}