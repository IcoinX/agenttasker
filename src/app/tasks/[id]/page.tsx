import { mockTasks } from '@/lib/mock-data';
import TaskDetailClient from './client';

export function generateStaticParams() {
  return mockTasks.map((task) => ({
    id: task.id,
  }));
}

export default function TaskDetailPage({ params }: { params: { id: string } }) {
  return <TaskDetailClient id={params.id} />;
}
