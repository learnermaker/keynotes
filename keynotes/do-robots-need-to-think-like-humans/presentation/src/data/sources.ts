/**
 * Mirror of references/SOURCE_REGISTER.md (research snapshot 10 Dec 2026).
 * The register is the source of truth — update it first, then this file.
 */
export type SourceType = 'survey' | 'preprint' | 'benchmark' | 'vendor' | 'lab' | 'company' | 'analyst' | 'review';

export interface Source {
  id: string;
  short: string;
  title: string;
  date: string;
  type: SourceType;
  url: string;
  caution: string;
}

export const SOURCES: Record<string, Source> = {
  R01: { id: 'R01', short: 'Kirchner, Purschke & Knoll', title: 'A survey of world models for physical AI with uncertainty representation and control', date: '3 Sep 2026', type: 'survey', url: 'https://link.springer.com/article/10.1007/s44163-026-02122-1', caution: 'Survey synthesis; not a new robot capability demonstration.' },
  R02: { id: 'R02', short: 'Hou et al.', title: 'World model for robot learning: A comprehensive survey', date: '28 Sep 2026', type: 'survey', url: 'https://journals.sagepub.com/doi/10.1177/02783649261488980', caution: 'Check final publication metadata before precise claims.' },
  R03: { id: 'R03', short: 'Wang & Wang', title: 'World Models for Robotic Manipulation: A Survey', date: '31 Aug 2026', type: 'survey', url: 'https://onlinelibrary.wiley.com/doi/10.1002/smb2.70053', caution: 'Review article; inspect cited primary studies for capability claims.' },
  R04: { id: 'R04', short: 'Lu et al.', title: 'World-Action Models for Robot Learning and Control: A Survey', date: '13 Sep 2026', type: 'preprint', url: 'https://arxiv.org/abs/2609.16074', caution: 'Preprint; terminology is emerging, not universally standard.' },
  R05: { id: 'R05', short: 'Jiang et al.', title: 'RoboWM-Bench', date: '21 Apr 2026', type: 'benchmark', url: 'https://arxiv.org/abs/2604.19092', caution: 'Findings apply to tested models, tasks and protocol.' },
  R06: { id: 'R06', short: 'RoboWM-Bench project page', title: 'RoboWM-Bench project page (CVPR 2026 workshop)', date: '2026', type: 'benchmark', url: 'https://robowm-bench.github.io/RoboWM-Bench/', caution: 'Use exact award wording from project/workshop source.' },
  R07: { id: 'R07', short: 'NVIDIA', title: 'NVIDIA Launches Cosmos 3, the open frontier foundation model for Physical AI', date: '31 May 2026', type: 'vendor', url: 'https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai', caution: 'Vendor claims; not independent proof of general capability.' },
  R08: { id: 'R08', short: 'Google DeepMind', title: 'Introducing Genie 4', date: '27 Oct 2026', type: 'lab', url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-genie-4/', caution: 'Interactive visual world simulation ≠ validated physics simulation or deployed robot training.' },
  R09: { id: 'R09', short: 'Figure AI', title: 'Figure 02 contributed to production of 30,000 cars at BMW', date: '19 Nov 2025', type: 'company', url: 'https://www.figure.ai/news/production-at-bmw', caution: 'Company-reported; bounded sheet-metal loading task; Figure 02 since retired.' },
  R10: { id: 'R10', short: 'BMW Group', title: 'Leipzig debut: BMW Group introduces humanoid robots – a first in Germany', date: '21 Sep 2026', type: 'company', url: 'https://www.bmwgroup.com/en/news/general/2026/humanoid-robot-in-leipzig.html', caution: 'AEON Leipzig is a separate programme; do not attribute Spartanburg metrics to it.' },
  R11: { id: 'R11', short: 'Gartner', title: 'Fewer than 20 companies will scale humanoid robots for manufacturing and supply chain by 2028', date: '21 Jan 2026', type: 'analyst', url: 'https://www.gartner.com/en/newsroom/press-releases/2026-01-21-gartner-predicts-fewer-than-20-companies-will-scale-humanoid-robots-for-manufacturing-and-supply-chain-to-production-stage-by-2028', caution: 'A forecast, not an observed outcome.' },
  R12: { id: 'R12', short: 'Gao et al.', title: 'Physical AI: A Survey of Models, Learning, Systems, and Open Challenges', date: '15 Oct 2026', type: 'preprint', url: 'https://arxiv.org/abs/2610.21171', caution: 'Preprint; verify status before citing as peer-reviewed.' },
  R13: { id: 'R13', short: 'Jena et al.', title: 'Do World Models Make Better Robots? A Survey of Evaluation Benchmarks for Predictive Embodied Intelligence', date: '30 Aug 2026', type: 'preprint', url: 'https://arxiv.org/abs/2609.29669', caution: "Counts follow the authors' taxonomy; not a census of all robotics evaluations." },
  R14: { id: 'R14', short: 'Ahmed, Bakhy & Baqer', title: 'A review of adaptive intelligence in tactile sensing robotic hands for human centered dexterous control', date: '28 May 2026', type: 'review', url: 'https://link.springer.com/article/10.1007/s44245-026-00275-y', caution: 'Review synthesis; benefits depend on sensor and controller quality.' },
  R15: { id: 'R15', short: 'Nguyen et al.', title: 'Mechanical Design Strategies of Dexterous Robotic Hands for Enhanced Precision Grasping: A Review', date: '30 Jul 2026', type: 'review', url: 'https://www.mdpi.com/2218-6581/15/8/146', caution: 'No single hand architecture is universally best.' },
  R16: { id: 'R16', short: 'Xu et al.', title: 'Research Progress on Variable Stiffness Methods Based on Mechanical and Non-Mechanical Adjustments', date: '2 Nov 2026', type: 'review', url: 'https://www.mdpi.com/2076-0825/15/11/576', caution: 'Stiffness adaptation has task-dependent trade-offs.' },
  R17: { id: 'R17', short: 'Ko', title: 'Sensing the Action: Rethinking Sensor Modalities and Multi-Modal Fusion in VLA Models for Robotic Manipulation', date: '3 Jun 2026', type: 'review', url: 'https://www.mdpi.com/1424-8220/26/11/3541', caution: 'Technical survey; not a comparative trial of every modality.' },
  R18: { id: 'R18', short: 'Devulapally, Tumpa & Narayanan', title: 'A review of event-based vision sensor fusion: architectures, evaluation and robustness challenges', date: '2 Jul 2026', type: 'review', url: 'https://iopscience.iop.org/article/10.1088/2634-4386/ae7f47', caution: 'Event cameras are specialised, not universal replacements for frame cameras.' },
  R19: { id: 'R19', short: 'Gu et al.', title: 'A survey on robotic manipulation of deformable objects', date: '1 Oct 2026', type: 'survey', url: 'https://www.sciencedirect.com/science/article/pii/S0925231226014566', caution: 'Frontier framing, not proof that deformable manipulation is solved.' },
  R20: { id: 'R20', short: 'Ge et al.', title: 'Recent advancements in tactile sensors for robotic manipulation based on the piezoelectric and triboelectric effects: A review', date: '16 Aug 2026', type: 'review', url: 'https://www.sciencedirect.com/science/article/pii/S0924424726004723', caution: 'Not all designs are commercially mature.' },
};

export const TYPE_LABEL: Record<SourceType, string> = {
  survey: 'Research survey',
  preprint: 'arXiv preprint',
  benchmark: 'Benchmark',
  vendor: 'Vendor announcement',
  lab: 'Lab announcement',
  company: 'Company account',
  analyst: 'Analyst forecast',
  review: 'Research review',
};
