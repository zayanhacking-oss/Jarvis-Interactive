import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, Hash, Type, Braces, FileText, Copy, Check } from "lucide-react";

function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const sentences = text.trim() ? (text.match(/[.!?]+/g) || []).length || (text.trim() ? 1 : 0) : 0;
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        className="w-full min-h-[200px] rounded-lg border border-border/50 bg-card/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none font-mono"
        data-testid="input-word-counter"
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Words", value: words, icon: Hash },
          { label: "Characters", value: characters, icon: Type },
          { label: "Sentences", value: sentences, icon: FileText },
          { label: "Paragraphs", value: paragraphs, icon: FileText },
        ].map((stat) => (
          <Card key={stat.label} className="border-border/50 bg-card/30">
            <CardContent className="py-3 px-4 text-center">
              <stat.icon className="h-4 w-4 mx-auto text-primary mb-1" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CaseConverter() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = (fn: (s: string) => string) => {
    setText(fn(text));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const toTitleCase = (s: string) =>
    s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

  const toSentenceCase = (s: string) =>
    s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());

  const toCamelCase = (s: string) =>
    s.replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toLowerCase());

  const toSnakeCase = (s: string) =>
    s.replace(/([A-Z])/g, "_$1").replace(/[-\s]+/g, "_").toLowerCase().replace(/^_/, "");

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to convert..."
        className="w-full min-h-[150px] rounded-lg border border-border/50 bg-card/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none font-mono"
        data-testid="input-case-converter"
      />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => convert((s) => s.toUpperCase())} data-testid="button-uppercase">
          UPPERCASE
        </Button>
        <Button variant="outline" size="sm" onClick={() => convert((s) => s.toLowerCase())} data-testid="button-lowercase">
          lowercase
        </Button>
        <Button variant="outline" size="sm" onClick={() => convert(toTitleCase)} data-testid="button-titlecase">
          Title Case
        </Button>
        <Button variant="outline" size="sm" onClick={() => convert(toSentenceCase)} data-testid="button-sentencecase">
          Sentence case
        </Button>
        <Button variant="outline" size="sm" onClick={() => convert(toCamelCase)} data-testid="button-camelcase">
          camelCase
        </Button>
        <Button variant="outline" size="sm" onClick={() => convert(toSnakeCase)} data-testid="button-snakecase">
          snake_case
        </Button>
        <Button variant="outline" size="sm" onClick={copyToClipboard} data-testid="button-copy-case">
          {copied ? <Check className="h-3 w-3 mr-1" /> : <Copy className="h-3 w-3 mr-1" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}

function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Paste JSON here... e.g. {"key": "value"}'
        className="w-full min-h-[150px] rounded-lg border border-border/50 bg-card/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none font-mono"
        data-testid="input-json-input"
      />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={format} data-testid="button-format-json">
          Format
        </Button>
        <Button variant="outline" size="sm" onClick={minify} data-testid="button-minify-json">
          Minify
        </Button>
        {output && (
          <Button variant="outline" size="sm" onClick={copyOutput} data-testid="button-copy-json">
            {copied ? <Check className="h-3 w-3 mr-1" /> : <Copy className="h-3 w-3 mr-1" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        )}
      </div>
      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive font-mono" data-testid="text-json-error">
          {error}
        </div>
      )}
      {output && (
        <pre
          className="p-4 rounded-lg bg-card/30 border border-border/50 text-sm font-mono overflow-auto max-h-[300px]"
          data-testid="text-json-output"
        >
          {output}
        </pre>
      )}
    </div>
  );
}

function MarkdownPreview() {
  const [markdown, setMarkdown] = useState("# Hello JARVIS\n\nType some **markdown** here and see it rendered.\n\n- Item one\n- Item two\n- Item three\n\n> This is a blockquote\n\n```\ncode block example\n```");

  const renderMarkdown = (md: string) => {
    let html = md
      .replace(/^### (.+)$/gm, '<h3 class="text-lg font-bold mt-4 mb-2">$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mt-4 mb-2">$1</h2>')
      .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
      .replace(/^> (.+)$/gm, '<blockquote class="border-l-2 border-primary/50 pl-4 italic text-muted-foreground my-2">$1</blockquote>')
      .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
      .replace(/\n{2,}/g, '<div class="my-3"></div>')
      .replace(/\n/g, "<br>");
    return html;
  };

  return (
    <div className="grid md:grid-cols-2 gap-4 min-h-[300px]">
      <div className="space-y-2">
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Input</p>
        <textarea
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          className="w-full h-[300px] rounded-lg border border-border/50 bg-card/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none font-mono"
          data-testid="input-markdown"
        />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Preview</p>
        <div
          className="h-[300px] overflow-auto rounded-lg border border-border/50 bg-card/30 px-4 py-3 text-sm prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }}
          data-testid="text-markdown-preview"
        />
      </div>
    </div>
  );
}

export default function Tools() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3" data-testid="text-page-title">
          <Wrench className="h-6 w-6 text-primary" />
          Utilities
        </h1>
        <p className="text-muted-foreground text-sm font-mono">
          Text processing and analysis tools
        </p>
      </div>

      <Tabs defaultValue="wordcount" className="w-full">
        <TabsList className="w-full grid grid-cols-4 bg-card/50 border border-border/50">
          <TabsTrigger value="wordcount" className="font-mono text-xs" data-testid="tab-word-counter">
            <Hash className="h-3.5 w-3.5 mr-1.5" />
            Words
          </TabsTrigger>
          <TabsTrigger value="case" className="font-mono text-xs" data-testid="tab-case-converter">
            <Type className="h-3.5 w-3.5 mr-1.5" />
            Case
          </TabsTrigger>
          <TabsTrigger value="json" className="font-mono text-xs" data-testid="tab-json-formatter">
            <Braces className="h-3.5 w-3.5 mr-1.5" />
            JSON
          </TabsTrigger>
          <TabsTrigger value="markdown" className="font-mono text-xs" data-testid="tab-markdown-preview">
            <FileText className="h-3.5 w-3.5 mr-1.5" />
            Markdown
          </TabsTrigger>
        </TabsList>

        <Card className="mt-4 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-6">
            <TabsContent value="wordcount" className="mt-0">
              <WordCounter />
            </TabsContent>
            <TabsContent value="case" className="mt-0">
              <CaseConverter />
            </TabsContent>
            <TabsContent value="json" className="mt-0">
              <JsonFormatter />
            </TabsContent>
            <TabsContent value="markdown" className="mt-0">
              <MarkdownPreview />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
