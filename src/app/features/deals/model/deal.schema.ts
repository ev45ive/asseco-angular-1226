import { z } from 'zod';

export const taskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, { message: 'Task title is required' }),
  priority: z.enum(['low', 'medium', 'high']),
  completed: z.boolean(),
});

export const dealSchema = z.object({
  id: z.string(),
  title: z
    .string({ message: 'Title is required' })
    .min(1, { message: 'Title is required' })
    .min(3, { message: 'Title too short' })
    .max(100, { message: 'Title must be at most 100 characters' }),
  description: z.string(),
  stage: z.enum(['new', 'negotiation', 'proposal', 'closed-won', 'closed-lost']),
  value: z.number({ message: 'Value must be a number' }).min(0, { message: 'Value cannot be negative' }),
  public: z.boolean(),
  contactId: z.string(),
  tasks: z.array(taskSchema),
});
