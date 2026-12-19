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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      bulk_service_eligible_chefs: {
        Row: {
          created_at: string
          id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          username: string
        }
        Update: {
          created_at?: string
          id?: string
          username?: string
        }
        Relationships: []
      }
      bulk_service_fees: {
        Row: {
          chef_id: string
          created_at: string
          fee_message: string | null
          fee_type: string
          fee_value: number
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chef_id: string
          created_at?: string
          fee_message?: string | null
          fee_type: string
          fee_value: number
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          chef_id?: string
          created_at?: string
          fee_message?: string | null
          fee_type?: string
          fee_value?: number
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      chef_discounts: {
        Row: {
          code: string | null
          created_at: string
          discount_type: string
          ends_at: string | null
          id: string
          is_active: boolean
          is_automatic: boolean
          name: string
          owner_id: string
          starts_at: string | null
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          created_at?: string
          discount_type: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          is_automatic?: boolean
          name: string
          owner_id: string
          starts_at?: string | null
          updated_at?: string
          value: number
        }
        Update: {
          code?: string | null
          created_at?: string
          discount_type?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          is_automatic?: boolean
          name?: string
          owner_id?: string
          starts_at?: string | null
          updated_at?: string
          value?: number
        }
        Relationships: []
      }
      chef_priority_levels: {
        Row: {
          color: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          owner_id: string
          price_bs: number
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          owner_id: string
          price_bs?: number
          tier: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          owner_id?: string
          price_bs?: number
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      discord_verifications: {
        Row: {
          attempts: number
          code_hash: string
          created_at: string
          discord_id: string
          expires_at: string
          id: string
          ip: string | null
          last_sent_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          created_at?: string
          discord_id: string
          expires_at: string
          id?: string
          ip?: string | null
          last_sent_at?: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          created_at?: string
          discord_id?: string
          expires_at?: string
          id?: string
          ip?: string | null
          last_sent_at?: string
        }
        Relationships: []
      }
      member_discount_claims: {
        Row: {
          created_at: string
          discount_id: string
          id: string
          member_id: string
          updated_at: string
          used_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_id: string
          id?: string
          member_id: string
          updated_at?: string
          used_order_id?: string | null
        }
        Update: {
          created_at?: string
          discount_id?: string
          id?: string
          member_id?: string
          updated_at?: string
          used_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "member_discount_claims_discount_id_fkey"
            columns: ["discount_id"]
            isOneToOne: false
            referencedRelation: "chef_discounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_discount_claims_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_discount_claims_used_order_id_fkey"
            columns: ["used_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      member_rewards: {
        Row: {
          created_at: string
          id: string
          kind: string
          label: string
          member_id: string
          milestone: number
          order_id: string | null
          seen_at: string | null
          updated_at: string
          uses_remaining: number
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          label: string
          member_id: string
          milestone: number
          order_id?: string | null
          seen_at?: string | null
          updated_at?: string
          uses_remaining?: number
          value?: number
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          label?: string
          member_id?: string
          milestone?: number
          order_id?: string | null
          seen_at?: string | null
          updated_at?: string
          uses_remaining?: number
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "member_rewards_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_rewards_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      members: {
        Row: {
          avatar_url: string | null
          created_at: string
          delivered_count: number
          discord_id: string | null
          giveaway_entries: number
          id: string
          roles: string[]
          updated_at: string
          username: string
          username_key: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          delivered_count?: number
          discord_id?: string | null
          giveaway_entries?: number
          id?: string
          roles?: string[]
          updated_at?: string
          username: string
          username_key: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          delivered_count?: number
          discord_id?: string | null
          giveaway_entries?: number
          id?: string
          roles?: string[]
          updated_at?: string
          username?: string
          username_key?: string
        }
        Relationships: []
      }
      menu_items: {
        Row: {
          category: Database["public"]["Enums"]["food_category"]
          created_at: string
          description: string
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          owner_id: string | null
          price_bs: number
          stock: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["food_category"]
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          owner_id?: string | null
          price_bs: number
          stock?: number
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["food_category"]
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          owner_id?: string | null
          price_bs?: number
          stock?: number
          updated_at?: string
        }
        Relationships: []
      }
      order_fulfillments: {
        Row: {
          bulk_service_fee_bs: number
          bulk_service_fee_label: string | null
          cancel_reason: string | null
          chef_id: string | null
          created_at: string
          discount_bs: number
          id: string
          order_id: string
          priority_color: string | null
          priority_label: string | null
          priority_price_bs: number
          priority_tier: string | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal_bs: number
          total_bs: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bulk_service_fee_bs?: number
          bulk_service_fee_label?: string | null
          cancel_reason?: string | null
          chef_id?: string | null
          created_at?: string
          discount_bs?: number
          id?: string
          order_id: string
          priority_color?: string | null
          priority_label?: string | null
          priority_price_bs?: number
          priority_tier?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal_bs?: number
          total_bs?: number
          updated_at?: string
        }
        Update: {
          bulk_service_fee_bs?: number
          bulk_service_fee_label?: string | null
          cancel_reason?: string | null
          chef_id?: string | null
          created_at?: string
          discount_bs?: number
          id?: string
          order_id?: string
          priority_color?: string | null
          priority_label?: string | null
          priority_price_bs?: number
          priority_tier?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal_bs?: number
          total_bs?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_fulfillments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          discount_bs: number
          discount_id: string | null
          discount_name: string | null
          id: string
          item_name: string
          menu_item_id: string
          order_id: string
          owner_id: string | null
          quantity: number
          subtotal_bs: number
          unit_price_bs: number
        }
        ComputedFields: never
        Insert: {
          discount_bs?: number
          discount_id?: string | null
          discount_name?: string | null
          id?: string
          item_name: string
          menu_item_id: string
          order_id: string
          owner_id?: string | null
          quantity: number
          subtotal_bs?: number
          unit_price_bs: number
        }
        Update: {
          discount_bs?: number
          discount_id?: string | null
          discount_name?: string | null
          id?: string
          item_name?: string
          menu_item_id?: string
          order_id?: string
          owner_id?: string | null
          quantity?: number
          subtotal_bs?: number
          unit_price_bs?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_discount_id_fkey"
            columns: ["discount_id"]
            isOneToOne: false
            referencedRelation: "chef_discounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_messages: {
        Row: {
          author_name: string
          body: string
          created_at: string
          id: string
          order_id: string
          sender_kind: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          body: string
          created_at?: string
          id?: string
          order_id: string
          sender_kind: string
        }
        Update: {
          author_name?: string
          body?: string
          created_at?: string
          id?: string
          order_id?: string
          sender_kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_messages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          cancel_reason: string | null
          created_at: string
          discord_username: string
          discount_bs: number
          discount_label: string | null
          id: string
          member_id: string | null
          note: string | null
          priority_color: string | null
          priority_label: string | null
          priority_price_bs: number
          priority_tier: string | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal_bs: number
          total_bs: number
          updated_at: string
          verified_discord_id: string | null
        }
        ComputedFields: never
        Insert: {
          cancel_reason?: string | null
          created_at?: string
          discord_username: string
          discount_bs?: number
          discount_label?: string | null
          id?: string
          member_id?: string | null
          note?: string | null
          priority_color?: string | null
          priority_label?: string | null
          priority_price_bs?: number
          priority_tier?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal_bs?: number
          total_bs?: number
          updated_at?: string
          verified_discord_id?: string | null
        }
        Update: {
          cancel_reason?: string | null
          created_at?: string
          discord_username?: string
          discount_bs?: number
          discount_label?: string | null
          id?: string
          member_id?: string | null
          note?: string | null
          priority_color?: string | null
          priority_label?: string | null
          priority_price_bs?: number
          priority_tier?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal_bs?: number
          total_bs?: number
          updated_at?: string
          verified_discord_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      panda_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_user_id: string | null
          created_at: string
          id: string
          payload: NonNullable<Json>
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      skippe_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          image_count: number
          model: string | null
          owner_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          image_count?: number
          model?: string | null
          owner_id: string
          role: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          image_count?: number
          model?: string | null
          owner_id?: string
          role?: string
        }
        Relationships: []
      }
      staff_profiles: {
        Row: {
          created_at: string
          display_name: string
          updated_at: string
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          updated_at?: string
          user_id: string
          username: string
        }
        Update: {
          created_at?: string
          display_name?: string
          updated_at?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          source?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      verified_users: {
        Row: {
          avatar_url: string | null
          discord_id: string
          first_verified_at: string
          last_seen_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          discord_id: string
          first_verified_at?: string
          last_seen_at?: string
          username: string
        }
        Update: {
          avatar_url?: string | null
          discord_id?: string
          first_verified_at?: string
          last_seen_at?: string
          username?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cancel_fulfillment: {
        Args: { _fulfillment_id: string; _reason: string }
        Returns: undefined
      }
      ensure_member: { Args: { _username: string }; Returns: string }
      get_member_profile: {
        Args: { _username: string }
        Returns: {
          avatar_url: string
          bs_owed: number
          bs_paid: number
          bs_spent_orders: number
          bs_spent_priority: number
          delivered_count: number
          giveaway_entries: number
          member_id: string
          pickup_hours: number
          priority_tier: string
          rewards: Json
          roles: string[]
          username: string
        }[]
      }
      get_order_messages: {
        Args: { _order_id: string }
        Returns: {
          author_name: string
          body: string
          created_at: string
          id: string
          sender_kind: string
        }[]
      }
      get_order_public: {
        Args: { _order_id: string }
        Returns: {
          created_at: string
          discord_username: string
          discount_bs: number
          fulfillments: Json
          id: string
          items: Json
          note: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal_bs: number
          total_bs: number
        }[]
      }
      get_orders_for_discord: {
        Args: { _discord_id: string }
        Returns: {
          created_at: string
          discord_username: string
          discount_bs: number
          fulfillments: Json
          id: string
          item_count: number
          status: Database["public"]["Enums"]["order_status"]
          subtotal_bs: number
          total_bs: number
        }[]
      }
      get_orders_for_username: {
        Args: { _username: string }
        Returns: {
          created_at: string
          discord_username: string
          discount_bs: number
          fulfillments: Json
          id: string
          item_count: number
          status: Database["public"]["Enums"]["order_status"]
          subtotal_bs: number
          total_bs: number
        }[]
      }
      get_public_staff_usernames: {
        Args: Record<PropertyKey, never>
        Returns: {
          user_id: string
          username: string
        }[]
      }
      grant_panda_rewards: { Args: { _member_id: string }; Returns: undefined }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_bulk_service_chef: { Args: { p_chef_id: string }; Returns: boolean }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      member_reward_priority: { Args: { _member_id: string }; Returns: string }
      place_order:
        | {
            Args: {
              _discord_username: string
              _items: Json
              _note?: string
              _priority?: Json
              _promo_code?: string
            }
            Returns: string
          }
        | {
            Args: {
              _discord_username: string
              _items: Json
              _note: string
              _priority?: Json
              _promo_code?: string
              _verified_discord_id?: string
            }
            Returns: string
          }
      post_order_message: {
        Args: { _author_name: string; _body: string; _order_id: string }
        Returns: string
      }
      preview_order_total: {
        Args: { _items: Json; _promo_code?: string }
        Returns: {
          discount_bs: number
          discounts: Json
          subtotal_bs: number
          total_bs: number
        }[]
      }
      priority_rank: { Args: { _tier: string }; Returns: number }
    }
    Enums: {
      app_role: "admin" | "chef"
      food_category: "non_seasonal" | "seasonal"
      order_status:
        | "pending"
        | "preparing"
        | "ready"
        | "delivered"
        | "cancelled"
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
      app_role: ["admin", "chef"],
      food_category: ["non_seasonal", "seasonal"],
      order_status: ["pending", "preparing", "ready", "delivered", "cancelled"],
    },
  },
} as const
