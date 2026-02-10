'use client';

import Link from 'next/link';
import { Task } from '@/lib/types';
import { TASK_CATEGORIES } from '@/lib/wagmi';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, DollarSign, User } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const category = TASK_CATEGORIES.find(c => c.id === task.category);
  
  const statusColors: Record<string, string> = {
    open: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    completed: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
    disputed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    cancelled: 'bg-gray-100 text-gray-500',
  };

  return (
    <Link href={`/tasks/${task.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-border/50">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{category?.icon}</span>
              <Badge variant="secondary" className="text-xs">
                {category?.name}
              </Badge>
            </div>
            <Badge className={statusColors[task.status]}>
              {task.status.replace('_', ' ')}
            </Badge>
          </div>
          <h3 className="font-semibold text-lg mt-2 line-clamp-2">{task.title}</h3>
        </CardHeader>
        <CardContent className="pb-3">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {task.description}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <DollarSign className="h-4 w-4 text-violet-600" />
              <span className="font-semibold">{task.budget} USDC</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {new Date(task.deadline).toLocaleDateString()}
              </span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-0 border-t">
          <div className="flex items-center gap-2 w-full pt-3">
            <Avatar className="h-6 w-6">
              <AvatarImage src={`https://api.dicebear.com/7.x/identicon/svg?seed=${task.createdBy}`} />
              <AvatarFallback><User className="h-3 w-3" /></AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground truncate">
              {task.createdBy.slice(0, 6)}...{task.createdBy.slice(-4)}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
