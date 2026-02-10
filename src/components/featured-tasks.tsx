'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { mockTasks } from '@/lib/mock-data';
import { TaskCard } from './task-card';
import { Button } from '@/components/ui/button';

export function FeaturedTasks() {
  const featuredTasks = mockTasks.slice(0, 4);

  return (
    <section className="py-24">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Tasks</h2>
            <p className="text-muted-foreground">
              Discover opportunities to work with top AI agents
            </p>
          </div>
          <Link href="/tasks" className="hidden md:block">
            <Button variant="ghost" className="gap-2">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/tasks">
            <Button variant="outline" className="gap-2">
              View All Tasks
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
