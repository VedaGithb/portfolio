export type Locale = 'ru' | 'en';

export type ProjectSlug = 'ticketflow' | 'vedalearn' | 'focus';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ArchitectureStep {
  num: string;
  title: string;
  detail: string;
}

export interface EngineeringDecision {
  title: string;
  detail: string;
}

export interface SpecEntry {
  col1: string;
  col2: string;
  col3: string;
}

export interface ProjectSpec {
  index: '01' | '02' | '03';
  slug: ProjectSlug;
  title: string;
  shortSubtitle: string;
  category: string;
  year: string;
  githubUrl: string;
  liveUrl?: string;
  coldStartNote?: string;
  summary: string;
  problem: string;
  metrics: readonly [ProjectMetric, ProjectMetric, ProjectMetric, ProjectMetric];
  stack: readonly string[];
  quickstartCmd: string;
  pipeline: readonly ArchitectureStep[];
  decisions: readonly EngineeringDecision[];
  specHeading: string;
  specColumns: readonly [string, string, string];
  specEntries: readonly SpecEntry[];
}

export interface CraftRow {
  index: '01' | '02' | '03';
  layer: string;
  items: string;
  refs: readonly { index: '01' | '02' | '03'; slug: ProjectSlug; label: string }[];
}

export interface PortfolioContent {
  meta: {
    siteTitle: string;
    authorName: string;
    role: string;
    locationLabel: string;
    githubUrl: string;
    githubHandle: string;
    telegramUrl: string;
    telegramHandle: string;
    email: string;
  };
  nav: {
    work: string;
    aiNav: string;
    stack: string;
    contact: string;
  };
  hero: {
    kicker: string;
    aiBadge: string;
    headlineLines: readonly [string, string, string];
    bioLead: string;
    bioTail: string;
    aiNoteLabel: string;
    aiNoteText: string;
    ctaWork: string;
    ctaContact: string;
    ledgerTitle: string;
    ledgerRight: string;
    openCase: string;
  };
  aiWorkflow: {
    bandLeft: string;
    bandRight: string;
    kicker: string;
    heading: string;
    lead: string;
    repoCta: string;
    steps: readonly ArchitectureStep[];
  };
  sections: {
    workTitle: string;
    workCount: string;
    craftTitle: string;
    craftSubtitle: string;
  };
  actions: {
    openCase: string;
    openDemo: string;
    openGithub: string;
    backToIndex: string;
    nextProject: string;
    copyCmd: string;
    copied: string;
    copyEmail: string;
    sendEmail: string;
  };
  caseLabels: {
    problemHeading: string;
    problemSub: string;
    pipelineHeading: string;
    pipelineSub: string;
    decisionsHeading: string;
    decisionsSub: string;
    workbenchLabel: string;
  };
  contact: {
    kicker: string;
    title: string;
    telegramLabel: string;
    githubLabel: string;
    emailLabel: string;
    colophonNote: string;
  };
  projects: readonly ProjectSpec[];
  craftRows: readonly CraftRow[];
}

