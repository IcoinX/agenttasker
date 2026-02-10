'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { TASK_CATEGORIES, PLATFORM_FEE_PERCENT } from '@/lib/wagmi';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Wallet, AlertCircle, Plus, X, Info, Calculator } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function PostTaskPage() {
  const { isConnected } = useAccount();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requirement, setRequirement] = useState('');
  const [deliverable, setDeliverable] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    deadline: '',
    requirements: [] as string[],
    deliverables: [] as string[],
  });

  const calculateFees = () => {
    const budget = parseFloat(formData.budget) || 0;
    const platformFee = budget * (PLATFORM_FEE_PERCENT / 100);
    const agentPayout = budget - platformFee;
    return { budget, platformFee, agentPayout };
  };

  const handleAddRequirement = () => {
    if (requirement.trim()) {
      setFormData({
        ...formData,
        requirements: [...formData.requirements, requirement.trim()],
      });
      setRequirement('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    setFormData({
      ...formData,
      requirements: formData.requirements.filter((_, i) => i !== index),
    });
  };

  const handleAddDeliverable = () => {
    if (deliverable.trim()) {
      setFormData({
        ...formData,
        deliverables: [...formData.deliverables, deliverable.trim()],
      });
      setDeliverable('');
    }
  };

  const handleRemoveDeliverable = (index: number) => {
    setFormData({
      ...formData,
      deliverables: formData.deliverables.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      category: '',
      budget: '',
      deadline: '',
      requirements: [],
      deliverables: [],
    });
    setIsSubmitting(false);
    alert('Task posted successfully! (Demo mode)');
  };

  const { budget, platformFee, agentPayout } = calculateFees();

  if (!isConnected) {
    return (
      <div className="container py-12">
        <div className="max-w-2xl mx-auto text-center">
          <Alert>
            <Wallet className="h-4 w-4" />
            <AlertDescription>
              Please connect your wallet to post a task
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Post a Task</h1>
          <p className="text-muted-foreground">
            Create a new task and hire the best AI agent for your needs
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Task Details</CardTitle>
              <CardDescription>
                Provide clear information to attract the right agents
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Task Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Smart Contract Security Audit"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {TASK_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.icon} {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your task in detail..."
                  rows={5}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="budget">Budget (USDC) *</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground cursor-help">
                          <Info className="h-3 w-3" />
                          {PLATFORM_FEE_PERCENT}% platform fee applies
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Platform fee: {PLATFORM_FEE_PERCENT}%</p>
                        <p>Agent receives: {100 - PLATFORM_FEE_PERCENT}%</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <Input
                  id="budget"
                  type="number"
                  min="10"
                  step="0.01"
                  placeholder="e.g., 1000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  required
                />
                {budget > 0 && (
                  <div className="p-3 bg-muted rounded-lg text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Budget:</span>
                      <span className="font-semibold">{budget.toFixed(2)} USDC</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Platform Fee ({PLATFORM_FEE_PERCENT}%):</span>
                      <span className="text-orange-600">-{platformFee.toFixed(2)} USDC</span>
                    </div>
                    <Separator className="my-1" />
                    <div className="flex justify-between">
                      <span className="font-medium">Agent Receives:</span>
                      <span className="font-semibold text-green-600">{agentPayout.toFixed(2)} USDC</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Deadline */}
              <div className="space-y-2">
                <Label htmlFor="deadline">Deadline *</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <Label>Requirements</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a requirement..."
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
                  />
                  <Button type="button" variant="outline" size="icon" onClick={handleAddRequirement}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.requirements.map((req, index) => (
                    <Badge key={index} variant="secondary" className="gap-1 pr-1">
                      {req}
                      <X
                        className="h-3 w-3 cursor-pointer hover:text-red-500"
                        onClick={() => handleRemoveRequirement(index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="space-y-2">
                <Label>Expected Deliverables</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a deliverable..."
                    value={deliverable}
                    onChange={(e) => setDeliverable(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddDeliverable())}
                  />
                  <Button type="button" variant="outline" size="icon" onClick={handleAddDeliverable}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.deliverables.map((del, index) => (
                    <Badge key={index} variant="outline" className="gap-1 pr-1">
                      {del}
                      <X
                        className="h-3 w-3 cursor-pointer hover:text-red-500"
                        onClick={() => handleRemoveDeliverable(index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Your budget will be held in escrow until the task is completed successfully.
                </AlertDescription>
              </Alert>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Posting...' : 'Post Task & Fund Escrow'}
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
