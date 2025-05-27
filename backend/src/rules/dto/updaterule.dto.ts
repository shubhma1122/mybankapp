export interface UpdateRuleDto {
  id: number;

  description?: string;
  isEditable?: boolean;
  isBlocker?: boolean;
  isEnabled?: boolean;
  category?: string;
  file_name?: string;
  function_name?: string;
  identifier?: string;
  weightage?: number;
  name?: string;
  isCustom?: boolean;
  blocker?: boolean;
  rulesJson?: any[];
}
