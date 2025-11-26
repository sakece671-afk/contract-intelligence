// Mock data structure for Contract Intelligence Platform
// Government-focused CLM platform with AI-powered capabilities

export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  department: string;
  phone?: string;
}

export interface Project {
  id: string;
  name: string;
  status: 'planning' | 'active' | 'published' | 'completed';
  tags: string[];
  createdDate: string;
  lastUpdated: string;
  documentsCount: number;
  solicitationsCount: number;
  vendorsCount: number;
  progress: number;
  description: string;
  team: Array<{ userId: string; role: string }>;
  budget: string;
  timeline: string;
}

export interface Solicitation {
  id: string;
  projectId: string;
  number: string;
  title: string;
  template: string;
  status: 'draft' | 'under-review' | 'approved' | 'published';
  version: string;
  createdDate: string;
  publishedDate?: string;
  responseDeadline: string;
  evaluationCriteria: Array<{ name: string; weight: number }>;
  sections: Array<{
    id: string;
    title: string;
    content: string;
    aiGenerated: boolean;
    sources: string[];
  }>;
}

export interface VendorDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  pages: number;
  status: 'analyzed' | 'processing' | 'failed';
}

export interface VendorGap {
  id: string;
  requirement: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
  impact: string;
}

export interface VendorValueAdd {
  id: string;
  description: string;
  benefit: string;
  costImpact: string;
  rating: number;
}

export interface VendorAnalysis {
  overallScore: number;
  scores: {
    technical: number;
    cost: number;
    pastPerformance: number;
    staffing: number;
  };
  requirementsMet: number;
  requirementsTotal: number;
  gaps: VendorGap[];
  valueAdds: VendorValueAdd[];
  comments: VendorValueAdd[];
  commitments: Array<{
    requirement: string;
    commitment: string;
    source: string;
    complianceStatus: 'met' | 'partial' | 'not-met';
  }>;
}

export interface Vendor {
  id: string;
  name: string;
  solicitationId: string;
  submissionDate: string;
  status: 'submitted' | 'under-review' | 'awarded' | 'not-awarded';
  analysisStatus: 'pending' | 'processing' | 'complete' | 'failed';
  documents: VendorDocument[];
  analysis?: VendorAnalysis;
}

export interface ContractDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  expirationDate?: string;
  signatures?: { agency: boolean; vendor: boolean };
}

export interface Deliverable {
  id: string;
  name: string;
  dueDate: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'at-risk' | 'overdue';
  completedDate?: string;
  party: 'vendor' | 'agency' | 'both';
  daysOverdue?: number;
}

export interface Amendment {
  id: string;
  number: string;
  date: string;
  reason: string;
  changes: string;
  status: 'draft' | 'under-review' | 'executed';
}

export interface Contract {
  id: string;
  number: string;
  title: string;
  vendor: string;
  status: 'active' | 'fully-executed' | 'expired';
  value: number;
  startDate: string;
  endDate: string;
  termMonths: number;
  programArea: string;
  contractType: string;
  tags: string[];
  renewalOptions: string;
  parties: {
    agency: string;
    vendor: string;
  };
  keyTerms: {
    paymentSchedule: string;
    terminationNotice: string;
    penalties: string;
    insuranceRequired: string;
  };
  deliverables: Deliverable[];
  amendments: Amendment[];
  documents: ContractDocument[];
}

export interface Alert {
  id: string;
  type: 'renewal' | 'compliance' | 'milestone' | 'legislative';
  priority: 'high' | 'medium' | 'low';
  title: string;
  contractId?: string;
  contractNumber?: string;
  details: string;
  dateTriggered: string;
  status: 'active' | 'acknowledged' | 'resolved';
  expirationDate?: string;
  documentType?: string;
  daysOverdue?: number;
  penaltyAmount?: number;
  bill?: string;
  dateAmended?: string;
  changeSummary?: string;
  affectedContracts?: string[];
}

export interface Comment {
  id: string;
  documentId: string;
  sectionId?: string;
  userId: string;
  text: string;
  timestamp: string;
  resolved: boolean;
  mentions: string[];
  textSelection?: { start: number; end: number };
}

