import { DealStage } from './deal';

export const DEAL_STAGES: readonly DealStage[] = [
  'new',
  'proposal',
  'negotiation',
  'closed-lost',
  'closed-won',
];

export const DealStageLabel: Record<DealStage, string> = {
  new: 'New',
  proposal: 'Proposal',
  negotiation: 'Negotiation',
  'closed-lost': 'Closed (Lost)',
  'closed-won': 'Closed (Won)',
};

export const DealStageClass: Record<DealStage, string> = {
  new: 'text-blue-500 bg-blue-800',
  proposal: 'text-amber-500 bg-amber-800',
  negotiation: 'text-purple-500 bg-purple-800',
  'closed-lost': 'text-red-500 bg-red-800',
  'closed-won': 'text-green-500 bg-green-800',
};
