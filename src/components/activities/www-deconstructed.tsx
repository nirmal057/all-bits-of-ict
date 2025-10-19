
"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Globe, Server, Link2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

const htmlExample = `
<!DOCTYPE html>
<html>
<head>
  <title>My Web Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>This is a paragraph.</p>
</body>
</html>
`.trim();

export function WwwDeconstructed({ isPrintView }: { isPrintView: boolean }) {
  const [url, setUrl] = useState('');
  const [protocol, setProtocol] = useState('');
  const [hostname, setHostname] = useState('');
  const [pathname, setPathname] = useState('');

  useEffect(() => {
    // This code runs only on the client, after hydration
    setUrl(window.location.href);
    setProtocol(window.location.protocol);
    setHostname(window.location.hostname);
    setPathname(window.location.pathname);
  }, []);

  if (isPrintView) {
    return (
      <div className="space-y-4 not-prose">
        <h4 className="font-semibold">WWW Deconstructed</h4>
        <div>
          <h5 className="font-bold mb-1">URL (Uniform Resource Locator)</h5>
          <p className="text-sm">A URL is the address of a resource on the web. E.g., `https://www.example.com/path`.</p>
        </div>
        <div>
          <h5 className="font-bold mb-1">HTTP (Hypertext Transfer Protocol)</h5>
          <p className="text-sm">The protocol used to fetch resources such as HTML documents.</p>
        </div>
        <div>
          <h5 className="font-bold mb-1">HTML (Hypertext Markup Language)</h5>
          <p className="text-sm">The standard markup language for creating web pages.</p>
          <pre className="text-xs p-2 bg-gray-100 rounded-md mt-1"><code>{htmlExample}</code></pre>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <Card className="max-w-2xl mx-auto my-4 not-prose">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Globe className="h-6 w-6" />
            WWW Deconstructed
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2"><Link2 className="h-5 w-5" /> URL (Uniform Resource Locator)</h3>
            <p className="text-sm text-muted-foreground">A URL is the address of a specific resource on the web. Let's break down the URL of this page:</p>
            {url ? (
              <div className="flex flex-wrap items-center gap-1 p-2 bg-muted rounded-md text-sm font-mono">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="secondary" className="cursor-help">{protocol}</Badge>
                  </TooltipTrigger>
                  <TooltipContent><p>Protocol: The method for exchanging data.</p></TooltipContent>
                </Tooltip>
                <span className="text-muted-foreground">//</span>
                <Tooltip>
                   <TooltipTrigger asChild>
                    <Badge variant="secondary" className="cursor-help">{hostname}</Badge>
                  </TooltipTrigger>
                  <TooltipContent><p>Hostname: The domain name that identifies the server.</p></TooltipContent>
                </Tooltip>
                <Tooltip>
                   <TooltipTrigger asChild>
                    <Badge variant="outline" className="cursor-help">{pathname}</Badge>
                  </TooltipTrigger>
                  <TooltipContent><p>Path: The specific file or resource on the server.</p></TooltipContent>
                </Tooltip>
              </div>
            ) : <p className="text-sm text-muted-foreground">Loading URL...</p>}
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2"><Server className="h-5 w-5" /> HTTP (Hypertext Transfer Protocol)</h3>
            <p className="text-sm text-muted-foreground">
              HTTP is the foundation of data communication for the World Wide Web. It's the protocol your browser uses to request a web page from a server, and how the server sends that page back to your browser.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2"><Code className="h-5 w-5" /> HTML (Hypertext Markup Language)</h3>
            <p className="text-sm text-muted-foreground">HTML is the standard markup language for documents designed to be displayed in a web browser. It forms the structure of a web page.</p>
            <pre className="p-4 rounded-md bg-muted text-xs overflow-x-auto">
              <code className="font-mono">{htmlExample}</code>
            </pre>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}

    