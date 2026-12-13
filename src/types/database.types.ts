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
      blog: {
        Row: {
          author: string
          category: string
          content: string | null
          created_at: string | null
          date: string
          id: string
          image: string | null
          is_published: boolean
          reading_time: string
          seo_description: string
          seo_title: string
          social_description: string | null
          social_image: string | null
          social_title: string | null
          slug: string
          status: string
          subcategory: string
          tags: string[] | null
          title: string
          updated_at: string | null
          video: string | null
        }
        Insert: {
          author: string
          category: string
          content?: string | null
          created_at?: string | null
          date: string
          id?: string
          image?: string | null
          is_published?: boolean
          reading_time: string
          seo_description: string
          seo_title: string
          social_description?: string | null
          social_image?: string | null
          social_title?: string | null
          slug: string
          status: string
          subcategory: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
          video?: string | null
        }
        Update: {
          author?: string
          category?: string
          content?: string | null
          created_at?: string | null
          date?: string
          id?: string
          image?: string | null
          is_published?: boolean
          reading_time?: string
          seo_description?: string
          seo_title?: string
          social_description?: string | null
          social_image?: string | null
          social_title?: string | null
          slug?: string
          status?: string
          subcategory?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          video?: string | null
        }
        Relationships: []
      }
      Contents: {
        Row: {
          created_at: string
          Downloads: Json | null
          Email: string | null
          image?: string | null
          id: number
          Phone: string | null
        }
        Insert: {
          created_at?: string
          Downloads?: Json | null
          Email?: string | null
          id?: number
          image?: string | null
          Phone?: string | null
        }
        Update: {
          created_at?: string
          Downloads?: Json | null
          Email?: string | null
          id?: number
          image?: string | null
          Phone?: string | null
        }
        Relationships: []
      }
      project: {
        Row: {
          category: string
          created_at: string | null
          date: string
          designer: string
          desktop_image: string | null
          id: string
          image: string
          location: string
          metrics: Json | null
          mobile_image: string | null
          name: string
          problems: string | null
          project_url: string
          results: string | null
          seo_description: string
          seo_title: string
          social_description: string | null
          social_image: string | null
          social_title: string | null
          slug: string
          solutions: string | null
          status: string
          type: string
          subcategory: string
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          category: string
          created_at?: string | null
          date: string
          designer: string
          desktop_image?: string | null
          id?: string
          image: string
          location: string
          metrics?: Json | null
          mobile_image?: string | null
          name: string
          problems?: string | null
          project_url: string
          results?: string | null
          seo_description: string
          seo_title: string
          social_description?: string | null
          social_image?: string | null
          social_title?: string | null
          slug: string
          solutions?: string | null
          status: string
          type: string
          subcategory: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          date?: string
          designer?: string
          desktop_image?: string | null
          id?: string
          image?: string
          location?: string
          metrics?: Json | null
          mobile_image?: string | null
          name?: string
          problems?: string | null
          project_url?: string
          results?: string | null
          seo_description?: string
          seo_title?: string
          social_description?: string | null
          social_image?: string | null
          social_title?: string | null
          slug?: string
          solutions?: string | null
          status?: string
          type: string
          subcategory?: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
export type Testimonial = Tables<"project">;
export type Service = Tables<"Contents">;
export type BlogPost = Tables<"blog">;