export interface Activity {
  id: string;
  userId: string;
  action: string;
  targetType: string;
  targetId: string;
  targetName: string;
  timestamp: string;
  details: string;
}

export interface DashboardData {
  user: User;
  stats: {
    activeProjects: number;
    pendingApprovals: number;
    upcomingRenewals: number;
    vendorResponses: number;
  };
  tasks: Array<{
    id: number;
    type: string;
    title: string;
    project: string;
    comments: number;
    dueDate: string;
    priority: 'high' | 'medium' | 'low';
  }>;
  activity: Activity[];
}

// === MOCK DATA INSTANCES ===

export const users: User[] = [
  {
    id: "user-001",
    name: "Sarah Johnson",
    role: "Procurement Manager",
    email: "sarah.johnson@hhs.state.tx.us",
    avatar: "SJ",
    department: "Procurement Office",
    phone: "(512) 555-0123"
  },
  {
    id: "user-002",
    name: "Michael Chen",
    role: "Program Manager",
    email: "michael.chen@hhs.state.tx.us",
    avatar: "MC",
    department: "Behavioral Health"
  },
  {
    id: "user-003",
    name: "Jane Smith",
    role: "Legal Counsel",
    email: "jane.smith@hhs.state.tx.us",
    avatar: "JS",
    department: "Legal Office"
  },
  {
    id: "user-004",
    name: "Tom Wilson",
    role: "IT Security Reviewer",
    email: "tom.wilson@hhs.state.tx.us",
    avatar: "TW",
    department: "IT Security"
  },
  {
    id: "user-005",
    name: "Dr. Patricia Lee",
    role: "Executive Director",
    email: "patricia.lee@hhs.state.tx.us",
    avatar: "PL",
    department: "Executive Office"
  }
];

export const projects: Project[] = [
  {
    id: "proj-001",
    name: "Behavioral Health Services 2026",
    status: "active",
    tags: ["Behavioral Health", "FY 2026", "HB-1234"],
    createdDate: "2025-09-15",
    lastUpdated: "2025-11-25",
    documentsCount: 5,
    solicitationsCount: 2,
    vendorsCount: 8,
    progress: 65,
    description: "Comprehensive behavioral health services program addressing mental health crisis intervention, substance abuse treatment, and community-based care coordination as mandated by HB-1234.",
    team: [
      { userId: "user-001", role: "Lead" },
      { userId: "user-002", role: "Program SME" },
      { userId: "user-003", role: "Legal Review" }
    ],
    budget: "$12.5M",
    timeline: "Q1 2026 - Q4 2028"
  },
  {
    id: "proj-002",
    name: "IT Infrastructure Modernization",
    status: "planning",
    tags: ["IT Services", "FY 2026", "SB-567"],
    createdDate: "2025-10-01",
    lastUpdated: "2025-11-20",
    documentsCount: 3,
    solicitationsCount: 0,
    vendorsCount: 0,
    progress: 15,
    description: "Modernization of legacy IT systems including cloud migration, cybersecurity enhancements, and disaster recovery capabilities.",
    team: [
      { userId: "user-001", role: "Lead" },
      { userId: "user-004", role: "IT Security" }
    ],
    budget: "$8.2M",
    timeline: "Q2 2026 - Q4 2027"
  }
];

