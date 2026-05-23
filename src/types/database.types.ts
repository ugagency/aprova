/**
 * Placeholder. Substituir pelos tipos reais rodando:
 *
 *   npx supabase gen types typescript \
 *     --project-id SEU_PROJECT_ID \
 *     --schema public \
 *     > src/types/database.types.ts
 *
 * Enquanto este placeholder existe, src/types/index.ts referencia tipos
 * minimos para o codigo do projeto compilar.
 */
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          credits: number;
          created_at: string;
          updated_at: string;
        };
        Insert: { id: string; credits?: number };
        Update: { credits?: number };
      };
      resumes: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          is_base: boolean;
          parent_id: string | null;
          job_description: string | null;
          ats_score: number | null;
          content: Record<string, unknown>;
          template_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string;
          is_base?: boolean;
          parent_id?: string | null;
          job_description?: string | null;
          ats_score?: number | null;
          content?: Record<string, unknown>;
          template_id?: string;
        };
        Update: Partial<{
          title: string;
          is_base: boolean;
          parent_id: string | null;
          job_description: string | null;
          ats_score: number | null;
          content: Record<string, unknown>;
          template_id: string;
        }>;
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          type: "purchase" | "ats_generation" | "refund";
          amount_brl: number | null;
          credits_delta: number;
          stripe_payment_id: string | null;
          resume_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: "purchase" | "ats_generation" | "refund";
          amount_brl?: number | null;
          credits_delta: number;
          stripe_payment_id?: string | null;
          resume_id?: string | null;
        };
        Update: never;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
