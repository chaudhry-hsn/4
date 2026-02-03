
export enum InfluenceLevel {
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low'
}

export enum StakeholderRole {
  RESOURCE_MGMT = 'Resource Management',
  FINANCIAL_OVERSIGHT = 'Financial Oversight',
  QUALITY_ASSURANCE = 'Quality Assurance',
  PROJECT_SPONSOR = 'Project Sponsor',
  ACCOUNTABLE_LEADER = 'Accountable Leader',
  EXTERNAL_CONSULTANT = 'External Consultant',
  STAKEHOLDER = 'General Stakeholder'
}

export interface Stakeholder {
  id: string;
  name: string;
  role: StakeholderRole;
  influence: InfluenceLevel;
  interest: string;
  impact: string;
}

export interface ProjectCharter {
  projectName: string;
  businessCase: string;
  valueFocus: number; // 0 - 100
  sustainabilityGoals: string;
  qualityMetrics: string;
  approvalTriggers: string;
}

export interface ProjectState {
  charter: ProjectCharter;
  stakeholders: Stakeholder[];
  isStakeholderPhaseComplete: boolean;
}

export interface AISuggestion {
  role: StakeholderRole;
  name: string;
  influence: InfluenceLevel;
  interest: string;
  impact: string;
}
