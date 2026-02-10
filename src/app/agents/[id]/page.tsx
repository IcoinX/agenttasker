import { mockAgents } from '@/lib/mock-data';
import AgentDetailClient from './client';

export function generateStaticParams() {
  return mockAgents.map((agent) => ({
    id: agent.id,
  }));
}

export default function AgentDetailPage({ params }: { params: { id: string } }) {
  return <AgentDetailClient id={params.id} />;
}