export const solicitations: Solicitation[] = [
  {
    id: "sol-001",
    projectId: "proj-001",
    number: "RFP-2024-BH-001",
    title: "Behavioral Health Services - Community Crisis Intervention",
    template: "Professional Services Solicitation v2.0",
    status: "published",
    version: "1.0",
    createdDate: "2025-10-15",
    publishedDate: "2025-11-01",
    responseDeadline: "2025-12-15",
    evaluationCriteria: [
      { name: "Technical Approach", weight: 40 },
      { name: "Cost", weight: 30 },
      { name: "Past Performance", weight: 20 },
      { name: "Staffing Qualifications", weight: 10 }
    ],
    sections: [
      {
        id: "sec-001",
        title: "Background & Purpose",
        content: "The Texas Health and Human Services Commission seeks qualified vendors to provide comprehensive behavioral health crisis intervention services as mandated by House Bill 1234. This solicitation encompasses 24/7 crisis hotline operations, mobile crisis response teams, and community-based care coordination services across all 254 Texas counties.",
        aiGenerated: true,
        sources: ["HB-1234 Section 2.1", "Policy Document p.5"]
      },
      {
        id: "sec-002",
        title: "Scope of Work",
        content: "The vendor shall provide comprehensive behavioral health crisis services including: 1) 24/7 toll-free crisis hotline with average response time under 5 minutes; 2) Mobile crisis response teams deployed within 60 minutes in urban areas and 120 minutes in rural areas; 3) Crisis stabilization services; 4) Care coordination with existing mental health providers; 5) Data collection and reporting on all crisis interventions.",
        aiGenerated: true,
        sources: ["HB-1234 Section 3.2", "Technical Requirements p.12-15"]
      },
      {
        id: "sec-003",
        title: "Deliverables",
        content: "Monthly service reports, quarterly performance dashboards, annual quality improvement plans, staff training documentation, compliance certifications, and incident reports for all critical events.",
        aiGenerated: true,
        sources: ["Performance Standards p.8-10"]
      },
      {
        id: "sec-004",
        title: "Evaluation Criteria",
        content: "Technical Approach (40%): Methodology, service delivery model, and innovation. Cost (30%): Total cost of ownership and value proposition. Past Performance (20%): Relevant experience and client references. Staffing Qualifications (10%): Professional credentials and experience levels.",
        aiGenerated: true,
        sources: ["Evaluation Guidelines p.3-4"]
      },
      {
        id: "sec-005",
        title: "Terms & Conditions",
        content: "Contract term: 36 months with two 12-month renewal options. Payment terms: Net 30. Insurance: $5M general liability, $2M professional liability. Compliance: SOC 2 Type II certification required within 90 days of contract start. Termination: 90-day notice for convenience, immediate for cause.",
        aiGenerated: true,
        sources: ["Standard Contract Terms v3.0", "HB-1234 Compliance Requirements"]
      }
    ]
  }
];

