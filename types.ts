
export enum PolicyViolationLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface Violation {
  category: string;
  description: string;
  riskLevel: PolicyViolationLevel;
  suggestion: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: number;
  overallRiskScore: number;
  adSuitabilityScore: number; // 0-100: How likely it is to be monetized
  verdict: 'SAFE' | 'CAUTION' | 'REJECTED';
  disqualificationChance: number;
  violations: Violation[];
  scriptAudit?: {
    flaggedWords: string[];
    alternatives: { original: string; safe: string }[];
  };
}

export interface AccountAnalysisResult {
  username: string;
  followerCount: number;
  totalLikes: number;
  engagementRate: number;
  isMonetized: boolean;
  monetizationProbability: number;
  eligibilityProgress: {
    followers: number;
    views: number;
  };
  estimatedEarnings: {
    monthlyMin: number;
    monthlyMax: number;
    perVideoAvg: number;
    currency: string;
  };
  niche: string;
  goldenHours: string[]; 
  recommendations: string[];
}

export interface TrendIntel {
  niche: string;
  trendingHashtags: string[];
  viralHooks: string[];
  contentGaps: string[];
  competitorStrategies: { handle: string; strategy: string }[];
  sources: { title: string; uri: string }[];
}

export interface GrowthLabResult {
  scripts: {
    hook: string;
    body: string;
    cta: string;
  }[];
  visualConceptPrompt: string;
  thumbnailUrl?: string;
  algorithmDiagnosis: string;
  recoveryPlan: string[];
  techConfig: {
    resolution: string;
    fps: string;
    lightingTip: string;
    audioTip: string;
  };
}

export interface VideoFrame {
  base64: string;
  timestamp: number;
}
