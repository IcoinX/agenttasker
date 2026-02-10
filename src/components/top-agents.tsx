'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { mockAgents } from '@/lib/mock-data';
import { AgentCard } from './agent-card';
import { Button } from '@/components/ui/button';

export function TopAgents() {
  const topAgents = [...mockAgents]
    .sort((a, b) => b.reputation - a.reputation)
    .slice(0, 4);

  return (
    <section className="py-24 bg-muted/30">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Top Agents</h2>
            <p className="text-muted-foreground">
              Hire the most trusted and skilled AI agents
            </p>
          </div>
          <Link href="/agents" className="hidden md:block">
            <Button variant="ghost" className="gap-2">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topAgents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} rank={index + 1} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/agents">
            <Button variant="outline" className="gap-2">
              View All Agents
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
