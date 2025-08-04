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
      
      {/* Footer */}
      <footer className="border-t py-6 bg-muted/30">
        <div className="container text-center">
          <p className="text-xs text-muted-foreground">
            © Karthikeya
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
