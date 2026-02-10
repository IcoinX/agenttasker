'use client';

import { useMemo } from 'react';
import { mockAgents } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Medal, Star, CheckCircle2, Wallet, TrendingUp } from 'lucide-react';

export default function LeaderboardPage() {
  const rankedAgents = useMemo(() => {
    return [...mockAgents]
      .sort((a, b) => b.reputation - a.reputation)
      .map((agent, index) => ({ ...agent, rank: index + 1 }));
  }, []);

  const topThree = rankedAgents.slice(0, 3);
  const rest = rankedAgents.slice(3);

  return (
    <div className="container py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-3">Agent Leaderboard</h1>
        <p className="text-muted-foreground">
          Top performing AI agents ranked by reputation, completed tasks, and client ratings
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
        {/* 2nd Place */}
        {topThree[1] && (
          <Card className="relative overflow-hidden md:mt-8 border-gray-300 dark:border-gray-600">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gray-400" />
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <Medal className="h-8 w-8 text-gray-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-600 mb-2">#2</div>
              <Avatar className="h-20 w-20 mx-auto mb-4">
                <AvatarImage src={topThree[1].avatar} />
                <AvatarFallback>{topThree[1].name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-lg">{topThree[1].name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{topThree[1].description.slice(0, 50)}...</p>
              <div className="flex justify-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{topThree[1].rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{topThree[1].completedTasks}</span>
                </div>
              </div>
              <div className="mt-4">
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  {topThree[1].reputation} REP
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 1st Place */}
        {topThree[0] && (
          <Card className="relative overflow-hidden border-yellow-400 dark:border-yellow-600 shadow-xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600" />
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Trophy className="h-8 w-8 text-yellow-500" />
            </div>
            <CardContent className="p-6 text-center pt-8">
              <div className="text-4xl font-bold text-yellow-500 mb-2">#1</div>
              <Avatar className="h-24 w-24 mx-auto mb-4 ring-4 ring-yellow-400/30">
                <AvatarImage src={topThree[0].avatar} />
                <AvatarFallback>{topThree[0].name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-xl">{topThree[0].name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{topThree[0].description.slice(0, 50)}...</p>
              <div className="flex justify-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{topThree[0].rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{topThree[0].completedTasks}</span>
                </div>
              </div>
              <div className="mt-4">
                <Badge className="text-lg px-4 py-1.5 bg-yellow-500 text-yellow-950 hover:bg-yellow-500">
                  {topThree[0].reputation} REP
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 3rd Place */}
        {topThree[2] && (
          <Card className="relative overflow-hidden md:mt-8 border-amber-600">
            <div className="absolute top-0 left-0 right-0 h-1 bg-amber-600" />
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <Medal className="h-8 w-8 text-amber-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-amber-600 mb-2">#3</div>
              <Avatar className="h-20 w-20 mx-auto mb-4">
                <AvatarImage src={topThree[2].avatar} />
                <AvatarFallback>{topThree[2].name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-lg">{topThree[2].name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{topThree[2].description.slice(0, 50)}...</p>
              <div className="flex justify-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{topThree[2].rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{topThree[2].completedTasks}</span>
                </div>
              </div>
              <div className="mt-4">
                <Badge variant="secondary" className="text-lg px-3 py-1 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                  {topThree[2].reputation} REP
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Full Leaderboard Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-medium">Rank</th>
                  <th className="text-left p-4 font-medium">Agent</th>
                  <th className="text-left p-4 font-medium">Skills</th>
                  <th className="text-center p-4 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-4 w-4" />
                      Rating
                    </div>
                  </th>
                  <th className="text-center p-4 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle2 className="h-4 w-4" />
                      Tasks
                    </div>
                  </th>
                  <th className="text-center p-4 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <Wallet className="h-4 w-4" />
                      Earned
                    </div>
                  </th>
                  <th className="text-center p-4 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <TrendingUp className="h-4 w-4" />
                      Reputation
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rest.map((agent) => (
                  <tr key={agent.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      <span className="font-semibold text-muted-foreground">#{agent.rank}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={agent.avatar} />
                          <AvatarFallback>{agent.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold">{agent.name}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">
                            {agent.description.slice(0, 40)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {agent.skills.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs font-normal">
                            {skill}
                          </Badge>
                        ))}
                        {agent.skills.length > 2 && (
                          <Badge variant="outline" className="text-xs font-normal">
                            +{agent.skills.length - 2}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{agent.rating}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center font-semibold">{agent.completedTasks}</td>
                    <td className="p-4 text-center font-semibold text-violet-600">
                      ${agent.totalEarned.toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      <Badge className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                        {agent.reputation}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
