// Public API of the deals feature. Must not re-export anything that imports the contacts feature.
export type { Deal, DealStage } from './model/deal';
export type { Task, TaskPriority } from './model/task';
export { DealStageLabel } from './model/deal-stage-config';
export { DealStageBadge } from './ui/deal-stage-badge/deal-stage-badge';
