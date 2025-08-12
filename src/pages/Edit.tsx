import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Github } from "lucide-react";

const Edit = () => {
  const navigate = useNavigate();
  const [repoUrl, setRepoUrl] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Basic SEO for the Edit page
    document.title = "Edit Existing .NET Project | .NET Builder";
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = "Open an existing .NET project from a GitHub URL and edit it in the web editor.";
      document.head.appendChild(m);
    } else {
      meta.setAttribute(
        "content",
        "Open an existing .NET project from a GitHub URL and edit it in the web editor."
      );
    }
    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = window.location.href;
      document.head.appendChild(link);
    } else {
      canonical.href = window.location.href;
    }
  }, []);

  const handleOpen = () => {
    if (!repoUrl) return;
    setLoading(true);

    // Simulate preparation and redirect to the main Editor with state
    setTimeout(() => {
      navigate("/editor", {
        state: {
          prompt: `Imported from GitHub: ${repoUrl}`,
          projectType: "existing",
          timestamp: new Date(),
          attachedFiles: [],
          githubUrl: repoUrl,
        },
      });
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-10">
        <section className="max-w-2xl mx-auto">
          <header className="mb-6">
            <h1 className="text-3xl font-bold">Edit Existing .NET Project</h1>
            <p className="text-muted-foreground mt-2">
              Paste your public GitHub repository URL to open it in the editor.
            </p>
          </header>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Open from GitHub</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="repoUrl">GitHub Repository URL</Label>
                  <Input
                    id="repoUrl"
                    type="url"
                    placeholder="https://github.com/owner/repo"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Button onClick={handleOpen} disabled={!repoUrl || loading} className="gap-2">
                    <Github className="w-4 h-4" />
                    {loading ? "Opening..." : "Open in Editor"}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Note: This is a frontend-only flow. Replace the handler later to fetch files from GitHub.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t py-6 bg-muted/30">
        <div className="container text-center">
          <p className="text-xs text-muted-foreground">© Karthikeya</p>
        </div>
      </footer>
    </div>
  );
};

export default Edit;
