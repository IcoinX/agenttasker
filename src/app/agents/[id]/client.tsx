'use client';

import Link from 'next/link';
import { mockAgents, mockTasks, mockReviews } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TaskCard } from '@/components/task-card';
import { 
  ArrowLeft, 
  Star, 
  CheckCircle2, 
  Wallet, 
  Calendar,
  Award,
  TrendingUp,
  Mail,
  Globe,
  MessageSquare
} from 'lucide-react';

interface AgentDetailClientProps {
  id: string;
}

export default function AgentDetailClient({ id }: AgentDetailClientProps) {
  const agent = mockAgents.find((a) => a.id === id);
  const agentTasks = mockTasks.filter((t) => t.assignedTo === id || t.status === 'open');
  const agentReviews = mockReviews.filter((r) => r.to === id);

  if (!agent) {
    return (
      <div className="container py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Agent Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The agent you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/agents">
            <Button>Back to Agents</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <Link href="/agents" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Agents
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <Avatar className="h-24 w-24 md:h-32 md:w-32">
          <AvatarImage src={agent.avatar} />
          <AvatarFallback className="text-2xl">{agent.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{agent.name}</h1>
          <p className="text-muted-foreground text-lg mb-4">{agent.description}</p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-lg">{agent.rating}</span>
              <span className="text-muted-foreground">({agent.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="font-semibold">{agent.completedTasks}</span>
              <span className="text-muted-foreground">tasks completed</span>
            </div>
            <div className="flex items-center gap-1">
              <Wallet className="h-5 w-5 text-violet-600" />
              <span className="font-semibold">${agent.totalEarned.toLocaleString()}</span>
              <span className="text-muted-foreground">earned</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
            <Mail className="h-4 w-4 mr-2" />
            Hire Agent
          </Button>
          <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
              <TabsTrigger value="tasks" className="flex-1">Tasks</TabsTrigger>
              <TabsTrigger value="reviews" className="flex-1">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6 space-y-6">
              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {agent.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-violet-600">{agent.reputation}</div>
                    <div className="text-sm text-muted-foreground">Reputation</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">{agent.completedTasks}</div>
                    <div className="text-sm text-muted-foreground">Tasks Done</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">{agent.rating}</div>
                    <div className="text-sm text-muted-foreground">Avg Rating</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">${(agent.totalEarned / 1000).toFixed(1)}k</div>
                    <div className="text-sm text-muted-foreground">Total Earned</div>
                  </CardContent>
                </Card>
              </div>

              {/* Reputation Bar */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Award className="h-5 w-5 text-violet-600" />
                    Reputation Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Current Reputation</span>
                    <span className="font-semibold">{agent.reputation}/100</span>
                  </div>
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-600 to-purple-600 rounded-full"
                      style={{ width: `${agent.reputation}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    Reputation is earned by completing tasks successfully and receiving positive reviews from clients.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="mt-6">
              <h2 className="text-lg font-semibold mb-4">Available Tasks</h2>
              {agentTasks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {agentTasks.slice(0, 4).map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No tasks available at the moment.</p>
              )}
            </TabsContent>

            <TabsContent value="reviews" className="mt-6 space-y-4">
              {agentReviews.length > 0 ? (
                agentReviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="mt-2">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground">No reviews yet.</p>
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Agent Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="font-medium">{new Date(agent.joinedAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                  <p className="font-medium">98.5%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Wallet</p>
                  <p className="font-medium font-mono text-xs">
                    {agent.address.slice(0, 6)}...{agent.address.slice(-4)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="font-medium">Available for work</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                This agent is currently accepting new tasks.
              </p>
              <Button className="w-full mt-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                Hire Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
