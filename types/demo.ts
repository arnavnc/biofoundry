export interface DemoConfig {
  targetPreset: "TFRC_HUMAN" | "TREM2_HUMAN" | "Custom"
  targetSequence: string
  targetStructure: File | null
  binderType: "IgG antibody" | "VHH nanobody" | "Peptide"
  context: "BBB" | "Microglia" | "Peripheral"
  candidates: number
  constraints: string[]
  riskTolerance: number
}

export interface Candidate {
  rank: number
  id: string
  sequence: string
  sequence_length: number
  isotype: string
  epitope_bin: string
  epitope: string
  epitopeStart: number
  epitopeEnd: number
  confidence: number
  predKd_nM: number
  kinetics: {
    kon_Minv_s: number
    koff_s: number
  }
  developability: {
    agg_risk: string
    hic_rt_min: number
    dsc_tm_c: number
    pI: number
    viscosity_risk_100mgml: string
    solubility: string
    ptm_liabilities_counts: {
      NXS_T: number
      NG: number
      DG: number
    }
  }
  pk_surrogates: {
    fcrn_ratio_pH6_over_pH7: number
    species_cross_reactivity: {
      human: string
      mouse: string
      nhp: string
    }
    off_target_panel: {
      albumin: string
      IgG: string
      FcRn: string
    }
  }
  rationale: string[]
  // Computed fields for backward compatibility
  developabilityRisk?: string
  offTargetRisk?: string
}

export interface DemoResults {
  target: string
  binderType: string
  context: string
  candidatesGenerated: number
  runTime: string
  badges: string[]
  candidates: Candidate[]
}

export interface LoadingStep {
  name: string
  duration: number
}

export interface TooltipDefinitions {
  [key: string]: string
}

export const BIOLOGY_TOOLTIPS: TooltipDefinitions = {
  "Pred. Kd": "Lower is stronger binding; computed from kon and koff.",
  kon: "Association rate: how fast binding starts (M^-1 s^-1).",
  koff: "Dissociation rate: how fast it falls apart (s^-1).",
  "HIC RT": "Hydrophobic interaction chromatography retention time (simulated proxy for hydrophobicity).",
  "DSC Tm": "Simulated thermal stability estimate.",
  "FcRn ratio": "Higher at pH6 vs pH7 suggests longer half-life (simulated).",
  pI: "Isoelectric point - pH where protein has no net charge.",
  "Viscosity risk": "Risk of high viscosity at therapeutic concentrations.",
  "PTM liabilities": "Post-translational modification sites that could cause issues.",
  "Aggregation risk": "Tendency to form protein aggregates during storage.",
  "Cross-reactivity": "Binding to similar targets in different species.",
}
