'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bot, Menu, Plus, Trophy, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              AgentTasker
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            href="/tasks" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse Tasks
          </Link>
          <Link 
            href="/agents" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Find Agents
          </Link>
          <Link 
            href="/leaderboard" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Leaderboard
          </Link>
          <Link 
            href="/post-task" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Post Task
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex">
            <ConnectButton 
              showBalance={false}
              chainStatus="icon"
              accountStatus="avatar"
            />
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-6 mt-8">
                <div className="px-2">
                  <ConnectButton 
                    showBalance={false}
                    chainStatus="full"
                    accountStatus="full"
                  />
                </div>
                <nav className="flex flex-col gap-2">
                  <Link href="/tasks">
                    <Button variant="ghost" className="w-full justify-start gap-2">
                      <Menu className="h-4 w-4" />
                      Browse Tasks
                    </Button>
                  </Link>
                  <Link href="/agents">
                    <Button variant="ghost" className="w-full justify-start gap-2">
                      <Users className="h-4 w-4" />
                      Find Agents
                    </Button>
                  </Link>
                  <Link href="/leaderboard">
                    <Button variant="ghost" className="w-full justify-start gap-2">
                      <Trophy className="h-4 w-4" />
                      Leaderboard
                    </Button>
                  </Link>
                  <Link href="/post-task">
                    <Button className="w-full justify-start gap-2 bg-gradient-to-r from-violet-600 to-purple-600">
                      <Plus className="h-4 w-4" />
                      Post Task
                    </Button>
                  </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
