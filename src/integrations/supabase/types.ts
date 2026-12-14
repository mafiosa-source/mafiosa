export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      action_audit: {
        Row: {
          action: string
          actor: string | null
          actor_name: string | null
          after_data: Json | null
          before_data: Json | null
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          label: string | null
          module: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          actor_name?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          label?: string | null
          module?: string | null
          user_id?: string
        }
        Update: {
          action?: string
          actor?: string | null
          actor_name?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          label?: string | null
          module?: string | null
          user_id?: string
        }
        Relationships: []
      }
      agents: {
        Row: {
          agency_name: string | null
          agent_code: string
          contact_person: string | null
          country: string
          created_at: string
          id: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          agency_name?: string | null
          agent_code: string
          contact_person?: string | null
          country: string
          created_at?: string
          id?: string
          name: string
          phone?: string | null
        }
        Update: {
          agency_name?: string | null
          agent_code?: string
          contact_person?: string | null
          country?: string
          created_at?: string
          id?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      app_users: {
        Row: {
          agent_scope: string[]
          auth_user_id: string | null
          created_at: string
          full_access: boolean
          id: string
          last_login_at: string | null
          login_email: string
          must_change_password: boolean
          name: string
          name_key: string
          permissions: NonNullable<Json>
          role: string
          status: string
          temp_password: string | null
          temp_password_set_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_scope?: string[]
          auth_user_id?: string | null
          created_at?: string
          full_access?: boolean
          id?: string
          last_login_at?: string | null
          login_email: string
          must_change_password?: boolean
          name: string
          name_key: string
          permissions?: NonNullable<Json>
          role?: string
          status?: string
          temp_password?: string | null
          temp_password_set_at?: string | null
          updated_at?: string
        }
        Update: {
          agent_scope?: string[]
          auth_user_id?: string | null
          created_at?: string
          full_access?: boolean
          id?: string
          last_login_at?: string | null
          login_email?: string
          must_change_password?: boolean
          name?: string
          name_key?: string
          permissions?: NonNullable<Json>
          role?: string
          status?: string
          temp_password?: string | null
          temp_password_set_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bulk_items: {
        Row: {
          amount: number
          bulk_id: string
          created_at: string
          fee_transaction_id: string
          id: string
          proof: string | null
          reversal_transaction_id: string | null
          sign_date: string | null
          sign_status: string
          signed_by: string | null
          sponsor_name: string | null
          transfer_transaction_id: string | null
          worker_id: string | null
          worker_name: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          bulk_id: string
          created_at?: string
          fee_transaction_id: string
          id?: string
          proof?: string | null
          reversal_transaction_id?: string | null
          sign_date?: string | null
          sign_status?: string
          signed_by?: string | null
          sponsor_name?: string | null
          transfer_transaction_id?: string | null
          worker_id?: string | null
          worker_name?: string | null
        }
        Update: {
          amount?: number
          bulk_id?: string
          created_at?: string
          fee_transaction_id?: string
          id?: string
          proof?: string | null
          reversal_transaction_id?: string | null
          sign_date?: string | null
          sign_status?: string
          signed_by?: string | null
          sponsor_name?: string | null
          transfer_transaction_id?: string | null
          worker_id?: string | null
          worker_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bulk_items_bulk_id_fkey"
            columns: ["bulk_id"]
            isOneToOne: false
            referencedRelation: "bulk_transfers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_items_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_transfers: {
        Row: {
          created_at: string
          created_by: string | null
          from_account: string
          id: string
          note: string | null
          ref: string
          status: string
          to_account: string
          total: number
          transfer_date: string
          updated_at: string
          void_kind: string | null
          void_reason: string | null
          voided_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          from_account: string
          id?: string
          note?: string | null
          ref: string
          status?: string
          to_account?: string
          total?: number
          transfer_date?: string
          updated_at?: string
          void_kind?: string | null
          void_reason?: string | null
          voided_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          from_account?: string
          id?: string
          note?: string | null
          ref?: string
          status?: string
          to_account?: string
          total?: number
          transfer_date?: string
          updated_at?: string
          void_kind?: string | null
          void_reason?: string | null
          voided_at?: string | null
        }
        Relationships: []
      }
      candidate_code_counters: {
        Row: {
          agent_id: string
          country_code: string
          next_sequence: number
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          country_code: string
          next_sequence?: number
        }
        Update: {
          agent_id?: string
          country_code?: string
          next_sequence?: number
        }
        Relationships: [
          {
            foreignKeyName: "candidate_code_counters_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_profiles: {
        Row: {
          address: string | null
          arabic: string | null
          children: string | null
          civil_status: string | null
          company: string | null
          contact_number: string | null
          contract_period: string | null
          created_at: string
          created_by: string | null
          date_of_birth: string | null
          education: string | null
          english: string | null
          full_name: string
          height: string | null
          id: string
          last_edited_by: string | null
          monthly_salary: string | null
          name_key: string
          nationality: string | null
          passport_no: string | null
          photo_url: string | null
          place_of_birth: string | null
          position_applied: string
          previous_jobs: NonNullable<Json>
          reference_code: string | null
          religion: string | null
          remarks: string | null
          skills: NonNullable<Json>
          sponsor: string | null
          updated_at: string
          user_id: string
          weight: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          arabic?: string | null
          children?: string | null
          civil_status?: string | null
          company?: string | null
          contact_number?: string | null
          contract_period?: string | null
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          education?: string | null
          english?: string | null
          full_name: string
          height?: string | null
          id?: string
          last_edited_by?: string | null
          monthly_salary?: string | null
          name_key: string
          nationality?: string | null
          passport_no?: string | null
          photo_url?: string | null
          place_of_birth?: string | null
          position_applied?: string
          previous_jobs?: NonNullable<Json>
          reference_code?: string | null
          religion?: string | null
          remarks?: string | null
          skills?: NonNullable<Json>
          sponsor?: string | null
          updated_at?: string
          user_id?: string
          weight?: string | null
        }
        Update: {
          address?: string | null
          arabic?: string | null
          children?: string | null
          civil_status?: string | null
          company?: string | null
          contact_number?: string | null
          contract_period?: string | null
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          education?: string | null
          english?: string | null
          full_name?: string
          height?: string | null
          id?: string
          last_edited_by?: string | null
          monthly_salary?: string | null
          name_key?: string
          nationality?: string | null
          passport_no?: string | null
          photo_url?: string | null
          place_of_birth?: string | null
          position_applied?: string
          previous_jobs?: NonNullable<Json>
          reference_code?: string | null
          religion?: string | null
          remarks?: string | null
          skills?: NonNullable<Json>
          sponsor?: string | null
          updated_at?: string
          user_id?: string
          weight?: string | null
        }
        Relationships: []
      }
      candidate_status_history: {
        Row: {
          candidate_id: string
          changed_at: string
          changed_by: string | null
          from_status: string | null
          id: string
          note: string | null
          to_status: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          changed_at?: string
          changed_by?: string | null
          from_status?: string | null
          id?: string
          note?: string | null
          to_status: string
        }
        Update: {
          candidate_id?: string
          changed_at?: string
          changed_by?: string | null
          from_status?: string | null
          id?: string
          note?: string | null
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_status_history_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          address: string | null
          age: number | null
          agent_id: string | null
          agreed_remittance: number | null
          arrived_at: string | null
          availability_status: string
          candidate_code: string | null
          children_count: number
          contact_number: string | null
          country_code: string
          created_at: string
          date_of_birth: string | null
          education: string | null
          experience_abroad: boolean
          experience_country: string | null
          experience_position: string | null
          experience_years: number
          full_name: string
          gallery_urls: string[]
          height: string | null
          id: string
          is_first_time: boolean
          languages: string[]
          marital_status: string | null
          monthly_salary: string | null
          nationality: string
          notes: string | null
          passport_expiry_date: string | null
          passport_issue_date: string | null
          passport_number: string | null
          passport_scan_url: string | null
          photo_url: string
          pipeline_notes: string | null
          pipeline_status: string
          place_of_birth: string | null
          polo_pickup_date: string | null
          position: string
          religion: string | null
          remarks: string | null
          selected_at: string | null
          skills: string[]
          sponsor_id: string | null
          status: string
          uploaded_by_user_id: string
          weight: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          age?: number | null
          agent_id?: string | null
          agreed_remittance?: number | null
          arrived_at?: string | null
          availability_status?: string
          candidate_code?: string | null
          children_count?: number
          contact_number?: string | null
          country_code: string
          created_at?: string
          date_of_birth?: string | null
          education?: string | null
          experience_abroad?: boolean
          experience_country?: string | null
          experience_position?: string | null
          experience_years?: number
          full_name: string
          gallery_urls?: string[]
          height?: string | null
          id?: string
          is_first_time?: boolean
          languages?: string[]
          marital_status?: string | null
          monthly_salary?: string | null
          nationality: string
          notes?: string | null
          passport_expiry_date?: string | null
          passport_issue_date?: string | null
          passport_number?: string | null
          passport_scan_url?: string | null
          photo_url: string
          pipeline_notes?: string | null
          pipeline_status?: string
          place_of_birth?: string | null
          polo_pickup_date?: string | null
          position?: string
          religion?: string | null
          remarks?: string | null
          selected_at?: string | null
          skills?: string[]
          sponsor_id?: string | null
          status?: string
          uploaded_by_user_id?: string
          weight?: string | null
        }
        Update: {
          address?: string | null
          age?: number | null
          agent_id?: string | null
          agreed_remittance?: number | null
          arrived_at?: string | null
          availability_status?: string
          candidate_code?: string | null
          children_count?: number
          contact_number?: string | null
          country_code?: string
          created_at?: string
          date_of_birth?: string | null
          education?: string | null
          experience_abroad?: boolean
          experience_country?: string | null
          experience_position?: string | null
          experience_years?: number
          full_name?: string
          gallery_urls?: string[]
          height?: string | null
          id?: string
          is_first_time?: boolean
          languages?: string[]
          marital_status?: string | null
          monthly_salary?: string | null
          nationality?: string
          notes?: string | null
          passport_expiry_date?: string | null
          passport_issue_date?: string | null
          passport_number?: string | null
          passport_scan_url?: string | null
          photo_url?: string
          pipeline_notes?: string | null
          pipeline_status?: string
          place_of_birth?: string | null
          polo_pickup_date?: string | null
          position?: string
          religion?: string | null
          remarks?: string | null
          selected_at?: string | null
          skills?: string[]
          sponsor_id?: string | null
          status?: string
          uploaded_by_user_id?: string
          weight?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidates_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "sponsors"
            referencedColumns: ["id"]
          },
        ]
      }
      cvs: {
        Row: {
          country: string
          created_at: string
          cv_url: string | null
          experience: string | null
          id: string
          is_available: boolean
          name: string
          phone_override: string | null
          position: string
        }
        ComputedFields: never
        Insert: {
          country: string
          created_at?: string
          cv_url?: string | null
          experience?: string | null
          id: string
          is_available?: boolean
          name: string
          phone_override?: string | null
          position: string
        }
        Update: {
          country?: string
          created_at?: string
          cv_url?: string | null
          experience?: string | null
          id?: string
          is_available?: boolean
          name?: string
          phone_override?: string | null
          position?: string
        }
        Relationships: []
      }
      dm_bank_lines: {
        Row: {
          amount: number
          created_at: string
          date: string
          description: string | null
          direction: string
          id: string
          location: string | null
          statement_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          date?: string
          description?: string | null
          direction?: string
          id?: string
          location?: string | null
          statement_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          date?: string
          description?: string | null
          direction?: string
          id?: string
          location?: string | null
          statement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_bank_lines_statement_id_fkey"
            columns: ["statement_id"]
            isOneToOne: false
            referencedRelation: "dm_bank_statements"
            referencedColumns: ["id"]
          },
        ]
      }
      dm_bank_statements: {
        Row: {
          attachment_url: string | null
          created_at: string
          created_by: string | null
          from_date: string | null
          id: string
          label: string
          to_date: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          from_date?: string | null
          id?: string
          label: string
          to_date?: string | null
          user_id?: string
        }
        Update: {
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          from_date?: string | null
          id?: string
          label?: string
          to_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      dm_expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          date: string
          id: string
          location: string
          lpo_id: string | null
          particulars: string | null
          txn_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          location: string
          lpo_id?: string | null
          particulars?: string | null
          txn_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          location?: string
          lpo_id?: string | null
          particulars?: string | null
          txn_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_expenses_lpo_id_fkey"
            columns: ["lpo_id"]
            isOneToOne: false
            referencedRelation: "dm_lpos"
            referencedColumns: ["id"]
          },
        ]
      }
      dm_items: {
        Row: {
          active: boolean
          category: string
          code: string
          created_at: string
          id: string
          name: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string
          code: string
          created_at?: string
          id?: string
          name: string
          price?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string
          code?: string
          created_at?: string
          id?: string
          name?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      dm_lpo_items: {
        Row: {
          available_qty: number
          created_at: string
          id: string
          lpo_id: string
          name: string
          qty: number
          total: number
          unit: string | null
          unit_cost: number
        }
        ComputedFields: never
        Insert: {
          available_qty?: number
          created_at?: string
          id?: string
          lpo_id: string
          name: string
          qty?: number
          total?: number
          unit?: string | null
          unit_cost?: number
        }
        Update: {
          available_qty?: number
          created_at?: string
          id?: string
          lpo_id?: string
          name?: string
          qty?: number
          total?: number
          unit?: string | null
          unit_cost?: number
        }
        Relationships: [
          {
            foreignKeyName: "dm_lpo_items_lpo_id_fkey"
            columns: ["lpo_id"]
            isOneToOne: false
            referencedRelation: "dm_lpos"
            referencedColumns: ["id"]
          },
        ]
      }
      dm_lpos: {
        Row: {
          attachment_url: string | null
          created_at: string
          created_by: string | null
          date: string
          id: string
          location: string
          notes: string | null
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          location: string
          notes?: string | null
          total?: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          location?: string
          notes?: string | null
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      dm_sale_items: {
        Row: {
          card_qty: number
          cash_qty: number
          created_at: string
          id: string
          item_code: string | null
          name: string
          qty: number
          sale_id: string
          total: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          card_qty?: number
          cash_qty?: number
          created_at?: string
          id?: string
          item_code?: string | null
          name: string
          qty?: number
          sale_id: string
          total?: number
          unit_price?: number
        }
        Update: {
          card_qty?: number
          cash_qty?: number
          created_at?: string
          id?: string
          item_code?: string | null
          name?: string
          qty?: number
          sale_id?: string
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "dm_sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "dm_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      dm_sales: {
        Row: {
          attachment_url: string | null
          created_at: string
          created_by: string | null
          date: string
          id: string
          location: string
          notes: string | null
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          location: string
          notes?: string | null
          total?: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          location?: string
          notes?: string | null
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      month_closings: {
        Row: {
          closed_at: string
          closed_with_exceptions: boolean
          created_at: string
          exceptions: NonNullable<Json>
          id: string
          month: number
          notes: string | null
          snapshot: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          closed_at?: string
          closed_with_exceptions?: boolean
          created_at?: string
          exceptions?: NonNullable<Json>
          id?: string
          month: number
          notes?: string | null
          snapshot?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
          year: number
        }
        Update: {
          closed_at?: string
          closed_with_exceptions?: boolean
          created_at?: string
          exceptions?: NonNullable<Json>
          id?: string
          month?: number
          notes?: string | null
          snapshot?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: []
      }
      opening_balances: {
        Row: {
          amount: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
          wallet: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          wallet: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          wallet?: string
        }
        Relationships: []
      }
      payable_payments: {
        Row: {
          amount: number
          created_at: string
          date: string
          id: string
          notes: string | null
          payable_id: string
          txn_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          payable_id: string
          txn_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          payable_id?: string
          txn_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payable_payments_payable_id_fkey"
            columns: ["payable_id"]
            isOneToOne: false
            referencedRelation: "payables"
            referencedColumns: ["id"]
          },
        ]
      }
      payables: {
        Row: {
          amount: number
          candidate: string | null
          card_wallet: string
          company: string | null
          created_at: string
          date: string
          id: string
          notes: string | null
          paid: number
          particulars: string | null
          payer_name: string | null
          responsible_party: string
          sponsor: string | null
          status: string
          txn_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          candidate?: string | null
          card_wallet: string
          company?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          paid?: number
          particulars?: string | null
          payer_name?: string | null
          responsible_party: string
          sponsor?: string | null
          status?: string
          txn_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          candidate?: string | null
          card_wallet?: string
          company?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          paid?: number
          particulars?: string | null
          payer_name?: string | null
          responsible_party?: string
          sponsor?: string | null
          status?: string
          txn_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      polo_batches: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          image: string | null
          note: string | null
          org_name: string | null
          scan_date: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          image?: string | null
          note?: string | null
          org_name?: string | null
          scan_date?: string
          type: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          image?: string | null
          note?: string | null
          org_name?: string | null
          scan_date?: string
          type?: string
        }
        Relationships: []
      }
      polo_contracts: {
        Row: {
          approved_date: string | null
          attempt: number
          candidate_id: string
          created_at: string
          created_by: string | null
          expected_date: string | null
          id: string
          notes: string | null
          rejection_reason: string | null
          status: string
          submitted_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_date?: string | null
          attempt?: number
          candidate_id: string
          created_at?: string
          created_by?: string | null
          expected_date?: string | null
          id?: string
          notes?: string | null
          rejection_reason?: string | null
          status?: string
          submitted_date?: string | null
          updated_at?: string
        }
        Update: {
          approved_date?: string | null
          attempt?: number
          candidate_id?: string
          created_at?: string
          created_by?: string | null
          expected_date?: string | null
          id?: string
          notes?: string | null
          rejection_reason?: string | null
          status?: string
          submitted_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "polo_contracts_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: true
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      polo_events: {
        Row: {
          attempt_no: number
          batch_id: string | null
          corrected_worker_name: string | null
          created_at: string
          created_by: string | null
          event_date: string
          event_type: string
          fee_location: string | null
          id: string
          note: string | null
          org_name: string | null
          reference_code: string | null
          sponsor_name: string | null
          worker_id: string | null
          worker_name: string
        }
        ComputedFields: never
        Insert: {
          attempt_no?: number
          batch_id?: string | null
          corrected_worker_name?: string | null
          created_at?: string
          created_by?: string | null
          event_date?: string
          event_type: string
          fee_location?: string | null
          id?: string
          note?: string | null
          org_name?: string | null
          reference_code?: string | null
          sponsor_name?: string | null
          worker_id?: string | null
          worker_name: string
        }
        Update: {
          attempt_no?: number
          batch_id?: string | null
          corrected_worker_name?: string | null
          created_at?: string
          created_by?: string | null
          event_date?: string
          event_type?: string
          fee_location?: string | null
          id?: string
          note?: string | null
          org_name?: string | null
          reference_code?: string | null
          sponsor_name?: string | null
          worker_id?: string | null
          worker_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "polo_events_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "polo_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "polo_events_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      recruitment_requests: {
        Row: {
          agent_id: string | null
          amount: number | null
          auto_created: boolean
          candidate_id: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          flags: NonNullable<Json>
          id: string
          reason: string | null
          requested_by: string | null
          requested_by_user: string | null
          seen_by_requester: boolean
          settlement_status: string | null
          sponsor_id: string | null
          status: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          amount?: number | null
          auto_created?: boolean
          candidate_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          flags?: NonNullable<Json>
          id?: string
          reason?: string | null
          requested_by?: string | null
          requested_by_user?: string | null
          seen_by_requester?: boolean
          settlement_status?: string | null
          sponsor_id?: string | null
          status?: string
          type: string
          updated_at?: string
        }
        Update: {
          agent_id?: string | null
          amount?: number | null
          auto_created?: boolean
          candidate_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          flags?: NonNullable<Json>
          id?: string
          reason?: string | null
          requested_by?: string | null
          requested_by_user?: string | null
          seen_by_requester?: boolean
          settlement_status?: string | null
          sponsor_id?: string | null
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recruitment_requests_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recruitment_requests_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recruitment_requests_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "sponsors"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsors: {
        Row: {
          address: string | null
          created_at: string
          created_by: string | null
          full_name: string
          id: string
          name_key: string
          notes: string | null
          phone: string | null
          qid: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          created_by?: string | null
          full_name: string
          id?: string
          name_key: string
          notes?: string | null
          phone?: string | null
          qid?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          created_by?: string | null
          full_name?: string
          id?: string
          name_key?: string
          notes?: string | null
          phone?: string | null
          qid?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          attachment: string | null
          candidate: string | null
          candidate_id: string | null
          card_category: string | null
          classification: string | null
          company: string | null
          created_at: string
          created_by: string | null
          current_location: string | null
          date: string
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          driver: string | null
          expense_kind: string | null
          from_wallet: string
          id: string
          km_after: number | null
          km_before: number | null
          km_reading: number | null
          last_edited_by: string | null
          parent_txn_id: string | null
          passport: string | null
          payable_by: string | null
          payer_name: string | null
          payment_method: string | null
          plate_number: string | null
          purpose: string | null
          purpose_category: string | null
          reference_number: string | null
          settlement_status: string | null
          sponsor: string | null
          station: string | null
          status: string
          to_wallet: string
          type: string
          updated_at: string
          user_id: string
          vehicle: string | null
          voucher_number: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          attachment?: string | null
          candidate?: string | null
          candidate_id?: string | null
          card_category?: string | null
          classification?: string | null
          company?: string | null
          created_at?: string
          created_by?: string | null
          current_location?: string | null
          date: string
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          driver?: string | null
          expense_kind?: string | null
          from_wallet: string
          id?: string
          km_after?: number | null
          km_before?: number | null
          km_reading?: number | null
          last_edited_by?: string | null
          parent_txn_id?: string | null
          passport?: string | null
          payable_by?: string | null
          payer_name?: string | null
          payment_method?: string | null
          plate_number?: string | null
          purpose?: string | null
          purpose_category?: string | null
          reference_number?: string | null
          settlement_status?: string | null
          sponsor?: string | null
          station?: string | null
          status?: string
          to_wallet: string
          type: string
          updated_at?: string
          user_id?: string
          vehicle?: string | null
          voucher_number?: string | null
        }
        Update: {
          amount?: number
          attachment?: string | null
          candidate?: string | null
          candidate_id?: string | null
          card_category?: string | null
          classification?: string | null
          company?: string | null
          created_at?: string
          created_by?: string | null
          current_location?: string | null
          date?: string
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          driver?: string | null
          expense_kind?: string | null
          from_wallet?: string
          id?: string
          km_after?: number | null
          km_before?: number | null
          km_reading?: number | null
          last_edited_by?: string | null
          parent_txn_id?: string | null
          passport?: string | null
          payable_by?: string | null
          payer_name?: string | null
          payment_method?: string | null
          plate_number?: string | null
          purpose?: string | null
          purpose_category?: string | null
          reference_number?: string | null
          settlement_status?: string | null
          sponsor?: string | null
          station?: string | null
          status?: string
          to_wallet?: string
          type?: string
          updated_at?: string
          user_id?: string
          vehicle?: string | null
          voucher_number?: string | null
        }
        Relationships: []
      }
      wallet_targets: {
        Row: {
          amount: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
          wallet: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          wallet: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          wallet?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      correct_polo_worker_name: {
        Args: { p_event_ids: string[]; p_name: string }
        Returns: undefined
      }
      get_next_candidate_code: {
        Args: { p_agent_id: string; p_country_code: string }
        Returns: string
      }
      is_app_admin: { Args: { _uid: string }; Returns: boolean }
      is_app_member: { Args: { _uid: string }; Returns: boolean }
      sign_polo_bulk_item: {
        Args: {
          p_bulk_id: string
          p_date: string
          p_item_id: string
          p_proof: string
        }
        Returns: undefined
      }
      void_polo_bulk: {
        Args: {
          p_action: string
          p_bulk_id: string
          p_date: string
          p_reason: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
