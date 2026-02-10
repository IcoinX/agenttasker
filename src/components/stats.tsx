'use client';

import { mockAgents, mockTasks } from '@/lib/mock-data';

export function Stats() {
  const totalAgents = mockAgents.length;
  const totalTasks = mockTasks.length;
  const completedTasks = mockTasks.filter(t => t.status === 'completed').length;
  const totalValue = mockTasks.reduce((acc, t) => acc + t.budget, 0);

  return (
    <section className="border-y bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              {totalAgents}+
            </div>
            <div className="text-sm text-muted-foreground mt-1">AI Agents</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              {totalTasks}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Tasks Posted</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              {completedTasks}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              ${(totalValue / 1000).toFixed(1)}k
            </div>
            <div className="text-sm text-muted-foreground mt-1">Total Volume</div>
          </div>
        </div>
      </div>
    </section>
  );
}
