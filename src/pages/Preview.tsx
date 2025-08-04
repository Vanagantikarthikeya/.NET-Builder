import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink, ArrowLeft } from 'lucide-react';

const Preview = () => {
  const handleBackToEditor = () => {
    // Close this tab/window or navigate back
    if (window.opener) {
      window.close();
    } else {
      window.history.back();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Preview Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToEditor}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Editor
            </Button>
            <div className="flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-primary" />
              <span className="font-semibold">Live Preview</span>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            https://localhost:5000
          </div>
        </div>
      </header>

      {/* Preview Content */}
      <div className="container py-8">
        <div className="space-y-6">
          {/* Simulated Web App Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Welcome to Your .NET Application</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Mock Navigation */}
                <div className="flex justify-center space-x-6 py-4 border-b">
                  <a href="#" className="text-primary hover:text-primary/80">Home</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground">Products</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground">About</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground">Contact</a>
                </div>

                {/* Mock Hero Section */}
                <div className="text-center py-12 bg-gradient-to-r from-primary/5 to-primary-glow/5 rounded-lg">
                  <h1 className="text-4xl font-bold mb-4">Your Application is Live!</h1>
                  <p className="text-xl text-muted-foreground mb-6">
                    This is a preview of your generated .NET application
                  </p>
                  <Button size="lg" className="gap-2">
                    Get Started
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>

                {/* Mock Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">User Management</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Complete user authentication and profile management system.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">API Endpoints</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        RESTful API with proper routing and data validation.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Database Integration</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Entity Framework Core with migrations and seeding.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Mock API Response */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">API Response Example</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-950 rounded-lg p-4">
                      <pre className="text-green-400 text-sm font-mono">
{`{
  "message": "Welcome to your .NET API",
  "version": "1.0.0",
  "timestamp": "2024-08-04T10:30:00Z",
  "status": "running",
  "endpoints": [
    "/api/users",
    "/api/products",
    "/api/orders"
  ]
}`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-6 bg-muted/30">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            This is a live preview of your generated .NET application
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            © Karthikeya
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Preview;