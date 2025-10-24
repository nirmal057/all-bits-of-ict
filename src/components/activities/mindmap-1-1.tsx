"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon, Share2, Database, GitBranch, HeartHandshake, Package, BrainCircuit, Zap } from "lucide-react";

interface MindMapNodeProps {
  title: string;
  Icon: LucideIcon;
  children?: React.ReactNode;
  className?: string;
  isCentral?: boolean;
}

const Node = ({ title, Icon, children, className, isCentral = false }: MindMapNodeProps) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className={cn(
        "flex items-center justify-center p-3 rounded-lg border-2 shadow-sm",
        isCentral 
            ? "bg-primary text-primary-foreground border-primary-foreground/50 w-32 h-24 flex-col" 
            : "bg-card w-48"
    )}>
      <Icon className={cn("mb-1", isCentral ? "h-6 w-6" : "h-5 w-5 mr-2")} />
      <span className={cn("text-center text-sm", isCentral ? "font-bold" : "font-semibold")}>{title}</span>
    </div>
    {children && <div className="mt-4 flex justify-center gap-4 relative">{children}</div>}
  </div>
);

const Connector = () => (
    <div className="absolute top-[-20px] left-1/2 w-px h-5 bg-border -translate-x-1/2"></div>
);

export const Mindmap1_1 = () => {
  return (
    <Card className="not-prose my-6 w-full overflow-x-auto">
        <CardHeader>
            <CardTitle>Mindmap: දත්ත සහ තොරතුරු මූලික සංකල්ප</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
            <div className="flex justify-center">
                 <Node title="දත්ත සහ තොරතුරු" Icon={BrainCircuit} isCentral>
                    <div className="absolute top-full w-full h-10 border-b-2 border-l-2 border-r-2 border-border rounded-b-lg"></div>
                    <Node title="දත්ත ජීවන චක්‍රය" Icon={GitBranch} className="relative mt-16">
                        <Connector />
                    </Node>
                    <Node title="දත්ත vs තොරතුරු" Icon={HeartHandshake} className="relative mt-16">
                         <Connector />
                    </Node>
                    <Node title="වටිනා තොරතුරු" Icon={Package} className="relative mt-16">
                         <Connector />
                    </Node>
                    <Node title="මහා දත්ත (Big Data)" Icon={Zap} className="relative mt-16">
                         <Connector />
                    </Node>
                 </Node>
            </div>
        </CardContent>
    </Card>
  );
};
