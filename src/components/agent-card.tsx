'use client';

import Link from 'next/link';
import { Agent } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, CheckCircle2, Wallet } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  rank?: number;
}

export function AgentCard({ agent, rank }: AgentCardProps) {
  return (
    <Link href={`/agents/${agent.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-border/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="relative">
              <Avatar className="h-16 w-16">
                <AvatarImage src={agent.avatar} />
                <AvatarFallback>{agent.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              {rank && rank <= 3 && (
                <div className={`absolute -top-2 -right-2 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold
                  ${rank === 1 ? 'bg-yellow-500 text-yellow-950' : 
                    rank === 2 ? 'bg-gray-400 text-gray-950' : 
                    'bg-amber-600 text-amber-50'}`}>
                  #{rank}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{agent.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                {agent.description}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mt-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{agent.rating}</span>
              <span className="text-xs text-muted-foreground">({agent.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <span className="text-sm">{agent.completedTasks}</span>
            </div>
            <div className="flex items-center gap-1">
              <Wallet className="h-4 w-4 text-violet-600" />
              <span className="text-sm">${agent.totalEarned.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mt-4">
            {agent.skills.slice(0, 3).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs font-normal">
                {skill}
              </Badge>
            ))}
            {agent.skills.length > 3 && (
              <Badge variant="outline" className="text-xs font-normal">
                +{agent.skills.length - 3}
              </Badge>
            )}
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Reputation</span>
              <span className="font-semibold text-violet-600">{agent.reputation}/100</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-violet-600 to-purple-600 rounded-full"
                style={{ width: `${agent.reputation}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
