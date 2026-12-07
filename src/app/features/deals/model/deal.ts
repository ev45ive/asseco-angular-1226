import { Task } from './task';

export type DealStage = 'new' | 'negotiation' | 'proposal' | 'closed-won' | 'closed-lost';

// type Result = Task | Deal;
// const res: Result = {} as Result;

// class Deal{}
// new Deal() 
// instanceof Deal

export interface Deal {
  id: string;
  title: string;
  description: string;
  stage: DealStage;
  value: number;
  contactName: string;
  public: boolean;
  tasks?: Task[];
}
