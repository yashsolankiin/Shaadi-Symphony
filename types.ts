export type ViewType = 
  | 'discovery_questions' 
  | 'theme_options' 
  | 'selection_ack' 
  | 'ideation_plan' 
  | 'slides_markdown' 
  | 'wrap_up';

export interface QuestionOption {
  value: string; // inferred or explicit
  label?: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'chips' | 'multi' | 'slider' | 'scale' | 'this_or_that' | 'text' | 'upload';
  label: string;
  options?: string[];
  required?: boolean;
  var: string;
}

export interface DiscoveryResponse {
  view: 'discovery_questions';
  gamification: {
    round_name: string;
    progress: { current_step: number; total_steps: number };
    xp_offer: string;
  };
  questions: Question[];
  next_action: string;
}

export interface ThemeOption {
  theme_id: string;
  name: string;
  summary: string;
  mood_words: string[];
  palette: string[];
  cultural_fit: string;
  budget_fit: string;
  difficulty: string;
  why_it_works: string;
  distinctives: string[];
  risk_notes: string[];
}

export interface ThemeOptionsResponse {
  view: 'theme_options';
  function_name: string;
  themes: ThemeOption[];
  selection_instructions: string;
}

export interface IdeationCluster {
  name: string;
  items: string[];
}

export interface IdeationConcept {
  concept: string;
  event_area: string;
  idea: string;
  why_it_works: string;
  practicality_notes: string[];
  vendor_props: string[];
}

export interface IdeationPlanResponse {
  view: 'ideation_plan';
  function_name: string;
  theme: { id: string; name: string; summary: string };
  keywords: {
    objects: string[];
    people_roles: string[];
    spaces_locations: string[];
    actions_rituals: string[];
    symbols_moods: string[];
    indian_cultural: string[];
  };
  clusters: IdeationCluster[];
  concepts: IdeationConcept[];
}

export interface PinterestPrompt {
  label: string;
  platform: 'Pinterest';
  search_query: string;
  prompt: string;
}

export interface SlidesMarkdownResponse {
  view: 'slides_markdown';
  function_name: string;
  theme_name: string;
  markdown: string;
  reference_image_prompts: PinterestPrompt[];
  pptx_outline: any;
}

export interface WrapUpResponse {
  view: 'wrap_up';
  message: string;
}

// Union type for all possible responses
export type AppResponse = 
  | DiscoveryResponse 
  | ThemeOptionsResponse 
  | IdeationPlanResponse 
  | SlidesMarkdownResponse 
  | WrapUpResponse
  | { view: 'selection_ack'; function_name: string; selected_theme_ids: string[]; next_action: string }; // simple ack

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface SessionProfile {
  couple: {
    names: string[];
    nicknames?: string[];
    story?: string;
    relationship_type?: string;
    favorite_memory_to_recreate?: string;
    personality_tags?: string[];
    hard_no?: string[];
    community_or_rituals?: string;
    favorites?: {
      bride?: { movie?: string; song?: string; series?: string };
      groom?: { movie?: string; song?: string; series?: string };
    }
  };
  venue: { type?: string; city?: string; indoor_outdoor?: string; season?: string; time_of_day?: string; constraints?: string[] };
  guesting: { pax_total: number; pax_per_function?: Record<string, number> };
  aesthetic: { colors?: string[]; mood?: string[]; inspiration_tags?: string[] };
  budget_tier?: "value" | "premium" | "luxury";
  functions: Array<{
    name: string;
    guest_count?: number;
    mood?: string[];
    colors?: string[];
    inspiration_tags?: string[];
    selected_theme?: string;
  }>;
}