export const vendors: Vendor[] = [
  {
    id: "vend-001",
    name: "Accenture",
    solicitationId: "sol-001",
    submissionDate: "2025-12-10",
    status: "under-review",
    analysisStatus: "complete",
    documents: [
      {
        id: "doc-001",
        name: "Technical Proposal.pdf",
        type: "Technical Proposal",
        uploadDate: "2025-12-10",
        size: "4.2 MB",
        pages: 87,
        status: "analyzed"
      },
      {
        id: "doc-002",
        name: "Cost Proposal.xlsx",
        type: "Financial Proposal",
        uploadDate: "2025-12-10",
        size: "856 KB",
        pages: 12,
        status: "analyzed"
      },
      {
        id: "doc-003",
        name: "Staff Resumes.pdf",
        type: "Staff Qualifications",
        uploadDate: "2025-12-10",
        size: "6.8 MB",
        pages: 142,
        status: "analyzed"
      },
      {
        id: "doc-004",
        name: "Insurance Certificate.pdf",
        type: "Insurance Certificate",
        uploadDate: "2025-12-10",
        size: "245 KB",
        pages: 2,
        status: "analyzed"
      }
    ],
    analysis: {
      overallScore: 78,
      scores: {
        technical: 82,
        cost: 75,
        pastPerformance: 88,
        staffing: 68
      },
      requirementsMet: 87,
      requirementsTotal: 100,
      gaps: [
        {
          id: "gap-001",
          requirement: "SOC 2 Type II Certification",
          severity: "high",
          description: "Vendor provided SOC 2 Type I but solicitation requires Type II",
          impact: "May not meet security compliance requirements for PHI handling"
        },
        {
          id: "gap-002",
          requirement: "24/7 Crisis Hotline with <5 min response",
          severity: "medium",
          description: "Vendor proposes <10 min response time for rural areas",
          impact: "Does not fully meet service level requirements for rural populations"
        }
      ],
      valueAdds: [
        {
          id: "va-001",
          description: "Mobile crisis response units in addition to hotline",
          benefit: "Enhanced service delivery beyond requirements",
          costImpact: "Included in base cost",
          rating: 5
        },
        {
          id: "va-002",
          description: "AI-powered reporting dashboard for real-time metrics",
          benefit: "Improved visibility into service utilization",
          costImpact: "$50,000 additional",
          rating: 4
        }
      ],
      comments: [
        {
          id: "comment-001",
          requirement: "SOC 2 Type II Certification",
          comment: "Vendor confirmed they can upgrade to Type II certification within 30 days",
          resolved: true
        },
        {
          id: "comment-002",
          requirement: "24/7 Crisis Hotline with <5 min response",
          comment: "Clarification received on rural response time expectations",
          resolved: true
        }
      ],
      commitments: [
        {
          requirement: "Crisis response time",
          commitment: "Average 8-minute response to crisis calls, 90-minute mobile deployment",
          source: "Technical Proposal p.23",
          complianceStatus: "partial"
        },
        {
          requirement: "Staffing qualifications",
          commitment: "All crisis counselors licensed LCSW with minimum 3 years experience",
          source: "Staff Resumes p.1-142",
          complianceStatus: "met"
        }
      ]
    }
  },
  {
    id: "vend-002",
    name: "Capgemini",
    solicitationId: "sol-001",
    submissionDate: "2025-12-12",
    status: "under-review",
    analysisStatus: "complete",
    documents: [
      {
        id: "doc-005",
        name: "Technical Approach.pdf",
        type: "Technical Proposal",
        uploadDate: "2025-12-12",
        size: "3.8 MB",
        pages: 95,
        status: "analyzed"
      },
      {
        id: "doc-006",
        name: "Cost Breakdown.xlsx",
        type: "Financial Proposal",
        uploadDate: "2025-12-12",
        size: "1.2 MB",
        pages: 18,
        status: "analyzed"
      }
    ],
    analysis: {
      overallScore: 72,
      scores: {
        technical: 75,
        cost: 68,
        pastPerformance: 80,
        staffing: 85
      },
      requirementsMet: 92,
      requirementsTotal: 100,
      gaps: [
        {
          id: "gap-003",
          requirement: "Insurance certificate valid through contract term",
          severity: "high",
          description: "Current certificate expires before contract start date",
          impact: "Cannot proceed without updated certificate"
        }
      ],
      valueAdds: [],
      comments: [],
      commitments: []
    }
  },
  {
    id: "vend-003",
    name: "TCS (Tata Consultancy Services)",
    solicitationId: "sol-001",
    submissionDate: "2025-12-11",
    status: "under-review",
    analysisStatus: "complete",
    documents: [
      {
        id: "doc-007",
        name: "Service Delivery Plan.pdf",
        type: "Technical Proposal",
        uploadDate: "2025-12-11",
        size: "5.1 MB",
        pages: 112,
        status: "analyzed"
      }
    ],
    analysis: {
      overallScore: 81,
      scores: {
        technical: 88,
        cost: 82,
        pastPerformance: 85,
        staffing: 78
      },
      requirementsMet: 95,
      requirementsTotal: 100,
      gaps: [],
      valueAdds: [
        {
          id: "va-003",
          description: "Integration with existing state EHR systems",
          benefit: "Seamless data flow, reduced duplication",
          costImpact: "Included in base cost",
          rating: 5
        }
      ],
      comments: [],
      commitments: []
    }
  }
];

