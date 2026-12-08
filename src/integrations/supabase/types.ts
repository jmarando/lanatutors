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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          author_id: string | null
          author_name: string | null
          content: string
          created_at: string | null
          excerpt: string | null
          featured_image_url: string | null
          id: string
          published: boolean | null
          published_at: string | null
          slug: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          content: string
          created_at?: string | null
          excerpt?: string | null
          featured_image_url?: string | null
          id?: string
          published?: boolean | null
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          content?: string
          created_at?: string | null
          excerpt?: string | null
          featured_image_url?: string | null
          id?: string
          published?: boolean | null
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      bookings: {
        Row: {
          amount: number
          amount_original_currency: number | null
          availability_slot_id: string
          balance_due: number | null
          booking_group_id: string | null
          booking_source: string | null
          class_type: string | null
          classroom_id: string | null
          classroom_link: string | null
          created_at: string | null
          currency: string | null
          deposit_paid: number | null
          enrolment_id: string | null
          exchange_rate: number | null
          id: string
          meeting_link: string | null
          notes: string | null
          package_purchase_id: string | null
          payment_option: string | null
          status: string | null
          student_id: string
          student_profile_id: string | null
          subject: string
          tutor_id: string
          updated_at: string | null
          crm_ensure_enrolment: string | null
        }
        ComputedFields: "crm_ensure_enrolment"
        Insert: {
          amount: number
          amount_original_currency?: number | null
          availability_slot_id: string
          balance_due?: number | null
          booking_group_id?: string | null
          booking_source?: string | null
          class_type?: string | null
          classroom_id?: string | null
          classroom_link?: string | null
          created_at?: string | null
          currency?: string | null
          deposit_paid?: number | null
          enrolment_id?: string | null
          exchange_rate?: number | null
          id?: string
          meeting_link?: string | null
          notes?: string | null
          package_purchase_id?: string | null
          payment_option?: string | null
          status?: string | null
          student_id: string
          student_profile_id?: string | null
          subject: string
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          amount_original_currency?: number | null
          availability_slot_id?: string
          balance_due?: number | null
          booking_group_id?: string | null
          booking_source?: string | null
          class_type?: string | null
          classroom_id?: string | null
          classroom_link?: string | null
          created_at?: string | null
          currency?: string | null
          deposit_paid?: number | null
          enrolment_id?: string | null
          exchange_rate?: number | null
          id?: string
          meeting_link?: string | null
          notes?: string | null
          package_purchase_id?: string | null
          payment_option?: string | null
          status?: string | null
          student_id?: string
          student_profile_id?: string | null
          subject?: string
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_availability_slot_id_fkey"
            columns: ["availability_slot_id"]
            isOneToOne: false
            referencedRelation: "tutor_availability"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "crm_enrolment_balances"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "bookings_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_package_purchase_id_fkey"
            columns: ["package_purchase_id"]
            isOneToOne: false
            referencedRelation: "package_purchases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_student_profile_id_fkey"
            columns: ["student_profile_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      central_calendar_config: {
        Row: {
          google_email: string | null
          google_oauth_token: string | null
          google_refresh_token: string | null
          google_token_expires_at: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          google_email?: string | null
          google_oauth_token?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          google_email?: string | null
          google_oauth_token?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      communication_logs: {
        Row: {
          channel: string
          content: string | null
          created_at: string | null
          direction: string | null
          id: string
          metadata: Json | null
          parent_id: string | null
          related_booking_id: string | null
          related_consultation_id: string | null
          sent_by: string | null
          status: string | null
          student_id: string | null
          subject: string | null
          tutor_id: string | null
        }
        ComputedFields: never
        Insert: {
          channel: string
          content?: string | null
          created_at?: string | null
          direction?: string | null
          id?: string
          metadata?: Json | null
          parent_id?: string | null
          related_booking_id?: string | null
          related_consultation_id?: string | null
          sent_by?: string | null
          status?: string | null
          student_id?: string | null
          subject?: string | null
          tutor_id?: string | null
        }
        Update: {
          channel?: string
          content?: string | null
          created_at?: string | null
          direction?: string | null
          id?: string
          metadata?: Json | null
          parent_id?: string | null
          related_booking_id?: string | null
          related_consultation_id?: string | null
          sent_by?: string | null
          status?: string | null
          student_id?: string | null
          subject?: string | null
          tutor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_logs_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "public_tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_related_booking_id_fkey"
            columns: ["related_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_related_booking_id_fkey"
            columns: ["related_booking_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "communication_logs_related_consultation_id_fkey"
            columns: ["related_consultation_id"]
            isOneToOne: false
            referencedRelation: "consultation_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "public_tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "communication_logs_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_bookings: {
        Row: {
          additional_notes: string | null
          admin_notes: string | null
          booked_via: string | null
          budget_range: string | null
          consultation_date: string
          consultation_outcome: string | null
          consultation_time: string
          converted_at: string | null
          converted_to_customer: boolean | null
          created_at: string | null
          email: string | null
          family_id: string | null
          follow_up_sent_at: string | null
          follow_up_status: string | null
          grade_level: string
          id: string
          meeting_link: string | null
          next_action: string | null
          next_action_date: string | null
          parent_name: string
          phone_number: string
          preferred_mode: string
          recommended_subjects: string[] | null
          recommended_tutors: string[] | null
          specific_challenges: string | null
          status: string
          student_name: string
          subjects_interest: string[]
          updated_at: string | null
          urgency: string | null
          crm_record_assessment_booking: string | null
        }
        ComputedFields: "crm_record_assessment_booking"
        Insert: {
          additional_notes?: string | null
          admin_notes?: string | null
          booked_via?: string | null
          budget_range?: string | null
          consultation_date: string
          consultation_outcome?: string | null
          consultation_time: string
          converted_at?: string | null
          converted_to_customer?: boolean | null
          created_at?: string | null
          email?: string | null
          family_id?: string | null
          follow_up_sent_at?: string | null
          follow_up_status?: string | null
          grade_level: string
          id?: string
          meeting_link?: string | null
          next_action?: string | null
          next_action_date?: string | null
          parent_name: string
          phone_number: string
          preferred_mode: string
          recommended_subjects?: string[] | null
          recommended_tutors?: string[] | null
          specific_challenges?: string | null
          status?: string
          student_name: string
          subjects_interest: string[]
          updated_at?: string | null
          urgency?: string | null
        }
        Update: {
          additional_notes?: string | null
          admin_notes?: string | null
          booked_via?: string | null
          budget_range?: string | null
          consultation_date?: string
          consultation_outcome?: string | null
          consultation_time?: string
          converted_at?: string | null
          converted_to_customer?: boolean | null
          created_at?: string | null
          email?: string | null
          family_id?: string | null
          follow_up_sent_at?: string | null
          follow_up_status?: string | null
          grade_level?: string
          id?: string
          meeting_link?: string | null
          next_action?: string | null
          next_action_date?: string | null
          parent_name?: string
          phone_number?: string
          preferred_mode?: string
          recommended_subjects?: string[] | null
          recommended_tutors?: string[] | null
          specific_challenges?: string | null
          status?: string
          student_name?: string
          subjects_interest?: string[]
          updated_at?: string | null
          urgency?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consultation_bookings_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_notes: {
        Row: {
          consultation_id: string
          created_at: string
          created_by: string | null
          id: string
          note: string
        }
        ComputedFields: never
        Insert: {
          consultation_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          note: string
        }
        Update: {
          consultation_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_notes_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultation_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_notes: {
        Row: {
          contact_key: string
          contact_name: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          follow_up_date: string | null
          id: string
          note: string
          note_type: string
        }
        ComputedFields: never
        Insert: {
          contact_key: string
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          follow_up_date?: string | null
          id?: string
          note: string
          note_type?: string
        }
        Update: {
          contact_key?: string
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          follow_up_date?: string | null
          id?: string
          note?: string
          note_type?: string
        }
        Relationships: []
      }
      crm_settings: {
        Row: {
          default_owner_id: string | null
          id: boolean
          lessons_from: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          default_owner_id?: string | null
          id?: boolean
          lessons_from?: string
          updated_at?: string
        }
        Update: {
          default_owner_id?: string | null
          id?: boolean
          lessons_from?: string
          updated_at?: string
        }
        Relationships: []
      }
      curriculum_level_tier_assignments: {
        Row: {
          created_at: string
          curriculum: string
          id: string
          level: string
          tier_id: string
          tutor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curriculum: string
          id?: string
          level: string
          tier_id: string
          tutor_id: string
        }
        Update: {
          created_at?: string
          curriculum?: string
          id?: string
          level?: string
          tier_id?: string
          tutor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_level_tier_assignments_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "tutor_pricing_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_level_tier_assignments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "curriculum_level_tier_assignments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_level_tier_assignments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      email_suppressions: {
        Row: {
          created_at: string
          email: string
          id: string
          reason: string
          source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          reason?: string
          source?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          reason?: string
          source?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      enrolments: {
        Row: {
          created_at: string
          family_id: string
          id: string
          notes: string | null
          opening_tutor_paid_kes: number | null
          opening_tutor_pay_kes: number | null
          opening_tutor_reference: string | null
          rate_per_session: number | null
          status: string
          student_id: string | null
          student_name: string | null
          subject: string
          tutor_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_id: string
          id?: string
          notes?: string | null
          opening_tutor_paid_kes?: number | null
          opening_tutor_pay_kes?: number | null
          opening_tutor_reference?: string | null
          rate_per_session?: number | null
          status?: string
          student_id?: string | null
          student_name?: string | null
          subject: string
          tutor_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          family_id?: string
          id?: string
          notes?: string | null
          opening_tutor_paid_kes?: number | null
          opening_tutor_pay_kes?: number | null
          opening_tutor_reference?: string | null
          rate_per_session?: number | null
          status?: string
          student_id?: string | null
          student_name?: string | null
          subject?: string
          tutor_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrolments_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrolments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrolments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "enrolments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrolments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      exchange_rates: {
        Row: {
          base_currency: string
          id: string
          rate: number
          target_currency: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_currency?: string
          id?: string
          rate: number
          target_currency: string
          updated_at?: string | null
        }
        Update: {
          base_currency?: string
          id?: string
          rate?: number
          target_currency?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      expert_consultation_requests: {
        Row: {
          additional_notes: string | null
          assigned_expert_id: string | null
          created_at: string | null
          email: string
          grade_levels: string[]
          id: string
          number_of_children: number
          package_preferences: string | null
          parent_name: string
          phone_number: string
          preferred_contact_time: string | null
          scheduled_call_time: string | null
          status: string | null
          subjects_of_interest: string[]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          additional_notes?: string | null
          assigned_expert_id?: string | null
          created_at?: string | null
          email: string
          grade_levels: string[]
          id?: string
          number_of_children: number
          package_preferences?: string | null
          parent_name: string
          phone_number: string
          preferred_contact_time?: string | null
          scheduled_call_time?: string | null
          status?: string | null
          subjects_of_interest: string[]
          updated_at?: string | null
        }
        Update: {
          additional_notes?: string | null
          assigned_expert_id?: string | null
          created_at?: string | null
          email?: string
          grade_levels?: string[]
          id?: string
          number_of_children?: number
          package_preferences?: string | null
          parent_name?: string
          phone_number?: string
          preferred_contact_time?: string | null
          scheduled_call_time?: string | null
          status?: string | null
          subjects_of_interest?: string[]
          updated_at?: string | null
        }
        Relationships: []
      }
      families: {
        Row: {
          area: string | null
          created_at: string
          email: string | null
          id: string
          notes: string | null
          parent_name: string | null
          parent_profile_id: string | null
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          created_at?: string
          email?: string | null
          id?: string
          notes?: string | null
          parent_name?: string | null
          parent_profile_id?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          area?: string | null
          created_at?: string
          email?: string | null
          id?: string
          notes?: string | null
          parent_name?: string | null
          parent_profile_id?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "families_parent_profile_id_fkey"
            columns: ["parent_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "families_parent_profile_id_fkey"
            columns: ["parent_profile_id"]
            isOneToOne: false
            referencedRelation: "public_tutor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      general_learning_plan_requests: {
        Row: {
          account_type: string | null
          admin_notes: string | null
          assigned_tutor_id: string | null
          available_time_per_week: string | null
          challenges: string | null
          created_at: string | null
          curriculum: string | null
          desired_duration_weeks: number | null
          grade_level: string
          id: string
          last_exam_performance: string | null
          parent_email: string
          parent_id: string | null
          parent_name: string
          parent_phone: string | null
          preferred_sessions: number | null
          status: string | null
          student_name: string
          subjects: string[]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: string | null
          admin_notes?: string | null
          assigned_tutor_id?: string | null
          available_time_per_week?: string | null
          challenges?: string | null
          created_at?: string | null
          curriculum?: string | null
          desired_duration_weeks?: number | null
          grade_level: string
          id?: string
          last_exam_performance?: string | null
          parent_email: string
          parent_id?: string | null
          parent_name: string
          parent_phone?: string | null
          preferred_sessions?: number | null
          status?: string | null
          student_name: string
          subjects: string[]
          updated_at?: string | null
        }
        Update: {
          account_type?: string | null
          admin_notes?: string | null
          assigned_tutor_id?: string | null
          available_time_per_week?: string | null
          challenges?: string | null
          created_at?: string | null
          curriculum?: string | null
          desired_duration_weeks?: number | null
          grade_level?: string
          id?: string
          last_exam_performance?: string | null
          parent_email?: string
          parent_id?: string | null
          parent_name?: string
          parent_phone?: string | null
          preferred_sessions?: number | null
          status?: string | null
          student_name?: string
          subjects?: string[]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "general_learning_plan_requests_assigned_tutor_id_fkey"
            columns: ["assigned_tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "general_learning_plan_requests_assigned_tutor_id_fkey"
            columns: ["assigned_tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "general_learning_plan_requests_assigned_tutor_id_fkey"
            columns: ["assigned_tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      group_class_attendance: {
        Row: {
          attended: boolean | null
          created_at: string | null
          group_class_id: string
          id: string
          joined_at: string | null
          left_at: string | null
          notes: string | null
          session_date: string
          student_id: string
          tutor_id: string | null
        }
        ComputedFields: never
        Insert: {
          attended?: boolean | null
          created_at?: string | null
          group_class_id: string
          id?: string
          joined_at?: string | null
          left_at?: string | null
          notes?: string | null
          session_date: string
          student_id: string
          tutor_id?: string | null
        }
        Update: {
          attended?: boolean | null
          created_at?: string | null
          group_class_id?: string
          id?: string
          joined_at?: string | null
          left_at?: string | null
          notes?: string | null
          session_date?: string
          student_id?: string
          tutor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "group_class_attendance_group_class_id_fkey"
            columns: ["group_class_id"]
            isOneToOne: false
            referencedRelation: "group_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_class_attendance_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "group_class_attendance_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_class_attendance_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      group_class_enrollments: {
        Row: {
          amount_paid: number
          created_at: string | null
          enrollment_type: string | null
          expires_at: string | null
          group_class_id: string
          id: string
          payment_status: string | null
          sessions_attended: number | null
          starts_at: string
          status: string | null
          student_id: string
          student_profile_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid: number
          created_at?: string | null
          enrollment_type?: string | null
          expires_at?: string | null
          group_class_id: string
          id?: string
          payment_status?: string | null
          sessions_attended?: number | null
          starts_at: string
          status?: string | null
          student_id: string
          student_profile_id?: string | null
          updated_at?: string | null
        }
        Update: {
          amount_paid?: number
          created_at?: string | null
          enrollment_type?: string | null
          expires_at?: string | null
          group_class_id?: string
          id?: string
          payment_status?: string | null
          sessions_attended?: number | null
          starts_at?: string
          status?: string | null
          student_id?: string
          student_profile_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "group_class_enrollments_group_class_id_fkey"
            columns: ["group_class_id"]
            isOneToOne: false
            referencedRelation: "group_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_class_enrollments_student_profile_id_fkey"
            columns: ["student_profile_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      group_class_tutor_assignments: {
        Row: {
          assigned_days: string[] | null
          created_at: string | null
          group_class_id: string
          id: string
          is_primary: boolean | null
          status: string | null
          tutor_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_days?: string[] | null
          created_at?: string | null
          group_class_id: string
          id?: string
          is_primary?: boolean | null
          status?: string | null
          tutor_id: string
        }
        Update: {
          assigned_days?: string[] | null
          created_at?: string | null
          group_class_id?: string
          id?: string
          is_primary?: boolean | null
          status?: string | null
          tutor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_class_tutor_assignments_group_class_id_fkey"
            columns: ["group_class_id"]
            isOneToOne: false
            referencedRelation: "group_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_class_tutor_assignments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "group_class_tutor_assignments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_class_tutor_assignments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      group_classes: {
        Row: {
          classroom_id: string | null
          created_at: string | null
          current_enrollment: number | null
          curriculum: string
          day_of_week: string
          description: string | null
          end_time: string
          grade_level: string
          hourly_rate: number | null
          id: string
          max_students: number | null
          meeting_link: string | null
          start_time: string
          status: string | null
          subject: string
          timezone: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          classroom_id?: string | null
          created_at?: string | null
          current_enrollment?: number | null
          curriculum: string
          day_of_week: string
          description?: string | null
          end_time: string
          grade_level: string
          hourly_rate?: number | null
          id?: string
          max_students?: number | null
          meeting_link?: string | null
          start_time: string
          status?: string | null
          subject: string
          timezone?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          classroom_id?: string | null
          created_at?: string | null
          current_enrollment?: number | null
          curriculum?: string
          day_of_week?: string
          description?: string | null
          end_time?: string
          grade_level?: string
          hourly_rate?: number | null
          id?: string
          max_students?: number | null
          meeting_link?: string | null
          start_time?: string
          status?: string | null
          subject?: string
          timezone?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      holiday_packages: {
        Row: {
          candidate_levels: string[]
          created_at: string | null
          curriculum: string
          ends_at: string
          holiday_period: string
          id: string
          is_active: boolean | null
          starts_at: string
          updated_at: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          candidate_levels: string[]
          created_at?: string | null
          curriculum: string
          ends_at: string
          holiday_period: string
          id?: string
          is_active?: boolean | null
          starts_at: string
          updated_at?: string | null
          year: number
        }
        Update: {
          candidate_levels?: string[]
          created_at?: string | null
          curriculum?: string
          ends_at?: string
          holiday_period?: string
          id?: string
          is_active?: boolean | null
          starts_at?: string
          updated_at?: string | null
          year?: number
        }
        Relationships: []
      }
      intensive_classes: {
        Row: {
          created_at: string | null
          current_enrollment: number
          curriculum: string
          description: string | null
          focus_topics: string | null
          grade_levels: string[]
          id: string
          max_students: number
          meeting_link: string | null
          program_id: string
          session_topics: Json | null
          status: string
          subject: string
          time_slot: string
          tutor_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_enrollment?: number
          curriculum: string
          description?: string | null
          focus_topics?: string | null
          grade_levels: string[]
          id?: string
          max_students?: number
          meeting_link?: string | null
          program_id: string
          session_topics?: Json | null
          status?: string
          subject: string
          time_slot: string
          tutor_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          current_enrollment?: number
          curriculum?: string
          description?: string | null
          focus_topics?: string | null
          grade_levels?: string[]
          id?: string
          max_students?: number
          meeting_link?: string | null
          program_id?: string
          session_topics?: Json | null
          status?: string
          subject?: string
          time_slot?: string
          tutor_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intensive_classes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "intensive_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intensive_classes_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "intensive_classes_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intensive_classes_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      intensive_enrollments: {
        Row: {
          created_at: string | null
          enrolled_class_ids: string[]
          id: string
          payment_status: string
          pesapal_order_tracking_id: string | null
          program_id: string
          student_id: string
          student_profile_id: string | null
          total_amount: number
          total_subjects: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          enrolled_class_ids: string[]
          id?: string
          payment_status?: string
          pesapal_order_tracking_id?: string | null
          program_id: string
          student_id: string
          student_profile_id?: string | null
          total_amount: number
          total_subjects: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          enrolled_class_ids?: string[]
          id?: string
          payment_status?: string
          pesapal_order_tracking_id?: string | null
          program_id?: string
          student_id?: string
          student_profile_id?: string | null
          total_amount?: number
          total_subjects?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intensive_enrollments_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "intensive_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intensive_enrollments_student_profile_id_fkey"
            columns: ["student_profile_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      intensive_programs: {
        Row: {
          break_duration_minutes: number
          created_at: string | null
          description: string | null
          end_date: string
          id: string
          is_active: boolean
          name: string
          session_duration_minutes: number
          start_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          break_duration_minutes?: number
          created_at?: string | null
          description?: string | null
          end_date: string
          id?: string
          is_active?: boolean
          name: string
          session_duration_minutes?: number
          start_date: string
          updated_at?: string | null
        }
        Update: {
          break_duration_minutes?: number
          created_at?: string | null
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          name?: string
          session_duration_minutes?: number
          start_date?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      invoices: {
        Row: {
          amount_to_pay: number
          class_type: string | null
          created_at: string
          created_by: string | null
          currency: string
          data: NonNullable<Json>
          deposit_percentage: number | null
          description: string | null
          due_date: string | null
          id: string
          invoice_date: string
          invoice_number: string
          notes: string | null
          parent_email: string | null
          parent_name: string
          parent_phone: string | null
          payment_option: string
          source: string
          status: string
          student_name: string | null
          subject: string | null
          total_amount: number
          tutor_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_to_pay?: number
          class_type?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          data?: NonNullable<Json>
          deposit_percentage?: number | null
          description?: string | null
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number: string
          notes?: string | null
          parent_email?: string | null
          parent_name: string
          parent_phone?: string | null
          payment_option?: string
          source?: string
          status?: string
          student_name?: string | null
          subject?: string | null
          total_amount?: number
          tutor_name?: string | null
          updated_at?: string
        }
        Update: {
          amount_to_pay?: number
          class_type?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          data?: NonNullable<Json>
          deposit_percentage?: number | null
          description?: string | null
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string
          notes?: string | null
          parent_email?: string | null
          parent_name?: string
          parent_phone?: string | null
          payment_option?: string
          source?: string
          status?: string
          student_name?: string | null
          subject?: string | null
          total_amount?: number
          tutor_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lana_knowledge: {
        Row: {
          active: boolean
          added_by: string | null
          canonical_answer: string
          created_at: string
          id: string
          question_pattern: string
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          added_by?: string | null
          canonical_answer: string
          created_at?: string
          id?: string
          question_pattern: string
          tags?: string[]
          updated_at?: string
        }
        Update: {
          active?: boolean
          added_by?: string | null
          canonical_answer?: string
          created_at?: string
          id?: string
          question_pattern?: string
          tags?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lana_knowledge_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lana_knowledge_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "public_tutor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_activities: {
        Row: {
          body: string | null
          created_at: string
          created_by: string | null
          family_id: string
          id: string
          kind: string
          lead_id: string | null
          meta: NonNullable<Json>
          occurred_at: string
          source_id: string | null
          source_table: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          family_id: string
          id?: string
          kind?: string
          lead_id?: string | null
          meta?: NonNullable<Json>
          occurred_at?: string
          source_id?: string | null
          source_table?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          family_id?: string
          id?: string
          kind?: string
          lead_id?: string | null
          meta?: NonNullable<Json>
          occurred_at?: string
          source_id?: string | null
          source_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_activities_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_activities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          assessment_at: string | null
          assessment_outcome: string | null
          budget: string | null
          channel: string
          created_at: string
          curriculum: string | null
          family_id: string
          grade_level: string | null
          id: string
          last_activity_at: string
          lost_at: string | null
          lost_reason: string | null
          mode: string | null
          needs_reply: boolean
          next_step: string | null
          next_step_at: string | null
          next_step_owner_id: string | null
          owner_id: string | null
          quoted_package: string | null
          quoted_rate_kes: number | null
          recommended_tutor_id: string | null
          source_id: string | null
          source_table: string | null
          stage: string
          student_name: string | null
          subjects: string[]
          updated_at: string
          urgency: string | null
          won_at: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_at?: string | null
          assessment_outcome?: string | null
          budget?: string | null
          channel?: string
          created_at?: string
          curriculum?: string | null
          family_id: string
          grade_level?: string | null
          id?: string
          last_activity_at?: string
          lost_at?: string | null
          lost_reason?: string | null
          mode?: string | null
          needs_reply?: boolean
          next_step?: string | null
          next_step_at?: string | null
          next_step_owner_id?: string | null
          owner_id?: string | null
          quoted_package?: string | null
          quoted_rate_kes?: number | null
          recommended_tutor_id?: string | null
          source_id?: string | null
          source_table?: string | null
          stage?: string
          student_name?: string | null
          subjects?: string[]
          updated_at?: string
          urgency?: string | null
          won_at?: string | null
        }
        Update: {
          assessment_at?: string | null
          assessment_outcome?: string | null
          budget?: string | null
          channel?: string
          created_at?: string
          curriculum?: string | null
          family_id?: string
          grade_level?: string | null
          id?: string
          last_activity_at?: string
          lost_at?: string | null
          lost_reason?: string | null
          mode?: string | null
          needs_reply?: boolean
          next_step?: string | null
          next_step_at?: string | null
          next_step_owner_id?: string | null
          owner_id?: string | null
          quoted_package?: string | null
          quoted_rate_kes?: number | null
          recommended_tutor_id?: string | null
          source_id?: string | null
          source_table?: string | null
          stage?: string
          student_name?: string | null
          subjects?: string[]
          updated_at?: string
          urgency?: string | null
          won_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_recommended_tutor_id_fkey"
            columns: ["recommended_tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "leads_recommended_tutor_id_fkey"
            columns: ["recommended_tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_recommended_tutor_id_fkey"
            columns: ["recommended_tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_plans: {
        Row: {
          created_at: string | null
          deposit_percentage: number | null
          discount_applied: number | null
          expires_at: string | null
          id: string
          inquiry_id: string | null
          notes: string | null
          share_token: string | null
          status: string | null
          student_id: string | null
          subjects: NonNullable<Json>
          title: string
          total_price: number
          total_sessions: number
          tutor_id: string
          updated_at: string | null
          url_slug: string | null
          validity_days: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          deposit_percentage?: number | null
          discount_applied?: number | null
          expires_at?: string | null
          id?: string
          inquiry_id?: string | null
          notes?: string | null
          share_token?: string | null
          status?: string | null
          student_id?: string | null
          subjects?: NonNullable<Json>
          title: string
          total_price: number
          total_sessions: number
          tutor_id: string
          updated_at?: string | null
          url_slug?: string | null
          validity_days?: number | null
        }
        Update: {
          created_at?: string | null
          deposit_percentage?: number | null
          discount_applied?: number | null
          expires_at?: string | null
          id?: string
          inquiry_id?: string | null
          notes?: string | null
          share_token?: string | null
          status?: string | null
          student_id?: string | null
          subjects?: NonNullable<Json>
          title?: string
          total_price?: number
          total_sessions?: number
          tutor_id?: string
          updated_at?: string | null
          url_slug?: string | null
          validity_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_plans_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "tutor_inquiries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_plans_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "learning_plans_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_plans_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_reports: {
        Row: {
          attendance: string
          booking_id: string
          confirmed_at: string
          confirmed_by: string | null
          covered: string | null
          created_at: string
          engagement: number | null
          enrolment_id: string | null
          homework: string | null
          id: string
          pack_id: string | null
          tutor_pay_kes: number | null
        }
        ComputedFields: never
        Insert: {
          attendance: string
          booking_id: string
          confirmed_at?: string
          confirmed_by?: string | null
          covered?: string | null
          created_at?: string
          engagement?: number | null
          enrolment_id?: string | null
          homework?: string | null
          id?: string
          pack_id?: string | null
          tutor_pay_kes?: number | null
        }
        Update: {
          attendance?: string
          booking_id?: string
          confirmed_at?: string
          confirmed_by?: string | null
          covered?: string | null
          created_at?: string
          engagement?: number | null
          enrolment_id?: string | null
          homework?: string | null
          id?: string
          pack_id?: string | null
          tutor_pay_kes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lesson_reports_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_reports_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "crm_lessons"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "lesson_reports_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "crm_enrolment_balances"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "lesson_reports_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_reports_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "session_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      package_offers: {
        Row: {
          created_at: string | null
          curriculum: string[] | null
          description: string | null
          discount_percentage: number | null
          exam_type: string | null
          id: string
          is_active: boolean | null
          is_featured: boolean | null
          max_students: number | null
          name: string
          package_type: Database["public"]["Enums"]["package_type"] | null
          session_count: number
          subjects: string[] | null
          total_price: number
          tutor_id: string
          updated_at: string | null
          validity_days: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          curriculum?: string[] | null
          description?: string | null
          discount_percentage?: number | null
          exam_type?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          max_students?: number | null
          name: string
          package_type?: Database["public"]["Enums"]["package_type"] | null
          session_count: number
          subjects?: string[] | null
          total_price: number
          tutor_id: string
          updated_at?: string | null
          validity_days?: number | null
        }
        Update: {
          created_at?: string | null
          curriculum?: string[] | null
          description?: string | null
          discount_percentage?: number | null
          exam_type?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          max_students?: number | null
          name?: string
          package_type?: Database["public"]["Enums"]["package_type"] | null
          session_count?: number
          subjects?: string[] | null
          total_price?: number
          tutor_id?: string
          updated_at?: string | null
          validity_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "package_offers_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "package_offers_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_offers_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      package_purchases: {
        Row: {
          amount_original_currency: number | null
          amount_paid: number | null
          created_at: string | null
          currency: string | null
          exchange_rate: number | null
          expires_at: string | null
          id: string
          metadata: Json | null
          package_offer_id: string | null
          payment_status: string | null
          sessions_remaining: number
          sessions_used: number | null
          student_id: string
          student_profile_id: string | null
          total_amount: number
          total_sessions: number
          tutor_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_original_currency?: number | null
          amount_paid?: number | null
          created_at?: string | null
          currency?: string | null
          exchange_rate?: number | null
          expires_at?: string | null
          id?: string
          metadata?: Json | null
          package_offer_id?: string | null
          payment_status?: string | null
          sessions_remaining: number
          sessions_used?: number | null
          student_id: string
          student_profile_id?: string | null
          total_amount: number
          total_sessions: number
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          amount_original_currency?: number | null
          amount_paid?: number | null
          created_at?: string | null
          currency?: string | null
          exchange_rate?: number | null
          expires_at?: string | null
          id?: string
          metadata?: Json | null
          package_offer_id?: string | null
          payment_status?: string | null
          sessions_remaining?: number
          sessions_used?: number | null
          student_id?: string
          student_profile_id?: string | null
          total_amount?: number
          total_sessions?: number
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_purchases_package_offer_id_fkey"
            columns: ["package_offer_id"]
            isOneToOne: false
            referencedRelation: "package_offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_purchases_student_profile_id_fkey"
            columns: ["student_profile_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_purchases_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "package_purchases_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_purchases_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      package_recommendations: {
        Row: {
          assessment_id: string | null
          consultation_booking_id: string | null
          created_at: string | null
          id: string
          reasoning: string | null
          recommended_packages: NonNullable<Json>
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          consultation_booking_id?: string | null
          created_at?: string | null
          id?: string
          reasoning?: string | null
          recommended_packages?: NonNullable<Json>
          updated_at?: string | null
        }
        Update: {
          assessment_id?: string | null
          consultation_booking_id?: string | null
          created_at?: string | null
          id?: string
          reasoning?: string | null
          recommended_packages?: NonNullable<Json>
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_recommendations_consultation_booking_id_fkey"
            columns: ["consultation_booking_id"]
            isOneToOne: false
            referencedRelation: "consultation_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      package_subject_allocations: {
        Row: {
          created_at: string | null
          id: string
          package_purchase_id: string
          sessions_allocated: number
          sessions_remaining: number
          sessions_used: number
          status: string
          subject: string
          tutor_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          package_purchase_id: string
          sessions_allocated: number
          sessions_remaining: number
          sessions_used?: number
          status?: string
          subject: string
          tutor_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          package_purchase_id?: string
          sessions_allocated?: number
          sessions_remaining?: number
          sessions_used?: number
          status?: string
          subject?: string
          tutor_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_subject_allocations_package_purchase_id_fkey"
            columns: ["package_purchase_id"]
            isOneToOne: false
            referencedRelation: "package_purchases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_subject_allocations_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "package_subject_allocations_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_subject_allocations_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          amount_original_currency: number | null
          created_at: string | null
          currency: string | null
          exchange_rate: number | null
          id: string
          payment_type: string
          pesapal_confirmation_code: string | null
          pesapal_merchant_reference: string | null
          pesapal_order_tracking_id: string | null
          pesapal_payment_method: string | null
          phone_number: string
          redirect_url: string | null
          reference_id: string | null
          status: Database["public"]["Enums"]["payment_status"] | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_original_currency?: number | null
          created_at?: string | null
          currency?: string | null
          exchange_rate?: number | null
          id?: string
          payment_type: string
          pesapal_confirmation_code?: string | null
          pesapal_merchant_reference?: string | null
          pesapal_order_tracking_id?: string | null
          pesapal_payment_method?: string | null
          phone_number: string
          redirect_url?: string | null
          reference_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          amount_original_currency?: number | null
          created_at?: string | null
          currency?: string | null
          exchange_rate?: number | null
          id?: string
          payment_type?: string
          pesapal_confirmation_code?: string | null
          pesapal_merchant_reference?: string | null
          pesapal_order_tracking_id?: string | null
          pesapal_payment_method?: string | null
          phone_number?: string
          redirect_url?: string | null
          reference_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          created_at: string
          deposit_percentage: number
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deposit_percentage?: number
          id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deposit_percentage?: number
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_type: string | null
          age: number | null
          avatar_url: string | null
          created_at: string | null
          curriculum: string | null
          full_name: string | null
          grade_level: string | null
          id: string
          learning_goals: string | null
          must_reset_password: boolean
          phone_number: string | null
          preferred_currency: string | null
          preferred_learning_style: string | null
          subjects_struggling: string[] | null
          timezone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: string | null
          age?: number | null
          avatar_url?: string | null
          created_at?: string | null
          curriculum?: string | null
          full_name?: string | null
          grade_level?: string | null
          id: string
          learning_goals?: string | null
          must_reset_password?: boolean
          phone_number?: string | null
          preferred_currency?: string | null
          preferred_learning_style?: string | null
          subjects_struggling?: string[] | null
          timezone?: string | null
          updated_at?: string | null
        }
        Update: {
          account_type?: string | null
          age?: number | null
          avatar_url?: string | null
          created_at?: string | null
          curriculum?: string | null
          full_name?: string | null
          grade_level?: string | null
          id?: string
          learning_goals?: string | null
          must_reset_password?: boolean
          phone_number?: string | null
          preferred_currency?: string | null
          preferred_learning_style?: string | null
          subjects_struggling?: string[] | null
          timezone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      rate_card: {
        Row: {
          created_at: string
          curriculum_band: string
          default_rate_kes: number
          id: string
          level_band: string
          max_rate_kes: number
          min_rate_kes: number
          notes: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curriculum_band: string
          default_rate_kes: number
          id?: string
          level_band: string
          max_rate_kes: number
          min_rate_kes: number
          notes?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          curriculum_band?: string
          default_rate_kes?: number
          id?: string
          level_band?: string
          max_rate_kes?: number
          min_rate_kes?: number
          notes?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      recording_purchases: {
        Row: {
          amount: number | null
          class_id: string
          id: string
          purchased_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          class_id: string
          id?: string
          purchased_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number | null
          class_id?: string
          id?: string
          purchased_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      recording_subscriptions: {
        Row: {
          amount: number | null
          created_at: string | null
          end_date: string | null
          id: string
          start_date: string | null
          status: Database["public"]["Enums"]["subscription_status"] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          start_date?: string | null
          status?: Database["public"]["Enums"]["subscription_status"] | null
          user_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          start_date?: string | null
          status?: Database["public"]["Enums"]["subscription_status"] | null
          user_id?: string
        }
        Relationships: []
      }
      school_announcements: {
        Row: {
          author_id: string | null
          category: string
          content: string
          created_at: string
          id: string
          published: boolean
          school_id: string
          target_class: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category?: string
          content: string
          created_at?: string
          id?: string
          published?: boolean
          school_id: string
          target_class?: string | null
          title: string
        }
        Update: {
          author_id?: string | null
          category?: string
          content?: string
          created_at?: string
          id?: string
          published?: boolean
          school_id?: string
          target_class?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_announcements_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_announcements_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_events: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          event_date: string
          event_time: string | null
          id: string
          location: string | null
          school_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          event_date: string
          event_time?: string | null
          id?: string
          location?: string | null
          school_id: string
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          event_date?: string
          event_time?: string | null
          id?: string
          location?: string | null
          school_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_homework: {
        Row: {
          class_name: string
          created_at: string
          description: string | null
          due_date: string
          id: string
          school_id: string
          subject: string
          teacher_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          class_name: string
          created_at?: string
          description?: string | null
          due_date: string
          id?: string
          school_id: string
          subject: string
          teacher_id?: string | null
          title: string
        }
        Update: {
          class_name?: string
          created_at?: string
          description?: string | null
          due_date?: string
          id?: string
          school_id?: string
          subject?: string
          teacher_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_homework_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_homework_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
        ]
      }
      school_members: {
        Row: {
          class_name: string | null
          created_at: string
          full_name: string
          id: string
          role: string
          school_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          class_name?: string | null
          created_at?: string
          full_name: string
          id?: string
          role: string
          school_id: string
          user_id: string
        }
        Update: {
          class_name?: string | null
          created_at?: string
          full_name?: string
          id?: string
          role?: string
          school_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_members_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_parent_bookings: {
        Row: {
          created_at: string
          id: string
          parent_member_id: string
          reason: string | null
          school_id: string
          slot_id: string
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          parent_member_id: string
          reason?: string | null
          school_id: string
          slot_id: string
          status?: string
          student_id: string
        }
        Update: {
          created_at?: string
          id?: string
          parent_member_id?: string
          reason?: string | null
          school_id?: string
          slot_id?: string
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_parent_bookings_parent_member_id_fkey"
            columns: ["parent_member_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_parent_bookings_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_parent_bookings_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "school_teacher_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_parent_bookings_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "school_students"
            referencedColumns: ["id"]
          },
        ]
      }
      school_results: {
        Row: {
          created_at: string
          grade: string | null
          id: string
          max_score: number
          school_id: string
          school_student_id: string
          score: number
          subject: string
          teacher_comments: string | null
          teacher_id: string | null
          term: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grade?: string | null
          id?: string
          max_score?: number
          school_id: string
          school_student_id: string
          score: number
          subject: string
          teacher_comments?: string | null
          teacher_id?: string | null
          term: string
          year: number
        }
        Update: {
          created_at?: string
          grade?: string | null
          id?: string
          max_score?: number
          school_id?: string
          school_student_id?: string
          score?: number
          subject?: string
          teacher_comments?: string | null
          teacher_id?: string | null
          term?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "school_results_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_results_school_student_id_fkey"
            columns: ["school_student_id"]
            isOneToOne: false
            referencedRelation: "school_students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_results_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
        ]
      }
      school_students: {
        Row: {
          class_name: string
          created_at: string
          grade_level: string
          id: string
          parent_member_id: string | null
          school_id: string
          student_name: string
        }
        ComputedFields: never
        Insert: {
          class_name: string
          created_at?: string
          grade_level: string
          id?: string
          parent_member_id?: string | null
          school_id: string
          student_name: string
        }
        Update: {
          class_name?: string
          created_at?: string
          grade_level?: string
          id?: string
          parent_member_id?: string | null
          school_id?: string
          student_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_students_parent_member_id_fkey"
            columns: ["parent_member_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_students_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_teacher_slots: {
        Row: {
          created_at: string
          end_time: string
          id: string
          is_booked: boolean
          school_id: string
          slot_date: string
          start_time: string
          teacher_member_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_time: string
          id?: string
          is_booked?: boolean
          school_id: string
          slot_date: string
          start_time: string
          teacher_member_id: string
        }
        Update: {
          created_at?: string
          end_time?: string
          id?: string
          is_booked?: boolean
          school_id?: string
          slot_date?: string
          start_time?: string
          teacher_member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_teacher_slots_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_teacher_slots_teacher_member_id_fkey"
            columns: ["teacher_member_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          created_at: string
          id: string
          logo_url: string | null
          name: string
          primary_color: string | null
          secondary_color: string | null
          slug: string
          tagline: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          primary_color?: string | null
          secondary_color?: string | null
          slug: string
          tagline?: string | null
          website?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          slug?: string
          tagline?: string | null
          website?: string | null
        }
        Relationships: []
      }
      session_packs: {
        Row: {
          amount_kes: number
          created_at: string
          created_by: string | null
          enrolment_id: string
          id: string
          notes: string | null
          paid_on: string | null
          rate_per_session: number
          reference: string | null
          sessions_bought: number
          sessions_used: number
        }
        ComputedFields: never
        Insert: {
          amount_kes: number
          created_at?: string
          created_by?: string | null
          enrolment_id: string
          id?: string
          notes?: string | null
          paid_on?: string | null
          rate_per_session: number
          reference?: string | null
          sessions_bought: number
          sessions_used?: number
        }
        Update: {
          amount_kes?: number
          created_at?: string
          created_by?: string | null
          enrolment_id?: string
          id?: string
          notes?: string | null
          paid_on?: string | null
          rate_per_session?: number
          reference?: string | null
          sessions_bought?: number
          sessions_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "session_packs_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "crm_enrolment_balances"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "session_packs_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "enrolments"
            referencedColumns: ["id"]
          },
        ]
      }
      student_notes: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          note: string
          note_type: string | null
          parent_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          note: string
          note_type?: string | null
          parent_id: string
          student_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          note?: string
          note_type?: string | null
          parent_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_notes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_progress: {
        Row: {
          created_at: string | null
          id: string
          last_updated: string | null
          notes: string | null
          progress_percentage: number
          student_id: string
          subject: string
          total_sessions: number | null
          tutor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          last_updated?: string | null
          notes?: string | null
          progress_percentage?: number
          student_id: string
          subject: string
          total_sessions?: number | null
          tutor_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_updated?: string | null
          notes?: string | null
          progress_percentage?: number
          student_id?: string
          subject?: string
          total_sessions?: number | null
          tutor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "public_tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_progress_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_progress_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "public_tutor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          admin_notes: string | null
          age: number | null
          avatar_url: string | null
          created_at: string | null
          curriculum: string
          email: string | null
          full_name: string
          grade_level: string
          id: string
          learning_goals: string | null
          parent_id: string
          subjects_of_interest: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          age?: number | null
          avatar_url?: string | null
          created_at?: string | null
          curriculum: string
          email?: string | null
          full_name: string
          grade_level: string
          id?: string
          learning_goals?: string | null
          parent_id: string
          subjects_of_interest?: string[] | null
          updated_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          age?: number | null
          avatar_url?: string | null
          created_at?: string | null
          curriculum?: string
          email?: string | null
          full_name?: string
          grade_level?: string
          id?: string
          learning_goals?: string | null
          parent_id?: string
          subjects_of_interest?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tutor_applications: {
        Row: {
          admin_notes: string | null
          agreed_to_terms: boolean
          cambridge_qualification: string | null
          created_at: string
          current_school: string
          cv_url: string | null
          email: string
          full_name: string
          id: string
          interview_meet_link: string | null
          interview_notes: string | null
          interview_scheduled_at: string | null
          phone_number: string
          status: string
          subjects: string[] | null
          teaching_level: string | null
          tsc_number: string | null
          updated_at: string
          user_id: string | null
          years_of_experience: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          agreed_to_terms?: boolean
          cambridge_qualification?: string | null
          created_at?: string
          current_school: string
          cv_url?: string | null
          email: string
          full_name: string
          id?: string
          interview_meet_link?: string | null
          interview_notes?: string | null
          interview_scheduled_at?: string | null
          phone_number: string
          status?: string
          subjects?: string[] | null
          teaching_level?: string | null
          tsc_number?: string | null
          updated_at?: string
          user_id?: string | null
          years_of_experience: number
        }
        Update: {
          admin_notes?: string | null
          agreed_to_terms?: boolean
          cambridge_qualification?: string | null
          created_at?: string
          current_school?: string
          cv_url?: string | null
          email?: string
          full_name?: string
          id?: string
          interview_meet_link?: string | null
          interview_notes?: string | null
          interview_scheduled_at?: string | null
          phone_number?: string
          status?: string
          subjects?: string[] | null
          teaching_level?: string | null
          tsc_number?: string | null
          updated_at?: string
          user_id?: string | null
          years_of_experience?: number
        }
        Relationships: []
      }
      tutor_availability: {
        Row: {
          created_at: string | null
          end_time: string
          id: string
          is_booked: boolean | null
          slot_type: string | null
          start_time: string
          tutor_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          end_time: string
          id?: string
          is_booked?: boolean | null
          slot_type?: string | null
          start_time: string
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          end_time?: string
          id?: string
          is_booked?: boolean | null
          slot_type?: string | null
          start_time?: string
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      tutor_calendar_credentials: {
        Row: {
          created_at: string
          google_calendar_email: string | null
          google_oauth_token: string | null
          google_refresh_token: string | null
          google_token_expires_at: string | null
          tutor_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          google_calendar_email?: string | null
          google_oauth_token?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          tutor_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          google_calendar_email?: string | null
          google_oauth_token?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          tutor_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutor_calendar_credentials_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: true
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "tutor_calendar_credentials_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: true
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutor_calendar_credentials_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: true
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_inquiries: {
        Row: {
          available_time_per_week: string | null
          created_at: string | null
          current_challenges: string | null
          curriculum: string | null
          desired_duration_weeks: number | null
          grade_level: string
          id: string
          parent_email: string
          parent_id: string | null
          parent_name: string
          parent_phone: string | null
          preferred_contact: string | null
          preferred_sessions: number | null
          status: string | null
          student_name: string
          subjects_needed: string[]
          tutor_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          available_time_per_week?: string | null
          created_at?: string | null
          current_challenges?: string | null
          curriculum?: string | null
          desired_duration_weeks?: number | null
          grade_level: string
          id?: string
          parent_email: string
          parent_id?: string | null
          parent_name: string
          parent_phone?: string | null
          preferred_contact?: string | null
          preferred_sessions?: number | null
          status?: string | null
          student_name: string
          subjects_needed: string[]
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          available_time_per_week?: string | null
          created_at?: string | null
          current_challenges?: string | null
          curriculum?: string | null
          desired_duration_weeks?: number | null
          grade_level?: string
          id?: string
          parent_email?: string
          parent_id?: string | null
          parent_name?: string
          parent_phone?: string | null
          preferred_contact?: string | null
          preferred_sessions?: number | null
          status?: string | null
          student_name?: string
          subjects_needed?: string[]
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tutor_inquiries_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "tutor_inquiries_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutor_inquiries_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_pricing_tiers: {
        Row: {
          created_at: string
          id: string
          online_hourly_rate: number
          tier_name: string
          tutor_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          online_hourly_rate: number
          tier_name: string
          tutor_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          online_hourly_rate?: number
          tier_name?: string
          tutor_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutor_pricing_tiers_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "tutor_pricing_tiers_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutor_pricing_tiers_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_profiles: {
        Row: {
          availability: string | null
          bio: string | null
          calendar_sync_enabled: boolean | null
          created_at: string | null
          current_institution: string | null
          curriculum: string[] | null
          diaspora_friendly: boolean | null
          display_institution: boolean | null
          education: Json | null
          email: string | null
          experience_years: number | null
          gender: string | null
          google_calendar_connected: boolean | null
          graduation_year: number | null
          hourly_rate: number | null
          id: string
          institution_years: number | null
          is_listed: boolean
          profile_slug: string | null
          qualifications: string[] | null
          rating: number | null
          referees: Json | null
          services_offered: string[] | null
          specializations: string | null
          subjects: string[]
          teaching_experience: Json | null
          teaching_levels: string[] | null
          teaching_location: string | null
          teaching_mode: string[] | null
          total_reviews: number | null
          tutoring_experience: string | null
          updated_at: string | null
          user_id: string
          verified: boolean | null
          why_students_love: string[] | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          bio?: string | null
          calendar_sync_enabled?: boolean | null
          created_at?: string | null
          current_institution?: string | null
          curriculum?: string[] | null
          diaspora_friendly?: boolean | null
          display_institution?: boolean | null
          education?: Json | null
          email?: string | null
          experience_years?: number | null
          gender?: string | null
          google_calendar_connected?: boolean | null
          graduation_year?: number | null
          hourly_rate?: number | null
          id?: string
          institution_years?: number | null
          is_listed?: boolean
          profile_slug?: string | null
          qualifications?: string[] | null
          rating?: number | null
          referees?: Json | null
          services_offered?: string[] | null
          specializations?: string | null
          subjects: string[]
          teaching_experience?: Json | null
          teaching_levels?: string[] | null
          teaching_location?: string | null
          teaching_mode?: string[] | null
          total_reviews?: number | null
          tutoring_experience?: string | null
          updated_at?: string | null
          user_id: string
          verified?: boolean | null
          why_students_love?: string[] | null
        }
        Update: {
          availability?: string | null
          bio?: string | null
          calendar_sync_enabled?: boolean | null
          created_at?: string | null
          current_institution?: string | null
          curriculum?: string[] | null
          diaspora_friendly?: boolean | null
          display_institution?: boolean | null
          education?: Json | null
          email?: string | null
          experience_years?: number | null
          gender?: string | null
          google_calendar_connected?: boolean | null
          graduation_year?: number | null
          hourly_rate?: number | null
          id?: string
          institution_years?: number | null
          is_listed?: boolean
          profile_slug?: string | null
          qualifications?: string[] | null
          rating?: number | null
          referees?: Json | null
          services_offered?: string[] | null
          specializations?: string | null
          subjects?: string[]
          teaching_experience?: Json | null
          teaching_levels?: string[] | null
          teaching_location?: string | null
          teaching_mode?: string[] | null
          total_reviews?: number | null
          tutoring_experience?: string | null
          updated_at?: string | null
          user_id?: string
          verified?: boolean | null
          why_students_love?: string[] | null
        }
        Relationships: []
      }
      tutor_reviews: {
        Row: {
          booking_id: string | null
          comment: string | null
          created_at: string | null
          id: string
          is_approved: boolean | null
          is_moderated: boolean | null
          moderation_notes: string | null
          rating: number
          student_id: string
          tutor_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_moderated?: boolean | null
          moderation_notes?: string | null
          rating: number
          student_id: string
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          booking_id?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_moderated?: boolean | null
          moderation_notes?: string | null
          rating?: number
          student_id?: string
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tutor_reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutor_reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "tutor_reviews_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "tutor_reviews_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutor_reviews_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_conversations: {
        Row: {
          created_at: string
          escalated: boolean
          escalated_at: string | null
          family_id: string | null
          last_message_at: string
          messages: NonNullable<Json>
          parent_id: string | null
          phone_number: string
          profile_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          escalated?: boolean
          escalated_at?: string | null
          family_id?: string | null
          last_message_at?: string
          messages?: NonNullable<Json>
          parent_id?: string | null
          phone_number: string
          profile_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          escalated?: boolean
          escalated_at?: string | null
          family_id?: string | null
          last_message_at?: string
          messages?: NonNullable<Json>
          parent_id?: string | null
          phone_number?: string
          profile_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_conversations_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_suppressions: {
        Row: {
          created_at: string
          phone_number: string
          reason: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          phone_number: string
          reason?: string
          source?: string | null
        }
        Update: {
          created_at?: string
          phone_number?: string
          reason?: string
          source?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      crm_enrolment_balances: {
        Row: {
          amount_paid: number | null
          balance: number | null
          enrolment_id: string | null
          family_id: string | null
          family_name: string | null
          family_phone: string | null
          last_lesson_at: string | null
          packs: number | null
          rate_per_session: number | null
          sessions_bought: number | null
          sessions_left: number | null
          sessions_used: number | null
          status: string | null
          student_name: string | null
          subject: string | null
          tutor_id: string | null
          tutor_name: string | null
          unpriced_lessons: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "enrolments_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrolments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "crm_lessons"
            referencedColumns: ["tutor_profile_id"]
          },
          {
            foreignKeyName: "enrolments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrolments_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutor_profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_lessons: {
        Row: {
          attendance: string | null
          booking_id: string | null
          booking_status: string | null
          class_type: string | null
          confirmed_at: string | null
          covered: string | null
          ends_at: string | null
          engagement: number | null
          enrolment_id: string | null
          family_id: string | null
          family_name: string | null
          family_phone: string | null
          homework: string | null
          pack_id: string | null
          report_id: string | null
          starts_at: string | null
          student_name: string | null
          subject: string | null
          tracked: boolean | null
          tutor_name: string | null
          tutor_pay_kes: number | null
          tutor_profile_id: string | null
          tutor_user_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "bookings_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "crm_enrolment_balances"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "bookings_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrolments_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_reports_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "session_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      public_tutor_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          curriculum: string | null
          full_name: string | null
          id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      tutor_profiles_public: {
        Row: {
          availability: string | null
          bio: string | null
          created_at: string | null
          current_institution: string | null
          curriculum: string[] | null
          diaspora_friendly: boolean | null
          display_institution: boolean | null
          education: Json | null
          experience_years: number | null
          gender: string | null
          graduation_year: number | null
          hourly_rate: number | null
          id: string | null
          institution_years: number | null
          profile_slug: string | null
          qualifications: string[] | null
          rating: number | null
          services_offered: string[] | null
          specializations: string | null
          subjects: string[] | null
          teaching_experience: Json | null
          teaching_levels: string[] | null
          teaching_location: string | null
          teaching_mode: string[] | null
          total_reviews: number | null
          tutoring_experience: string | null
          user_id: string | null
          verified: boolean | null
          why_students_love: string[] | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          bio?: string | null
          created_at?: string | null
          current_institution?: string | null
          curriculum?: string[] | null
          diaspora_friendly?: boolean | null
          display_institution?: boolean | null
          education?: Json | null
          experience_years?: number | null
          gender?: string | null
          graduation_year?: number | null
          hourly_rate?: number | null
          id?: string | null
          institution_years?: number | null
          profile_slug?: string | null
          qualifications?: string[] | null
          rating?: number | null
          services_offered?: string[] | null
          specializations?: string | null
          subjects?: string[] | null
          teaching_experience?: Json | null
          teaching_levels?: string[] | null
          teaching_location?: string | null
          teaching_mode?: string[] | null
          total_reviews?: number | null
          tutoring_experience?: string | null
          user_id?: string | null
          verified?: boolean | null
          why_students_love?: string[] | null
        }
        Update: {
          availability?: string | null
          bio?: string | null
          created_at?: string | null
          current_institution?: string | null
          curriculum?: string[] | null
          diaspora_friendly?: boolean | null
          display_institution?: boolean | null
          education?: Json | null
          experience_years?: number | null
          gender?: string | null
          graduation_year?: number | null
          hourly_rate?: number | null
          id?: string | null
          institution_years?: number | null
          profile_slug?: string | null
          qualifications?: string[] | null
          rating?: number | null
          services_offered?: string[] | null
          specializations?: string | null
          subjects?: string[] | null
          teaching_experience?: Json | null
          teaching_levels?: string[] | null
          teaching_location?: string | null
          teaching_mode?: string[] | null
          total_reviews?: number | null
          tutoring_experience?: string | null
          user_id?: string | null
          verified?: boolean | null
          why_students_love?: string[] | null
        }
        Relationships: []
      }
    }
    Functions: {
      assign_user_role: {
        Args: { _role: string; _user_id: string }
        Returns: undefined
      }
      crm_assessment_time: {
        Args: { p_date: string; p_time: string }
        Returns: string
      }
      crm_create_lead: {
        Args: {
          p_channel?: string
          p_curriculum?: string
          p_email?: string
          p_grade_level?: string
          p_note?: string
          p_parent_name: string
          p_phone: string
          p_student_name?: string
          p_subjects?: string[]
        }
        Returns: string
      }
      crm_ensure_enrolment: {
        Args: {
          b: Omit<
            Database["public"]["Tables"]["bookings"]["Row"],
            Database["public"]["Tables"]["bookings"]["ComputedFields"]
          >
        }
        Returns: string
      }
      crm_ensure_family_for_user: { Args: { p_user: string }; Returns: string }
      crm_norm_text: { Args: { p: string }; Returns: string }
      crm_normalize_phone: { Args: { p: string }; Returns: string }
      crm_open_lead: {
        Args: {
          p_at?: string
          p_channel: string
          p_family_id: string
          p_source_id: string
          p_source_table: string
        }
        Returns: string
      }
      crm_record_assessment_booking: {
        Args: {
          p: Omit<
            Database["public"]["Tables"]["consultation_bookings"]["Row"],
            Database["public"]["Tables"]["consultation_bookings"]["ComputedFields"]
          >
        }
        Returns: string
      }
      crm_record_payment: {
        Args: {
          p_amount_kes: number
          p_enrolment_id: string
          p_paid_on?: string
          p_rate_per_session?: number
          p_reference?: string
          p_sessions_bought?: number
        }
        Returns: string
      }
      crm_set_default_owner: { Args: { p_user_id: string }; Returns: undefined }
      crm_stage_label: { Args: { p_stage: string }; Returns: string }
      crm_team_members: {
        Args: Record<PropertyKey, never>
        Returns: {
          full_name: string
          user_id: string
        }[]
      }
      crm_tutor_share: { Args: Record<PropertyKey, never>; Returns: number }
      crm_upsert_family: {
        Args: { p_email?: string; p_name: string; p_phone: string }
        Returns: string
      }
      generate_tutor_slug: {
        Args: { full_name: string; tutor_id: string }
        Returns: string
      }
      get_booked_consultation_times: {
        Args: { _date: string }
        Returns: {
          consultation_time: string
        }[]
      }
      get_learning_plan_by_share: {
        Args: { _share_token?: string; _url_slug?: string }
        Returns: {
          created_at: string | null
          deposit_percentage: number | null
          discount_applied: number | null
          expires_at: string | null
          id: string
          inquiry_id: string | null
          notes: string | null
          share_token: string | null
          status: string | null
          student_id: string | null
          subjects: NonNullable<Json>
          title: string
          total_price: number
          total_sessions: number
          tutor_id: string
          updated_at: string | null
          url_slug: string | null
          validity_days: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "learning_plans"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_public_tutor_profiles: {
        Args: Record<PropertyKey, never>
        Returns: {
          availability: string
          avatar_url: string
          bio: string
          created_at: string
          current_institution: string
          curriculum: string[]
          diaspora_friendly: boolean
          display_institution: boolean
          education: Json
          experience_years: number
          full_name: string
          gender: string
          graduation_year: number
          hourly_rate: number
          id: string
          institution_years: number
          profile_slug: string
          qualifications: string[]
          rating: number
          services_offered: string[]
          specializations: string
          subjects: string[]
          teaching_experience: Json
          teaching_levels: string[]
          teaching_location: string
          teaching_mode: string[]
          total_reviews: number
          tutoring_experience: string
          user_id: string
          verified: boolean
          why_students_love: string[]
        }[]
      }
      get_user_email: { Args: { _user_id: string }; Returns: string }
      get_user_school_ids: { Args: { p_user_id: string }; Returns: string[] }
      has_recording_access: {
        Args: { _class_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_school_role: {
        Args: { p_role: string; p_school_id: string; p_user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "student" | "tutor" | "admin"
      package_type:
        | "single_subject"
        | "multi_subject"
        | "multi_child"
        | "exam_prep"
        | "custom"
        | "holiday_revision"
      payment_status: "pending" | "completed" | "failed" | "cancelled"
      subscription_status: "active" | "expired" | "cancelled"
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
    Enums: {
      app_role: ["student", "tutor", "admin"],
      package_type: [
        "single_subject",
        "multi_subject",
        "multi_child",
        "exam_prep",
        "custom",
        "holiday_revision",
      ],
      payment_status: ["pending", "completed", "failed", "cancelled"],
      subscription_status: ["active", "expired", "cancelled"],
    },
  },
} as const
