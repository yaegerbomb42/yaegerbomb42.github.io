export interface UnlockedStep {
  step_id: number;
  user_identifier: string;
  prompt_submitted: string;
  output_received: string;
  timestamp: string;
}

export interface GlobalState {
  current_step: number;
  total_steps: number;
  step_initialized_at?: string;
  hint_level?: number;
  seconds_active?: number;
}

export interface ProbeResponse {
  success: boolean;
  responseText: string;
  stepAdvanced: boolean;
  unlockedStep?: UnlockedStep;
  proximity?: number;
  hint_level?: number;
}