export const contracts: Contract[] = [
  {
    id: "contract-001",
    number: "HHS-2024-BH-0012",
    title: "Behavioral Health Crisis Services",
    vendor: "Accenture",
    status: "active",
    value: 8500000,
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    termMonths: 24,
    programArea: "Behavioral Health",
    contractType: "Professional Services",
    tags: ["Behavioral Health", "HB-1234", "FY 2026", "High Value"],
    renewalOptions: "2 x 1-year extensions",
    parties: {
      agency: "Texas Health & Human Services Commission",
      vendor: "Accenture Federal Services LLC"
    },
    keyTerms: {
      paymentSchedule: "Monthly",
      terminationNotice: "90 days",
      penalties: "$5,000 per day for late deliverables",
      insuranceRequired: "$5M general liability"
    },
    deliverables: [
      {
        id: "del-001",
        name: "Project Kickoff Meeting",
        dueDate: "2026-01-05",
        status: "completed",
        completedDate: "2026-01-05",
        party: "both"
      },
      {
        id: "del-002",
        name: "Implementation Plan",
        dueDate: "2026-01-31",
        status: "in-progress",
        party: "vendor"
      },
      {
        id: "del-003",
        name: "Staff Onboarding Complete",
        dueDate: "2026-02-15",
        status: "not-started",
        party: "vendor"
      },
      {
        id: "del-004",
        name: "Quarterly Report Q1",
        dueDate: "2026-03-31",
        status: "not-started",
        party: "vendor"
      }
    ],
    amendments: [],
    documents: [
      {
        id: "cdoc-001",
        name: "Executed Contract.pdf",
        type: "Executed Contract",
        uploadDate: "2025-12-20",
        signatures: { agency: true, vendor: true }
      },
      {
        id: "cdoc-002",
        name: "Insurance Certificate.pdf",
        type: "Insurance Certificate",
        uploadDate: "2025-12-15",
        expirationDate: "2026-12-15"
      }
    ]
  },
  {
    id: "contract-002",
    number: "HHS-2023-IT-0045",
    title: "IT Infrastructure Support Services",
    vendor: "Capgemini",
    status: "active",
    value: 6200000,
    startDate: "2024-03-01",
    endDate: "2026-02-28",
    termMonths: 24,
    programArea: "IT Services",
    contractType: "Professional Services",
    tags: ["IT Services", "SB-890", "FY 2024"],
    renewalOptions: "1 x 2-year extension",
    parties: {
      agency: "Texas Health & Human Services Commission",
      vendor: "Capgemini Government Solutions LLC"
    },
    keyTerms: {
      paymentSchedule: "Monthly",
      terminationNotice: "60 days",
      penalties: "$2,500 per day for service level failures",
      insuranceRequired: "$3M professional liability"
    },
    deliverables: [
      {
        id: "del-005",
        name: "Quarterly Report Q3 2025",
        dueDate: "2025-09-30",
        status: "overdue",
        party: "vendor",
        daysOverdue: 57
      }
    ],
    amendments: [
      {
        id: "amend-001",
        number: "Amendment #1",
        date: "2025-03-15",
        reason: "Budget increase per scope expansion",
        changes: "Budget increased from $5.8M to $6.2M",
        status: "executed"
      }
    ],
    documents: [
      {
        id: "cdoc-003",
        name: "Executed Contract.pdf",
        type: "Executed Contract",
        uploadDate: "2024-02-25",
        signatures: { agency: true, vendor: true }
      }
    ]
  }
];

export const alerts: Alert[] = [
  {
    id: "alert-001",
    type: "renewal",
    priority: "high",
    title: "Contract Renewal Due in 30 Days",
    contractId: "contract-002",
    contractNumber: "HHS-2023-IT-0045",
    details: "Contract expires Feb 28, 2026. Review performance and initiate renewal decision.",
    dateTriggered: "2025-11-25",
    status: "active",
    expirationDate: "2026-02-28"
  },
  {
    id: "alert-002",
    type: "compliance",
    priority: "high",
    title: "Insurance Certificate Expiring Soon",
    contractId: "contract-001",
    contractNumber: "HHS-2024-BH-0012",
    details: "General Liability Insurance expires Dec 15, 2025 (20 days). Vendor notification required.",
    dateTriggered: "2025-11-25",
    status: "active",
    expirationDate: "2025-12-15",
    documentType: "Insurance Certificate"
  },
  {
    id: "alert-003",
    type: "milestone",
    priority: "high",
    title: "Deliverable Overdue",
    contractId: "contract-002",
    contractNumber: "HHS-2023-IT-0045",
    details: "Quarterly Report Q3 2025 was due Sep 30, 2025 (57 days overdue). Penalties may apply: $2,500/day after 30-day grace.",
    dateTriggered: "2025-10-30",
    status: "active",
    daysOverdue: 57,
    penaltyAmount: 135000
  },
  {
    id: "alert-004",
    type: "legislative",
    priority: "medium",
    title: "Bill Amendment Affects 3 Contracts",
    bill: "HB-1234 Amendment #2",
    dateAmended: "2025-11-20",
    changeSummary: "New data encryption standards for protected health information (PHI)",
    affectedContracts: ["contract-001", "contract-003", "contract-007"],
    details: "Amendment requires AES-256 encryption for all PHI data at rest and in transit. Affected contracts may require amendments to include new security requirements.",
    dateTriggered: "2025-11-21",
    status: "active"
  }
];

