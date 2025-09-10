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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          accept_invitation: boolean | null
          anything_else: string | null
          cancellation_policy: boolean | null
          community_id: string | null
          confirmation_status: string | null
          confirmed_at: string | null
          contribution: string | null
          created_at: string
          edge_city_ticket: boolean | null
          email: string
          excited_to_build: string | null
          food_preferences: string | null
          full_name: string
          hotel_room: string | null
          housing_option: string | null
          id: string
          media_release: boolean | null
          payment_method: string | null
          planning_dev_connect: boolean | null
          residency_tier: string | null
          seeking_experiences: string[] | null
          suggested_experience: string | null
          updated_at: string
          want_house_accommodation: boolean | null
        }
        Insert: {
          accept_invitation?: boolean | null
          anything_else?: string | null
          cancellation_policy?: boolean | null
          community_id?: string | null
          confirmation_status?: string | null
          confirmed_at?: string | null
          contribution?: string | null
          created_at?: string
          edge_city_ticket?: boolean | null
          email: string
          excited_to_build?: string | null
          food_preferences?: string | null
          full_name: string
          hotel_room?: string | null
          housing_option?: string | null
          id?: string
          media_release?: boolean | null
          payment_method?: string | null
          planning_dev_connect?: boolean | null
          residency_tier?: string | null
          seeking_experiences?: string[] | null
          suggested_experience?: string | null
          updated_at?: string
          want_house_accommodation?: boolean | null
        }
        Update: {
          accept_invitation?: boolean | null
          anything_else?: string | null
          cancellation_policy?: boolean | null
          community_id?: string | null
          confirmation_status?: string | null
          confirmed_at?: string | null
          contribution?: string | null
          created_at?: string
          edge_city_ticket?: boolean | null
          email?: string
          excited_to_build?: string | null
          food_preferences?: string | null
          full_name?: string
          hotel_room?: string | null
          housing_option?: string | null
          id?: string
          media_release?: boolean | null
          payment_method?: string | null
          planning_dev_connect?: boolean | null
          residency_tier?: string | null
          seeking_experiences?: string[] | null
          suggested_experience?: string | null
          updated_at?: string
          want_house_accommodation?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      communities: {
        Row: {
          agent_avatar_url: string | null
          agent_instructions: string | null
          agent_intro_message: string | null
          agent_name: string | null
          agent_suggested_messages: string[] | null
          cover_image_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          experiences: string[] | null
          id: string
          invite_code: string | null
          name: string
          privacy_level: string
          telegram_bot_url: string | null
          universal_id: string
          updated_at: string
        }
        Insert: {
          agent_avatar_url?: string | null
          agent_instructions?: string | null
          agent_intro_message?: string | null
          agent_name?: string | null
          agent_suggested_messages?: string[] | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          experiences?: string[] | null
          id?: string
          invite_code?: string | null
          name: string
          privacy_level?: string
          telegram_bot_url?: string | null
          universal_id: string
          updated_at?: string
        }
        Update: {
          agent_avatar_url?: string | null
          agent_instructions?: string | null
          agent_intro_message?: string | null
          agent_name?: string | null
          agent_suggested_messages?: string[] | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          experiences?: string[] | null
          id?: string
          invite_code?: string | null
          name?: string
          privacy_level?: string
          telegram_bot_url?: string | null
          universal_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      community_join_requests: {
        Row: {
          community_id: string
          created_at: string
          id: string
          message: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          community_id: string
          created_at?: string
          id?: string
          message?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          community_id?: string
          created_at?: string
          id?: string
          message?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_join_requests_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      community_members: {
        Row: {
          community_id: string
          group_name: string | null
          id: string
          joined_at: string
          notes: string | null
          questionnaire_completed: boolean | null
          role: string
          user_id: string
        }
        Insert: {
          community_id: string
          group_name?: string | null
          id?: string
          joined_at?: string
          notes?: string | null
          questionnaire_completed?: boolean | null
          role?: string
          user_id: string
        }
        Update: {
          community_id?: string
          group_name?: string | null
          id?: string
          joined_at?: string
          notes?: string | null
          questionnaire_completed?: boolean | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_members_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      event_attendees: {
        Row: {
          attended: boolean | null
          created_at: string
          event_id: string
          id: string
          notes: string | null
          rsvp_status: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          attended?: boolean | null
          created_at?: string
          event_id: string
          id?: string
          notes?: string | null
          rsvp_status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          attended?: boolean | null
          created_at?: string
          event_id?: string
          id?: string
          notes?: string | null
          rsvp_status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_attendees_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_attendees_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          community_id: string
          created_at: string
          created_by: string
          current_attendees: number | null
          description: string | null
          event_end_time: string
          event_image_url: string | null
          event_location: string | null
          event_start_time: string
          event_status: string | null
          event_type: string | null
          id: string
          is_public: boolean | null
          max_attendees: number | null
          metadata: Json | null
          registration_required: boolean | null
          tags: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          community_id: string
          created_at?: string
          created_by: string
          current_attendees?: number | null
          description?: string | null
          event_end_time: string
          event_image_url?: string | null
          event_location?: string | null
          event_start_time: string
          event_status?: string | null
          event_type?: string | null
          id?: string
          is_public?: boolean | null
          max_attendees?: number | null
          metadata?: Json | null
          registration_required?: boolean | null
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          community_id?: string
          created_at?: string
          created_by?: string
          current_attendees?: number | null
          description?: string | null
          event_end_time?: string
          event_image_url?: string | null
          event_location?: string | null
          event_start_time?: string
          event_status?: string | null
          event_type?: string | null
          id?: string
          is_public?: boolean | null
          max_attendees?: number | null
          metadata?: Json | null
          registration_required?: boolean | null
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      memories: {
        Row: {
          community_id: string | null
          content: string | null
          created_at: string
          created_by: string | null
          id: string
          tags: string[] | null
          updated_at: string
        }
        Insert: {
          community_id?: string | null
          content?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          community_id?: string | null
          content?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "memories_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memories_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          chat_type: string | null
          community_id: string | null
          content: string
          conversation_id: string
          created_at: string
          id: string
          message_type: string | null
          metadata: Json | null
          reply_to_message_id: string | null
          sender_id: string | null
          sent_by: string | null
          topic_name: string | null
          universal_id: string
          updated_at: string
        }
        Insert: {
          chat_type?: string | null
          community_id?: string | null
          content: string
          conversation_id?: string
          created_at?: string
          id?: string
          message_type?: string | null
          metadata?: Json | null
          reply_to_message_id?: string | null
          sender_id?: string | null
          sent_by?: string | null
          topic_name?: string | null
          universal_id?: string
          updated_at?: string
        }
        Update: {
          chat_type?: string | null
          community_id?: string | null
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          message_type?: string | null
          metadata?: Json | null
          reply_to_message_id?: string | null
          sender_id?: string | null
          sent_by?: string | null
          topic_name?: string | null
          universal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_reply_to_message_id_fkey"
            columns: ["reply_to_message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          amount: number
          created_at: string
          currency: string
          email: string | null
          id: string
          product_name: string
          status: string
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          email?: string | null
          id?: string
          product_name: string
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          email?: string | null
          id?: string
          product_name?: string
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sponsors: {
        Row: {
          company_name: string
          contact_name: string
          created_at: string
          email: string
          id: string
          message: string | null
          phone: string | null
          sponsorship_level: string | null
          updated_at: string
        }
        Insert: {
          company_name: string
          contact_name: string
          created_at?: string
          email: string
          id?: string
          message?: string | null
          phone?: string | null
          sponsorship_level?: string | null
          updated_at?: string
        }
        Update: {
          company_name?: string
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          phone?: string | null
          sponsorship_level?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          auth_user_id: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
          email: string | null
          id: string
          instagram_handle: string | null
          intentions: string | null
          interests_skills: string[] | null
          name: string | null
          original_item_id: number | null
          phone_number: string | null
          phone_verified: boolean | null
          profile_picture_url: string | null
          source_url: string | null
          telegram_username: string | null
          twitter_handle: string | null
          universal_id: string
          updated_at: string
          username: string | null
        }
        Insert: {
          auth_user_id?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          id?: string
          instagram_handle?: string | null
          intentions?: string | null
          interests_skills?: string[] | null
          name?: string | null
          original_item_id?: number | null
          phone_number?: string | null
          phone_verified?: boolean | null
          profile_picture_url?: string | null
          source_url?: string | null
          telegram_username?: string | null
          twitter_handle?: string | null
          universal_id: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          auth_user_id?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          id?: string
          instagram_handle?: string | null
          intentions?: string | null
          interests_skills?: string[] | null
          name?: string | null
          original_item_id?: number | null
          phone_number?: string | null
          phone_verified?: boolean | null
          profile_picture_url?: string | null
          source_url?: string | null
          telegram_username?: string | null
          twitter_handle?: string | null
          universal_id?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      conversations: {
        Row: {
          chat_type: string | null
          community_id: string | null
          conversation_id: string | null
          last_message_at: string | null
          message_count: number | null
          participant_count: number | null
          started_at: string | null
          topic_name: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      check_community_membership: {
        Args: { _auth_user_id: string; _community_id: string }
        Returns: boolean
      }
      ensure_unique_universal_id: {
        Args: { table_name: string }
        Returns: string
      }
      generate_universal_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_user_id_from_auth: {
        Args: { auth_user_id: string }
        Returns: string
      }
      has_role: {
        Args: { _role: string; _user_id: string }
        Returns: boolean
      }
      is_community_admin: {
        Args: { community_id_param: string; user_auth_id: string }
        Returns: boolean
      }
      is_community_member: {
        Args: { community_id_param: string; user_id_param: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "member"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "moderator", "member"],
    },
  },
} as const
