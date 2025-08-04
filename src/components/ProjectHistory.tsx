import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, History, Trash2, Download, Clock } from 'lucide-react';

interface HistoryProject {
  id: string;
  prompt: string;
  projectType: 'mvc' | 'razor' | 'api';
  timestamp: Date;
  status: 'completed' | 'failed' | 'generating';
}

export const ProjectHistory = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [projects] = useState<HistoryProject[]>([
    {
      id: '1',
      prompt: 'Create a todo list application with user authentication and real-time updates',
      projectType: 'mvc',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'completed'
    },
    {
      id: '2',
      prompt: 'Build an e-commerce API with product catalog, shopping cart, and payment integration',
      projectType: 'api',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'completed'
    },
    {
      id: '3',
      prompt: 'Design a blog platform with admin dashboard and comment system',
      projectType: 'razor',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      status: 'completed'
    },
    {
      id: '4',
      prompt: 'Create a task management system for teams with project tracking',
      projectType: 'mvc',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      status: 'failed'
    },
    {
      id: '5',
      prompt: 'Build a social media platform with photo sharing and user profiles',
      projectType: 'mvc',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      status: 'completed'
    }
  ]);

  const handleLoadProject = (project: HistoryProject) => {
    console.log('Loading project:', project);
    alert(`Loading project: "${project.prompt.substring(0, 50)}..."`);
  };

  const handleDeleteProject = (projectId: string) => {
    console.log('Deleting project:', projectId);
    if (confirm('Are you sure you want to delete this project?')) {
      alert('Project deleted!');
    }
  };

  const handleDownloadProject = (project: HistoryProject) => {
    console.log('Downloading project:', project);
    alert(`Downloading: "${project.prompt.substring(0, 50)}..."`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'failed': return 'bg-red-500/10 text-red-600 border-red-500/20';
      case 'generating': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      default: return 'bg-muted';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  return (
    <section className="py-16 px-4">
      <div className="container max-w-4xl mx-auto">
        <Card>
          <CardHeader className="cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-primary" />
                <div>
                  <CardTitle>Project History</CardTitle>
                  <CardDescription>Your previously generated .NET applications</CardDescription>
                </div>
              </div>
              <ChevronRight 
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  isExpanded ? 'rotate-90' : ''
                }`} 
              />
            </div>
          </CardHeader>
          
          {isExpanded && (
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {projects.map((project, index) => (
                    <div key={project.id}>
                      <div className="flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <p className="text-sm font-medium leading-relaxed">
                              {project.prompt}
                            </p>
                            <div className="flex items-center gap-2 shrink-0">
                              <Badge variant="outline" className="text-xs">
                                {project.projectType.toUpperCase()}
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${getStatusColor(project.status)}`}
                              >
                                {project.status}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {formatTimeAgo(project.timestamp)}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {project.status === 'completed' && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleDownloadProject(project)}
                                    className="h-8 px-3"
                                  >
                                    <Download className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleLoadProject(project)}
                                    className="h-8 px-3"
                                  >
                                    Load
                                  </Button>
                                </>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteProject(project.id)}
                                className="h-8 px-2 text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      {index < projects.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              
              {projects.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <History className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No projects generated yet.</p>
                  <p className="text-sm">Start creating your first .NET application above!</p>
                </div>
              )}
            </CardContent>
          )}
        </Card>
      </div>
    </section>
  );
};