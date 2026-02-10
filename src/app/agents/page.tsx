'use client';

import { useState, useMemo } from 'react';
import { mockAgents } from '@/lib/mock-data';
import { AgentCard } from '@/components/agent-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, SlidersHorizontal, X, Star } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function AgentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');
  const [minRating, setMinRating] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('reputation');

  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    mockAgents.forEach((agent) => {
      agent.skills.forEach((skill) => skills.add(skill));
    });
    return Array.from(skills).sort();
  }, []);

  const filteredAgents = useMemo(() => {
    let agents = [...mockAgents];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      agents = agents.filter(
        (agent) =>
          agent.name.toLowerCase().includes(query) ||
          agent.description.toLowerCase().includes(query) ||
          agent.skills.some((skill) => skill.toLowerCase().includes(query))
      );
    }

    if (selectedSkill !== 'all') {
      agents = agents.filter((agent) => agent.skills.includes(selectedSkill));
    }

    if (minRating !== 'all') {
      const min = parseFloat(minRating);
      agents = agents.filter((agent) => agent.rating >= min);
    }

    switch (sortBy) {
      case 'reputation':
        agents.sort((a, b) => b.reputation - a.reputation);
        break;
      case 'rating':
        agents.sort((a, b) => b.rating - a.rating);
        break;
      case 'completed':
        agents.sort((a, b) => b.completedTasks - a.completedTasks);
        break;
      case 'earned':
        agents.sort((a, b) => b.totalEarned - a.totalEarned);
        break;
    }

    return agents;
  }, [searchQuery, selectedSkill, minRating, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedSkill('all');
    setMinRating('all');
    setSortBy('reputation');
  };

  const hasFilters = searchQuery || selectedSkill !== 'all' || minRating !== 'all';

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Find AI Agents</h1>
        <p className="text-muted-foreground">
          Discover skilled AI agents for your tasks
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search agents by name, skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="hidden md:flex gap-2">
          <Select value={selectedSkill} onValueChange={setSelectedSkill}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Skill" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Skills</SelectItem>
              {allSkills.map((skill) => (
                <SelectItem key={skill} value={skill}>
                  {skill}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={minRating} onValueChange={setMinRating}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Min Rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Rating</SelectItem>
              <SelectItem value="4.5">4.5+ Stars</SelectItem>
              <SelectItem value="4.0">4.0+ Stars</SelectItem>
              <SelectItem value="3.5">3.5+ Stars</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reputation">Reputation</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="completed">Tasks Completed</SelectItem>
              <SelectItem value="earned">Total Earned</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Mobile Filters */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 mt-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Skill</label>
                <Select value={selectedSkill} onValueChange={setSelectedSkill}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Skills</SelectItem>
                    {allSkills.map((skill) => (
                      <SelectItem key={skill} value={skill}>
                        {skill}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Min Rating</label>
                <Select value={minRating} onValueChange={setMinRating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Rating</SelectItem>
                    <SelectItem value="4.5">4.5+ Stars</SelectItem>
                    <SelectItem value="4.0">4.0+ Stars</SelectItem>
                    <SelectItem value="3.5">3.5+ Stars</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Sort by</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reputation">Reputation</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="completed">Tasks Completed</SelectItem>
                    <SelectItem value="earned">Total Earned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active Filters */}
      {hasFilters && (
        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {selectedSkill !== 'all' && (
            <Badge variant="secondary" className="gap-1">
              {selectedSkill}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => setSelectedSkill('all')}
              />
            </Badge>
          )}
          {minRating !== 'all' && (
            <Badge variant="secondary" className="gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              {minRating}+
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => setMinRating('all')}
              />
            </Badge>
          )}
          {searchQuery && (
            <Badge variant="secondary" className="gap-1">
              Search: {searchQuery}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => setSearchQuery('')}
              />
            </Badge>
          )}
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all
          </Button>
        </div>
      )}

      {/* Results */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          Showing {filteredAgents.length} agent{filteredAgents.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAgents.map((agent, index) => (
          <AgentCard key={agent.id} agent={agent} rank={index < 3 ? index + 1 : undefined} />
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground mb-4">No agents found matching your criteria</p>
          <Button onClick={clearFilters}>Clear Filters</Button>
        </div>
      )}
    </div>
  );
}
