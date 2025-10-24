
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon, Share2, Database, GitBranch, HeartHandshake, Package, BrainCircuit, Zap, Workflow, Search, CheckCircle, SlidersHorizontal, Cpu, DatabaseZap, Trash2, Milestone, ShieldCheck, Gem, Clock } from "lucide-react";

interface NodeProps {
  title: string;
  Icon?: LucideIcon;
  children?: React.ReactNode;
  className?: string;
  isCentral?: boolean;
  isSubTopic?: boolean;
  isLeaf?: boolean;
  level?: number;
}

const Node = ({ title, Icon, children, className, isCentral = false, isSubTopic = false, isLeaf = false, level = 0 }: NodeProps) => (
  <div className={cn("relative flex flex-col items-center", className)}>
     {level > 1 && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full h-4 w-px bg-border"></div>}
    <div className={cn(
      "flex items-center justify-center rounded-lg border-2 shadow-sm text-center",
      isCentral && "bg-primary text-primary-foreground border-primary-foreground/50 w-40 h-24 flex-col p-3",
      isSubTopic && "bg-card w-48 p-3",
      isLeaf && "bg-background text-sm p-2 px-3 w-40"
    )}>
      {Icon && <Icon className={cn(
        isCentral ? "h-6 w-6 mb-1" : 
        isSubTopic ? "h-5 w-5 mr-2" :
        "h-4 w-4 mr-2 text-muted-foreground"
      )} />}
      <span className={cn(
        isCentral ? "font-bold" :
        isSubTopic ? "font-semibold" :
        "font-normal"
      , "text-sm")}>{title}</span>
    </div>
    {children && <div className="mt-8 flex justify-center gap-6 relative">
       <div className="absolute top-0 left-0 right-0 h-px bg-border -translate-y-4"></div>
      {children}
    </div>}
  </div>
);

export const Mindmap1_1 = () => {
  return (
    <Card className="not-prose my-6 w-full">
        <CardHeader>
            <CardTitle>Mindmap: දත්ත සහ තොරතුරු මූලික සංකල්ප</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
            <div className="flex justify-center overflow-x-auto py-8">
                 <Node title="දත්ත සහ තොරතුරු" Icon={BrainCircuit} isCentral>
                    <Node title="දත්ත ජීවන චක්‍රය" Icon={GitBranch} isSubTopic level={2}>
                        <Node title="දත්ත නිර්මාණය" Icon={DatabaseZap} isLeaf level={3} />
                        <Node title="දත්ත කළමනාකරණය" Icon={SlidersHorizontal} isLeaf level={3} />
                        <Node title="දත්ත ඉවත් කිරීම" Icon={Trash2} isLeaf level={3} />
                    </Node>
                    <Node title="දත්ත vs තොරතුරු" Icon={HeartHandshake} isSubTopic level={2}>
                        <Node title="දත්ත (අමු කරුණු)" Icon={Database} isLeaf level={3} />
                        <Node title="ක්‍රියාවලිය (Process)" Icon={Cpu} isLeaf level={3} />
                        <Node title="තොරතුරු (අර්ථවත්)" Icon={CheckCircle} isLeaf level={3} />
                        <Node title="ගුණාත්මක vs ප්‍රමාණාත්මක" Icon={Milestone} isLeaf level={3} />
                    </Node>
                    <Node title="වටිනා තොරතුරු" Icon={Package} isSubTopic level={2}>
                        <Node title="අදාලත්වය (Relevance)" isLeaf level={3} />
                        <Node title="කාලීන බව (Timeliness)" Icon={Clock} isLeaf level={3} />
                        <Node title="නිරවද්‍යතාව (Accuracy)" isLeaf level={3} />
                         <Node title="පූර්ණත්වය (Completeness)" isLeaf level={3} />
                         <Node title="තේරුම් ගැනීමේ හැකියාව" isLeaf level={3} />
                    </Node>
                    <Node title="මහා දත්ත (Big Data)" Icon={Zap} isSubTopic level={2}>
                        <Node title="පරිමාව (Volume)" isLeaf level={3} />
                        <Node title="වේගය (Velocity)" isLeaf level={3} />
                        <Node title="විවිධත්වය (Variety)" isLeaf level={3} />
                        <Node title="සත්‍යතාව (Veracity)" Icon={ShieldCheck} isLeaf level={3} />
                        <Node title="වටිනාකම (Value)" Icon={Gem} isLeaf level={3} />
                    </Node>
                 </Node>
            </div>
        </CardContent>
    </Card>
  );
};
