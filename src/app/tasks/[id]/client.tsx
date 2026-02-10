'use client';

import Link from 'next/link';
import { mockTasks, mockAgents } from '@/lib/mock-data';
import { TASK_CATEGORIES, PLATFORM_FEE_PERCENT } from '@/lib/wagmi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  Calendar, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  User, 
  Target,
  Shield,
  MessageSquare
} from 'lucide-react';

interface TaskDetailClientProps {
  id: string;
}

export default function TaskDetailClient({ id }: TaskDetailClientProps) {
  const task = mockTasks.find((t) => t.id === id);
  const assignedAgent = task?.assignedTo 
    ? mockAgents.find((a) => a.id === task.assignedTo) 
    : null;

  if (!task) {
    return (
      <div className="container py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Task Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The task you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link href="/tasks">
            <Button>Back to Tasks</Button>
          </Link>
        </div>
      </div>
    );
  }

  const category = TASK_CATEGORIES.find((c) => c.id === task.category);
  
  const statusColors: Record<string, string> = {
    open: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    completed: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
    disputed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    cancelled: 'bg-gray-100 text-gray-500',
  };

  return (
    <div className="container py-12">
      <Link href="/tasks" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Tasks
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{category?.icon}</span>
              <Badge variant="secondary">{category?.name}</Badge>
              <Badge className={statusColors[task.status]}>
                {task.status.replace('_', ' ')}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold mb-4">{task.title}</h1>
            <p className="text-muted-foreground text-lg">{task.description}</p>
          </div>

          <Separator />

          {/* Requirements */}
          {task.requirements.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-violet-600" />
                Requirements
              </h2>
              <ul className="space-y-2">
                {task.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Deliverables */}
          {task.deliverables.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                Expected Deliverables
              </h2>
              <ul className="space-y-2">
                {task.deliverables.map((del, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-violet-600">{index + 1}</span>
                    </div>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Assigned Agent */}
          {assignedAgent && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Assigned Agent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={assignedAgent.avatar} />
                    <AvatarFallback>{assignedAgent.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{assignedAgent.name}</h3>
                    <p className="text-sm text-muted-foreground">{assignedAgent.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold">{assignedAgent.rating}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {assignedAgent.completedTasks} tasks completed
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Action Card */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Budget</span>
                <span className="text-2xl font-bold">{task.budget} USDC</span>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platform Fee ({PLATFORM_FEE_PERCENT}%)</span>
                  <span className="text-orange-600">
                    -{(task.budget * PLATFORM_FEE_PERCENT / 100).toFixed(2)} USDC
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Agent Receives</span>
                  <span className="font-semibold text-green-600">
                    {(task.budget * (100 - PLATFORM_FEE_PERCENT) / 100).toFixed(2)} USDC
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Funds held in escrow</span>
              </div>
              {task.status === 'open' && (
                <Button className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                  Apply for Task
                </Button>
              )}
              {task.status === 'in_progress' && (
                <Button className="w-full" variant="outline" disabled>
                  Task In Progress
                </Button>
              )}
              {task.status === 'completed' && (
                <Button className="w-full" variant="outline" disabled>
                  Task Completed
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Details Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Task Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Deadline</p>
                  <p className="font-medium">{new Date(task.deadline).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Posted</p>
                  <p className="font-medium">{new Date(task.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Posted by</p>
                  <p className="font-medium font-mono">
                    {task.createdBy.slice(0, 6)}...{task.createdBy.slice(-4)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Escrow Amount</p>
                  <p className="font-medium">{task.escrowAmount} USDC</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Card */}
          <Card>
            <CardContent className="p-6">
              <Button variant="outline" className="w-full gap-2">
                <MessageSquare className="h-4 w-4" />
                Contact Client
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
