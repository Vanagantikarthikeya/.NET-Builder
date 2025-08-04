import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Eye, Save, FileText, Database, Cog, Folder } from 'lucide-react';

interface GeneratedProject {
  prompt: string;
  projectType: string;
  timestamp: Date;
}

export const ProjectSummary = () => {
  const [project, setProject] = useState<GeneratedProject | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleProjectGenerated = (event: CustomEvent) => {
      setProject(event.detail);
      setIsVisible(true);
    };

    window.addEventListener('projectGenerated', handleProjectGenerated as EventListener);
    return () => window.removeEventListener('projectGenerated', handleProjectGenerated as EventListener);
  }, []);

  const handleDownloadZip = () => {
    console.log('Downloading ZIP file for project:', project);
    // Simulate download
    alert('ZIP download would start here!');
  };

  const handleViewFiles = () => {
    console.log('Opening file viewer for project:', project);
    alert('File viewer would open here!');
  };

  const handleSaveProject = () => {
    console.log('Saving project to user account:', project);
    alert('Project saved to your account!');
  };

  if (!isVisible || !project) return null;

  const projectStructure = [
    { name: 'Controllers', icon: Cog, description: 'API controllers and routing' },
    { name: 'Models', icon: Database, description: 'Data models and entities' },
    { name: 'Views', icon: Eye, description: 'Razor views and components' },
    { name: 'Services', icon: FileText, description: 'Business logic layer' },
  ];

  const features = [
    'User Authentication & Authorization',
    'Database Integration (Entity Framework)',
    'Responsive UI Components',
    'API Endpoints',
    'Input Validation',
    'Error Handling',
    'Logging & Monitoring',
    'Unit Test Framework'
  ];

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your Project is Ready! 🎉</h2>
          <p className="text-muted-foreground">
            Generated on {project.timestamp.toLocaleDateString()} at {project.timestamp.toLocaleTimeString()}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project Overview */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Project Overview</CardTitle>
                  <Badge variant="secondary">{project.projectType.toUpperCase()}</Badge>
                </div>
                <CardDescription>
                  "{project.prompt}"
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-3">Project Structure</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {projectStructure.map((item) => (
                        <div key={item.name} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          <item.icon className="w-5 h-5 text-primary" />
                          <div>
                            <div className="font-medium text-sm">{item.name}</div>
                            <div className="text-xs text-muted-foreground">{item.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Included Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Technology Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge>ASP.NET Core 8.0</Badge>
                  <Badge>Entity Framework Core</Badge>
                  <Badge>Bootstrap 5</Badge>
                  <Badge>SQL Server</Badge>
                  <Badge>Identity Framework</Badge>
                  <Badge>xUnit Testing</Badge>
                  <Badge>Swagger/OpenAPI</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Download & Actions</CardTitle>
                <CardDescription>
                  Get your complete .NET solution
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={handleDownloadZip}
                  variant="hero" 
                  className="w-full"
                  size="lg"
                >
                  <Download className="w-4 h-4" />
                  Download ZIP
                </Button>
                
                <Button 
                  onClick={handleViewFiles}
                  variant="outline" 
                  className="w-full"
                >
                  <Eye className="w-4 h-4" />
                  View Files
                </Button>
                
                <Button 
                  onClick={handleSaveProject}
                  variant="secondary" 
                  className="w-full"
                >
                  <Save className="w-4 h-4" />
                  Save Project
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Files Generated</span>
                  <span className="font-medium">47</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Lines of Code</span>
                  <span className="font-medium">2,847</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Components</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">API Endpoints</span>
                  <span className="font-medium">8</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>1. Extract the ZIP file to your development folder</p>
                <p>2. Open the solution in Visual Studio</p>
                <p>3. Run <code className="bg-muted px-1 rounded">dotnet restore</code></p>
                <p>4. Update connection strings in appsettings.json</p>
                <p>5. Run migrations: <code className="bg-muted px-1 rounded">dotnet ef database update</code></p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};