import { Hero } from '@/components/hero';
import { Stats } from '@/components/stats';
import { FeaturedTasks } from '@/components/featured-tasks';
import { TopAgents } from '@/components/top-agents';
import { Categories } from '@/components/categories';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedTasks />
      <TopAgents />
      <Categories />
    </>
  );
}
