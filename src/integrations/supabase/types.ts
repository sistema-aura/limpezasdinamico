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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      contas_certas: {
        Row: {
          ano: number
          ate_mes: number
          created_at: string
          fornecedor_id: string
          id: string
          nota: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          ate_mes?: number
          created_at?: string
          fornecedor_id: string
          id?: string
          nota?: string
          updated_at?: string
          valor?: number
        }
        Update: {
          ano?: number
          ate_mes?: number
          created_at?: string
          fornecedor_id?: string
          id?: string
          nota?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "contas_certas_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      despesas_lancadas: {
        Row: {
          ano: number
          fornecedor_id: string
          id: string
          lancada_em: string
          mes: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          fornecedor_id: string
          id?: string
          lancada_em?: string
          mes: number
        }
        Update: {
          ano?: number
          fornecedor_id?: string
          id?: string
          lancada_em?: string
          mes?: number
        }
        Relationships: [
          {
            foreignKeyName: "despesas_lancadas_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      faturacao_mensal: {
        Row: {
          ano: number
          created_at: string
          fornecedor_id: string
          id: string
          mes: number
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          created_at?: string
          fornecedor_id: string
          id?: string
          mes: number
          updated_at?: string
          valor?: number
        }
        Update: {
          ano?: number
          created_at?: string
          fornecedor_id?: string
          id?: string
          mes?: number
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "faturacao_mensal_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      fornecedores: {
        Row: {
          created_at: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      limpezas: {
        Row: {
          ano: number
          created_at: string
          estado: string
          fornecedor_id: string
          id: string
          lancada_em: string | null
          mes: number
          observacoes: string
          pagamento: string | null
          pago_em: string | null
          predio_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          created_at?: string
          estado?: string
          fornecedor_id: string
          id?: string
          lancada_em?: string | null
          mes: number
          observacoes?: string
          pagamento?: string | null
          pago_em?: string | null
          predio_id: string
          valor?: number
        }
        Update: {
          ano?: number
          created_at?: string
          estado?: string
          fornecedor_id?: string
          id?: string
          lancada_em?: string | null
          mes?: number
          observacoes?: string
          pagamento?: string | null
          pago_em?: string | null
          predio_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "limpezas_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "limpezas_predio_id_fkey"
            columns: ["predio_id"]
            isOneToOne: false
            referencedRelation: "predios"
            referencedColumns: ["id"]
          },
        ]
      }
      notas_mensais: {
        Row: {
          ano: number
          fornecedor_id: string
          id: string
          mes: number
          texto: string
        }
        ComputedFields: never
        Insert: {
          ano: number
          fornecedor_id: string
          id?: string
          mes: number
          texto?: string
        }
        Update: {
          ano?: number
          fornecedor_id?: string
          id?: string
          mes?: number
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "notas_mensais_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      predios: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          fornecedor_id: string
          id: string
          morada: string
          pagamento_padrao: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          fornecedor_id: string
          id?: string
          morada: string
          pagamento_padrao?: string
          valor?: number
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          fornecedor_id?: string
          id?: string
          morada?: string
          pagamento_padrao?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "predios_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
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
