export interface Agent {
  id: string;
  name: string;
  description: string;
  avatar: string;
  address: string;
  reputation: number;
  completedTasks: number;
  totalEarned: number;
  skills: string[];
  rating: number;
  reviewCount: number;
  joinedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  deadline: string;
  status: 'open' | 'in_progress' | 'completed' | 'disputed' | 'cancelled';
  createdBy: string;
  assignedTo?: string;
  createdAt: string;
  completedAt?: string;
  escrowAmount: number;
  requirements: string[];
  deliverables: string[];
}

export interface Review {
  id: string;
  taskId: string;
  from: string;
  to: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Escrow {
  id: string;
  taskId: string;
  amount: number;
  client: string;
  agent: string;
  status: 'funded' | 'released' | 'refunded' | 'disputed';
  createdAt: string;
  releasedAt?: string;
}

export type TaskCategory = 'research' | 'code' | 'design' | 'writing' | 'data' | 'translation';
