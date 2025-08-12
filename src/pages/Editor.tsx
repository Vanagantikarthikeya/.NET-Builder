import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Code2, 
  Play, 
  Github, 
  Database, 
  FileText, 
  Folder, 
  Settings,
  ExternalLink,
  Download,
  Share
} from 'lucide-react';

interface ProjectData {
  prompt: string;
  projectType: string;
  timestamp: Date;
  attachedFiles?: File[];
  githubUrl?: string;
}

export const Editor = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [projectData, setProjectData] = useState<ProjectData | null>(null);
  const [activeTab, setActiveTab] = useState('files');

  useEffect(() => {
    if (location.state) {
      setProjectData(location.state as ProjectData);
    } else {
      // If no project data, redirect to home
      navigate('/');
    }
  }, [location.state, navigate]);

  const handlePreview = () => {
    // Open preview in new tab
    const previewWindow = window.open('/preview', '_blank');
    if (previewWindow) {
      previewWindow.focus();
    }
  };

  const handleGithubConnect = () => {
    console.log('Connect to GitHub clicked');
    alert('GitHub integration will be connected here');
  };

  const handleDatabaseConnect = () => {
    console.log('Connect to Database clicked');
    alert('Database connection will be configured here');
  };

  const handleDownload = () => {
    console.log('Download project clicked');
    alert('Project ZIP will be downloaded');
  };

  const mockFiles = [
    { name: 'Program.cs', type: 'file', content: 'Main application entry point' },
    { name: 'Controllers', type: 'folder', children: [
      { name: 'HomeController.cs', type: 'file', content: 'Home controller logic' },
      { name: 'ApiController.cs', type: 'file', content: 'API endpoints' }
    ]},
    { name: 'Models', type: 'folder', children: [
      { name: 'User.cs', type: 'file', content: 'User model definition' },
      { name: 'Product.cs', type: 'file', content: 'Product model definition' }
    ]},
    { name: 'Views', type: 'folder', children: [
      { name: 'Home', type: 'folder', children: [
        { name: 'Index.cshtml', type: 'file', content: 'Home page view' }
      ]}
    ]},
    { name: 'appsettings.json', type: 'file', content: 'Application configuration' }
  ];

  const mockCode = `using Microsoft.AspNetCore.Mvc;

namespace DemoApp.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            ViewData["Message"] = "Welcome to your .NET application!";
            return View();
        }
        
        [HttpGet]
        public IActionResult About()
        {
            return View();
        }
    }
}`;

  if (!projectData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Editor Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          {/* Left - Project Info */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to Home
            </Button>
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              <span className="font-semibold">My .NET Project</span>
              <Badge variant="outline" className="text-xs">
                {projectData.projectType.toUpperCase()}
              </Badge>
              {projectData.githubUrl && (
                <a
                  href={projectData.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground underline"
                >
                  <ExternalLink className="w-3 h-3" /> Repo
                </a>
              )}
            </div>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleGithubConnect}
              className="gap-2"
            >
              <Github className="w-4 h-4" />
              GitHub
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleDatabaseConnect}
              className="gap-2"
            >
              <Database className="w-4 h-4" />
              Database
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreview}
              className="gap-2"
            >
              <Play className="w-4 h-4" />
              Preview
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>
      </header>

      {/* Main Editor Layout */}
      <div className="flex h-[calc(100vh-3.5rem)]">
        {/* Left Sidebar - File Explorer */}
        <div className="w-80 border-r bg-muted/30">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-sm">Project Explorer</h3>
          </div>
          <ScrollArea className="h-full">
            <div className="p-4 space-y-2">
              {mockFiles.map((item, index) => (
                <FileItem key={index} item={item} />
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <div className="border-b px-4">
              <TabsList className="grid grid-cols-2 w-48">
                <TabsTrigger value="files" className="gap-2">
                  <FileText className="w-4 h-4" />
                  Files
                </TabsTrigger>
                <TabsTrigger value="code" className="gap-2">
                  <Code2 className="w-4 h-4" />
                  Code
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="files" className="flex-1 p-4">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Project Structure</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-medium mb-2">Generated from prompt:</h4>
                      <p className="text-sm text-muted-foreground italic">
                        "{projectData.prompt}"
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">Controllers</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="space-y-2 text-sm">
                            <div>• HomeController.cs</div>
                            <div>• ApiController.cs</div>
                            <div>• UserController.cs</div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">Models</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="space-y-2 text-sm">
                            <div>• User.cs</div>
                            <div>• Product.cs</div>
                            <div>• ApplicationDbContext.cs</div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="code" className="flex-1 p-4">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code2 className="w-5 h-5" />
                    HomeController.cs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-950 rounded-lg p-4 h-96 overflow-auto">
                    <pre className="text-green-400 text-sm font-mono">
                      <code>{mockCode}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <footer className="border-t px-4 py-2 bg-muted/30">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>Ready</span>
            <span>•</span>
            <span>ASP.NET Core 8.0</span>
          </div>
          <div className="text-xs">
            © Karthikeya
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FileItemProps {
  item: any;
  level?: number;
}

const FileItem = ({ item, level = 0 }: FileItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div style={{ marginLeft: level * 16 }}>
      <div 
        className="flex items-center gap-2 p-1 hover:bg-muted rounded cursor-pointer text-sm"
        onClick={() => item.type === 'folder' && setIsOpen(!isOpen)}
      >
        {item.type === 'folder' ? (
          <Folder className={`w-4 h-4 ${isOpen ? 'text-primary' : 'text-muted-foreground'}`} />
        ) : (
          <FileText className="w-4 h-4 text-muted-foreground" />
        )}
        <span>{item.name}</span>
      </div>
      
      {item.type === 'folder' && isOpen && item.children && (
        <div>
          {item.children.map((child: any, index: number) => (
            <FileItem key={index} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Editor;