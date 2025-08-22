import type { DemoConfig, DemoResults, Candidate } from "@/types/demo"

// Comprehensive scenario data with realistic biology metrics
const DATA = {
  meta: {
    version: "2.0",
    key_format: "<targetPreset>|<binderType>|<context>",
    notes: "All numbers are simulated for demo realism. Kd computed from kinetics.",
  },
  scenarios: {
    "TFRC_HUMAN|VHH nanobody|BBB": {
      summary: {
        target: "TFRC (Transferrin Receptor, human)",
        binderType: "VHH nanobody",
        context: "BBB",
        runtime_s: 2,
      },
      candidates: [
        {
          rank: 1,
          id: "BF-VHH-001",
          sequence: "QVQLVESGGGLVQAGGSLRLSCAASGFTFSSYAMGWFRQAPGKEREFVAAISWSGGSTYYADSVKGRFTISRDNAKNTVYLQMNSLKPEDTAVYYCAAKLLGSSRYDALWGQGTQVTVSS",
          sequence_length: 120,
          isotype: "VHH",
          epitope_bin: "A",
          epitope: "Helix A (67–85)",
          epitopeStart: 67,
          epitopeEnd: 85,
          confidence: 0.81,
          kinetics: { kon_Minv_s: 5.0e5, koff_s: 1.2e-3 },
          developability: {
            agg_risk: "Low",
            hic_rt_min: 6.8,
            dsc_tm_c: 72.0,
            pI: 7.2,
            viscosity_risk_100mgml: "Low",
            solubility: "High",
            ptm_liabilities_counts: { NXS_T: 0, NG: 0, DG: 0 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 8.1,
            species_cross_reactivity: { human: "Y", mouse: "Y", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "Low" },
          },
          rationale: [
            "Kinetics consistent with strong binding (kon: 5.0×10⁵ M⁻¹s⁻¹, koff: 1.2×10⁻³ s⁻¹).",
            "Favorable hydrophobicity profile (HIC RT: 6.8 min) and high thermal stability (Tm: 72°C).",
            "Low off-target risk and excellent FcRn ratio (8.1) for extended half-life.",
          ],
        },
        {
          rank: 2,
          id: "BF-VHH-004",
          sequence: "QVQLVESGGGLVQAGGSLRLSCAASGFTFSSYAMGWFRQAPGKEREFVAAISWSGGSTYYADSVKGRFTISRDNAKNTVYLQMNSLKPEDTAVYYCAAKLLGSSRYDALWGQGTQVTVS",
          sequence_length: 119,
          isotype: "VHH",
          epitope_bin: "A",
          epitope: "Helix A (67–85)",
          epitopeStart: 67,
          epitopeEnd: 85,
          confidence: 0.87,
          kinetics: { kon_Minv_s: 6.0e5, koff_s: 1.7e-3 },
          developability: {
            agg_risk: "Low",
            hic_rt_min: 7.1,
            dsc_tm_c: 70.5,
            pI: 7.6,
            viscosity_risk_100mgml: "Low",
            solubility: "High",
            ptm_liabilities_counts: { NXS_T: 0, NG: 0, DG: 1 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 7.6,
            species_cross_reactivity: { human: "Y", mouse: "Y", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "Low" },
          },
          rationale: [
            "High ensemble confidence (0.87) across multiple model seeds.",
            "Robust epitope bin A binding with excellent consistency.",
            "One DG liability motif detected; otherwise clean developability profile.",
          ],
        },
        {
          rank: 3,
          id: "BF-VHH-002",
          sequence: "VHH_PLACEHOLDER_118AA",
          sequence_length: 118,
          isotype: "VHH",
          epitope_bin: "B",
          epitope: "Loop (142–155)",
          epitopeStart: 142,
          epitopeEnd: 155,
          confidence: 0.82,
          kinetics: { kon_Minv_s: 4.5e5, koff_s: 2.7e-3 },
          developability: {
            agg_risk: "Medium",
            hic_rt_min: 8.4,
            dsc_tm_c: 68.0,
            pI: 8.3,
            viscosity_risk_100mgml: "Medium",
            solubility: "Medium",
            ptm_liabilities_counts: { NXS_T: 0, NG: 1, DG: 0 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 6.9,
            species_cross_reactivity: { human: "Y", mouse: "N", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "Low" },
          },
          rationale: [
            "Loop epitope with moderate hydrophobicity.",
            "Slightly elevated viscosity risk due to higher pI.",
            "One liability motif flagged.",
          ],
        },
      ],
    },

    "TREM2_HUMAN|Peptide|Microglia": {
      summary: {
        target: "TREM2 (human)",
        binderType: "Peptide",
        context: "Microglia",
        runtime_s: 2,
      },
      candidates: [
        {
          rank: 1,
          id: "BF-PEP-003",
          sequence: "H-AVQDGKTYLNTWQ-NH2",
          sequence_length: 14,
          isotype: "Peptide",
          epitope_bin: "C",
          epitope: "Surface patch (38–50)",
          epitopeStart: 38,
          epitopeEnd: 50,
          confidence: 0.84,
          kinetics: { kon_Minv_s: 3.0e5, koff_s: 3.7e-3 },
          developability: {
            agg_risk: "Low",
            hic_rt_min: 3.2,
            dsc_tm_c: 54.0,
            pI: 6.5,
            viscosity_risk_100mgml: "Low",
            solubility: "High",
            ptm_liabilities_counts: { NXS_T: 0, NG: 0, DG: 0 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 1.0,
            species_cross_reactivity: { human: "Y", mouse: "Y", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "N/A (peptide)" },
          },
          rationale: [
            "Short soluble motif (14 AA) with optimal charge profile (pI: 6.5).",
            "Excellent kinetics for peptide binder (kon: 3.0×10⁵ M⁻¹s⁻¹, koff: 3.7×10⁻³ s⁻¹).",
            "Clean developability profile with no PTM liabilities detected.",
          ],
        },
        {
          rank: 2,
          id: "BF-PEP-011",
          sequence: "H-DPNLRGSVFETAK-NH2",
          sequence_length: 13,
          isotype: "Peptide",
          epitope_bin: "C",
          epitope: "Groove (112–124)",
          epitopeStart: 112,
          epitopeEnd: 124,
          confidence: 0.78,
          kinetics: { kon_Minv_s: 2.5e5, koff_s: 4.7e-3 },
          developability: {
            agg_risk: "Medium",
            hic_rt_min: 4.1,
            dsc_tm_c: 52.0,
            pI: 6.9,
            viscosity_risk_100mgml: "Low",
            solubility: "High",
            ptm_liabilities_counts: { NXS_T: 0, NG: 1, DG: 0 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 1.0,
            species_cross_reactivity: { human: "Y", mouse: "Y", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "N/A (peptide)" },
          },
          rationale: [
            "Balanced chemistry with one potential liability motif.",
            "Consistent rank across seeds.",
            "Good solubility profile.",
          ],
        },
        {
          rank: 3,
          id: "BF-PEP-018",
          sequence: "H-XXPEPTIDE_PLACEHOLDER-NH2",
          sequence_length: 12,
          isotype: "Peptide",
          epitope_bin: "D",
          epitope: "Loop (71–82)",
          epitopeStart: 71,
          epitopeEnd: 82,
          confidence: 0.76,
          kinetics: { kon_Minv_s: 2.0e5, koff_s: 5.8e-3 },
          developability: {
            agg_risk: "Low",
            hic_rt_min: 3.5,
            dsc_tm_c: 50.0,
            pI: 7.0,
            viscosity_risk_100mgml: "Low",
            solubility: "Medium",
            ptm_liabilities_counts: { NXS_T: 0, NG: 0, DG: 0 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 1.0,
            species_cross_reactivity: { human: "Y", mouse: "N", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "N/A (peptide)" },
          },
          rationale: [
            "Accessible loop epitope.",
            "Moderate solubility; otherwise clean.",
            "Conservative off-target profile.",
          ],
        },
      ],
    },

    DEFAULT: {
      summary: {
        target: "Custom Target",
        binderType: "VHH nanobody",
        context: "Peripheral",
        runtime_s: 2,
      },
      candidates: [
        {
          rank: 1,
          id: "BF-DEFAULT-001",
          sequence: "SEQUENCE_PLACEHOLDER",
          sequence_length: 120,
          isotype: "VHH",
          epitope_bin: "A",
          epitope: "Surface patch (50–70)",
          epitopeStart: 50,
          epitopeEnd: 70,
          confidence: 0.78,
          kinetics: { kon_Minv_s: 2.0e5, koff_s: 1.6e-3 },
          developability: {
            agg_risk: "Medium",
            hic_rt_min: 7.0,
            dsc_tm_c: 65.0,
            pI: 7.5,
            viscosity_risk_100mgml: "Low",
            solubility: "Medium",
            ptm_liabilities_counts: { NXS_T: 0, NG: 0, DG: 0 },
          },
          pk_surrogates: {
            fcrn_ratio_pH6_over_pH7: 6.0,
            species_cross_reactivity: { human: "Y", mouse: "Y", nhp: "Y" },
            off_target_panel: { albumin: "Low", IgG: "Low", FcRn: "Low" },
          },
          rationale: [
            "Reasonable contact with acceptable developability.",
            "Baseline confidence for custom target.",
            "Clean liability profile.",
          ],
        },
      ],
    },
  },
}

function computeKdFromKinetics(kon: number, koff: number): number {
  return Math.round((koff / kon) * 1e9 * 10) / 10
}

function getSequenceLength(sequence: string): number {
  const match = sequence.match(/(\d+)AA/)
  return match ? Number.parseInt(match[1]) : sequence.length
}

function getRiskColor(risk: string): string {
  switch (risk.toLowerCase()) {
    case "low":
      return "text-green-600 bg-green-50"
    case "medium":
    case "med":
      return "text-amber-600 bg-amber-50"
    case "high":
      return "text-gray-600 bg-gray-50"
    default:
      return "text-gray-600 bg-gray-50"
  }
}

// Create a deterministic seed from configuration
function createSeed(config: DemoConfig): number {
  const seedString = `${config.targetPreset}-${config.binderType}-${config.context}-${config.candidates}-${config.constraints.sort().join(",")}-${config.riskTolerance}`
  let hash = 0
  for (let i = 0; i < seedString.length; i++) {
    const char = seedString.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash)
}

// Seeded random number generator
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

export function generateResults(config: DemoConfig): DemoResults {
  if (config.targetPreset === "Custom" && !config.targetSequence.trim()) {
    throw new Error("Please provide a target preset or sequence.")
  }

  if (config.targetStructure && config.targetStructure.size > 10 * 1024 * 1024) {
    throw new Error("Structure file is too large for the demo.")
  }

  const key = `${config.targetPreset}|${config.binderType}|${config.context}`
  const scenario = DATA.scenarios[key] ?? DATA.scenarios.DEFAULT

  const seed = createSeed(config)
  const requestedCount = Math.min(config.candidates, scenario.candidates.length)

  const candidates: Candidate[] = []
  for (let i = 0; i < requestedCount; i++) {
    const baseCandidate = scenario.candidates[i]
    const variation = seededRandom(seed + i)

    // Compute Kd from kinetics for internal consistency
    const predKd_nM = computeKdFromKinetics(baseCandidate.kinetics.kon_Minv_s, baseCandidate.kinetics.koff_s)

    candidates.push({
      ...baseCandidate,
      predKd_nM,
      // Add computed fields for UI display
      developabilityRisk: baseCandidate.developability.agg_risk,
      offTargetRisk: Object.values(baseCandidate.pk_surrogates.off_target_panel).includes("High")
        ? "High"
        : Object.values(baseCandidate.pk_surrogates.off_target_panel).includes("Medium")
          ? "Medium"
          : "Low",
    })
  }

  return {
    target: scenario.summary.target,
    binderType: config.binderType,
    context: config.context,
    candidatesGenerated: candidates.length,
    runTime: `${scenario.summary.runtime_s}s`,
    badges: config.constraints.slice(0, 3), // Show first 3 constraints as badges
    candidates,
  }
}

export { computeKdFromKinetics, getSequenceLength, getRiskColor }
