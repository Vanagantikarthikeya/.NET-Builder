import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Sparkles, Code, Zap, Paperclip, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroSection = () => {
  const [prompt, setPrompt] = useState('');
  const [projectType, setProjectType] = useState<'mvc' | 'razor' | 'api'>('mvc');
  const [isGenerating, setIsGenerating] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt for your .NET application!');
      return;
    }

    setIsGenerating(true);
    console.log('Generating project:', { prompt, projectType, attachedFiles });
    
    // Simulate AI generation process
    setTimeout(() => {
      setIsGenerating(false);
      // Navigate to the editor page (like Lovable)
      navigate('/editor', { 
        state: { prompt, projectType, timestamp: new Date(), attachedFiles } 
      });
    }, 3000);
  };

  const handleFileAttach = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const projectTypes = [
    { id: 'mvc', label: 'MVC Web App', description: 'Full-featured web application with Model-View-Controller' },
    { id: 'razor', label: 'Razor Pages', description: 'Page-based web application with Razor syntax' },
    { id: 'api', label: 'Web API', description: 'RESTful API service with controllers and endpoints' }
  ];

  const examples = [
    "Create a todo list application with user authentication",
    "Build an e-commerce store with product catalog and shopping cart",
    "Make a blog platform with comments and admin panel",
    "Design a task management system for teams"
  ];

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-hero"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-glow/5 rounded-full blur-3xl"></div>
      
      <div className="container relative z-10 max-w-4xl mx-auto text-center">
        {/* Hero Content */}
        <div className="space-y-6 mb-12">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Build Full-Stack{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              .NET Apps
            </span>{' '}
            from Prompts
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Type your idea and get a complete ASP.NET Core solution instantly. 
            From concept to production-ready code in seconds.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2 px-4 py-2 bg-card border rounded-full">
              <Code className="w-4 h-4 text-primary" />
              <span>Clean Architecture</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card border rounded-full">
              <Zap className="w-4 h-4 text-primary" />
              <span>Best Practices</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card border rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>AI-Powered</span>
            </div>
          </div>
        </div>

        {/* Main Input Section */}
        <Card className="p-8 shadow-lg border-0 bg-card/50 backdrop-blur-sm">
          <CardContent className="space-y-6">
            {/* Project Type Selection */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Choose your project type:</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projectTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      projectType === type.id
                        ? 'border-primary bg-accent ring-2 ring-primary/20'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setProjectType(type.id as any)}
                  >
                    <div className="font-medium">{type.label}</div>
                    <div className="text-sm text-muted-foreground mt-1">{type.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prompt Input */}
            <div className="space-y-3">
              <Label htmlFor="prompt" className="text-base font-medium">
                Describe your application:
              </Label>
              <div className="relative">
                <Textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="I want to build a social media platform where users can post photos, follow each other, and like posts. Include user authentication, image upload, and a responsive design..."
                  className="min-h-32 text-base resize-none pr-12"
                  disabled={isGenerating}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute bottom-2 right-2 h-8 w-8"
                  onClick={handleFileAttach}
                  disabled={isGenerating}
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileChange}
                  accept="image/*,.pdf,.doc,.docx,.txt"
                />
              </div>
              
              {/* Attached Files */}
              {attachedFiles.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">
                    Attached files:
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {attachedFiles.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 px-3 py-1 bg-muted rounded-full text-sm">
                        <span className="truncate max-w-32">{file.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 hover:bg-destructive/20"
                          onClick={() => removeFile(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Example Prompts */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-muted-foreground">
                Try these examples:
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {examples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(example)}
                    className="text-left p-3 text-sm bg-muted/50 hover:bg-muted rounded-lg transition-colors"
                    disabled={isGenerating}
                  >
                    "{example}"
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              variant="hero"
              size="xl"
              className="w-full md:w-auto"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Your .NET App...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Project
                </>
              )}
            </Button>

            {isGenerating && (
              <div className="text-center space-y-2 animate-fade-in">
                <div className="text-sm text-muted-foreground">
                  Our AI is crafting your perfect .NET solution...
                </div>
                <div className="flex justify-center gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};