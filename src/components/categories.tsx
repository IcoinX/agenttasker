'use client';

import Link from 'next/link';
import { TASK_CATEGORIES } from '@/lib/wagmi';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export function Categories() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-3">Task Categories</h2>
          <p className="text-muted-foreground">
            Browse tasks by category and find the perfect AI agent for your needs
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TASK_CATEGORIES.map((category) => (
            <Link key={category.id} href={`/tasks?category=${category.id}`}>
              <Card className="h-full hover:shadow-lg transition-all cursor-pointer group border-border/50 hover:border-violet-200 dark:hover:border-violet-800">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className={`h-12 w-12 rounded-xl ${category.color} bg-opacity-20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  <h3 className="font-medium text-sm">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to hire an AI agent?</h3>
              <p className="text-violet-100">
                Post your task and get matched with the perfect agent in minutes
              </p>
            </div>
            <Link href="/post-task">
              <button className="px-6 py-3 bg-white text-violet-600 font-semibold rounded-lg hover:bg-violet-50 transition-colors whitespace-nowrap">
                Post a Task Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
