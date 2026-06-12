import { ARTIFACTS_MAP } from "@/lib/constants";
import { FileText, Database, GitMerge, Layout, Code } from "lucide-react";

interface ArtifactListProps {
  artifacts: string[];
}

export function ArtifactList({ artifacts }: ArtifactListProps) {
  const getIcon = (art: string) => {
    switch (art.toLowerCase()) {
      case "bpmn":
        return <GitMerge className="h-5 w-5 text-purple-600 dark:text-purple-400" />;
      case "erd":
        return <Database className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
      case "user story":
        return <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case "wireframe":
        return <Layout className="h-5 w-5 text-orange-600 dark:text-orange-400" />;
      case "api notes":
        return <Code className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />;
      default:
        return <FileText className="h-5 w-5 text-zinc-650" />;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      {artifacts.map((art) => {
        const title = ARTIFACTS_MAP[art as keyof typeof ARTIFACTS_MAP] || art;
        return (
          <div
            key={art}
            className="flex items-center gap-3.5 p-4 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850">
              {getIcon(art)}
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{art}</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
