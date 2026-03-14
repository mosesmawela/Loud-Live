export type DevelopmentStage = 
  | "Raw Talent"
  | "Structured Brand"
  | "Market Tested"
  | "Commercial Rollout Ready"
  | "Touring Asset";

export interface RightsData {
  masterOwner: string;
  publishingOwner: string;
  splits: {
    holder: string;
    percentage: number;
    role: "Producer" | "Songwriter" | "Performer" | "Label";
  }[];
  samroId?: string;
  isrc?: string;
  upc?: string;
  distributor: "DistroKid" | "Tunecore" | "CD Baby" | "Empire" | "Ingrooves" | "Other";
}

export interface RevenueData {
  streaming: number;
  youtube: number;
  performance: number;
  booking: number;
  campaignRoi: number; // Percentage
  history: { month: string; amount: number }[];
}

export interface Release {
  id: string;
  title: string;
  type: "Single" | "EP" | "Album";
  releaseDate: string;
  status: "Planning" | "Scheduled" | "Live" | "Takedown";
  coverArtApproved: boolean;
  assetsUploaded: boolean;
  distributionStatus: "Pending" | "Submitted" | "Live";
  marketingStatus: {
    pr: "Not Started" | "Pitching" | "Secured";
    radio: "Not Started" | "Serviced" | "Playlisted";
    influencers: "Not Started" | "Briefed" | "Active";
  };
}

export interface Artist {
  id: number;
  name: string;
  type: string;
  city: string;
  genre: string;
  stage: string; // Pipeline stage (New Submission, etc.)
  developmentLevel: DevelopmentStage; // The 1-5 scale
  commercial_potential: number;
  overall_fit: string;
  brand_snapshot: {
    lane: string;
    audience: string;
  };
  audioUrl?: string;
  rights?: RightsData;
  revenue?: RevenueData;
  releases?: Release[];
  documents?: { name: string; type: string; date: string }[];
}

export interface Promoter {
  id: string;
  name: string;
  email: string;
  company: string;
  region: "Gauteng" | "Cape Town" | "Durban" | "Nigeria" | "UK";
  type: "Festival" | "Club" | "Campus" | "Rooftop" | "Brand Event";
  capacity: number;
  previousBookings: string[];
  notes?: string;
  fitScore?: number; // Calculated by AI
}

export interface BookingCampaign {
  id: string;
  artistId: number;
  name: string;
  status: "Draft" | "Active" | "Completed" | "Paused";
  targetRegion: string;
  eventType: string;
  feeRange: string;
  dates: string;
  stats: {
    total: number;
    sent: number;
    opened: number;
    clicked: number;
    replied: number;
    booked: number;
  };
  createdAt: string;
}

export interface CampaignEmail {
  id: string;
  campaignId: string;
  promoterId: string;
  promoterName: string;
  status: "Queued" | "Sent" | "Opened" | "Clicked" | "Replied" | "Booked";
  subject: string;
  preview: string;
  sentAt?: string;
  openedAt?: string;
  repliedAt?: string;
  fitScore: number;
}
