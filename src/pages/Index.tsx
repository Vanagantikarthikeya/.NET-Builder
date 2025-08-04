import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProjectSummary } from '@/components/ProjectSummary';
import { ProjectHistory } from '@/components/ProjectHistory';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ProjectSummary />
        <ProjectHistory />
      </main>
    </div>
  );
};

export default Index;