export const comments: Comment[] = [
  {
    id: "comment-001",
    documentId: "sol-001",
    sectionId: "sec-002",
    userId: "user-002",
    text: "The scope of work section needs more detail on service delivery locations. Please specify all 10 rural counties.",
    timestamp: "2025-11-20T10:30:00Z",
    resolved: false,
    mentions: ["user-001"],
    textSelection: { start: 245, end: 312 }
  },
  {
    id: "comment-002",
    documentId: "sol-001",
    sectionId: "sec-005",
    userId: "user-003",
    text: "Updated indemnification clause to align with new state policy effective Jan 2026.",
    timestamp: "2025-11-22T14:15:00Z",
    resolved: true,
    mentions: [],
    textSelection: { start: 1024, end: 1156 }
  }
];

export const activities: Activity[] = [
  {
    id: "act-001",
    userId: "user-003",
    action: "approved",
    targetType: "solicitation",
    targetId: "sol-001",
    targetName: "Solicitation #RFP-2024-BH-001",
    timestamp: "2025-11-25T14:30:00Z",
    details: "Legal review approved with minor comments"
  },
  {
    id: "act-002",
    userId: "system",
    action: "completed",
    targetType: "analysis",
    targetId: "vend-001",
    targetName: "Vendor: Accenture",
    timestamp: "2025-11-25T09:15:00Z",
    details: "AI analysis completed in 1.8 minutes"
  },
  {
    id: "act-003",
    userId: "user-003",
    action: "commented",
    targetType: "contract",
    targetId: "contract-001",
    targetName: "Contract #HHS-2024-BH-0012",
    timestamp: "2025-11-24T16:45:00Z",
    details: "Added comment on Terms & Conditions section"
  }
];

export const dashboardData: DashboardData = {
  user: users[0],
  stats: {
    activeProjects: 8,
    pendingApprovals: 3,
    upcomingRenewals: 12,
    vendorResponses: 5
  },
  tasks: [
    {
      id: 1,
      type: "review",
      title: "Review solicitation draft for Behavioral Health RFP",
      project: "Behavioral Health Services 2026",
      comments: 2,
      dueDate: "2025-11-28",
      priority: "high"
    },
    {
      id: 2,
      type: "approval",
      title: "Approve contract amendment for Accenture",
      project: "Behavioral Health Crisis Services",
      comments: 0,
      dueDate: "2025-11-29",
      priority: "high"
    },
    {
      id: 3,
      type: "evaluation",
      title: "Evaluate vendor responses for IT Services",
      project: "IT Infrastructure Modernization",
      comments: 3,
      dueDate: "2025-12-01",
      priority: "medium"
    },
    {
      id: 4,
      type: "review",
      title: "Finalize scope of work for Facilities Management",
      project: "State Facilities Maintenance 2026",
      comments: 1,
      dueDate: "2025-12-05",
      priority: "medium"
    },
    {
      id: 5,
      type: "approval",
      title: "Approve budget increase for Q4 IT Services",
      project: "IT Infrastructure Support Services",
      comments: 0,
      dueDate: "2025-12-10",
      priority: "low"
    }
  ],
  activity: activities
};