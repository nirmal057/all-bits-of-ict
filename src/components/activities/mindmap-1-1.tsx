
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon, Share2, Database, GitBranch, HeartHandshake, Package, BrainCircuit, Zap, Workflow, Search, CheckCircle, SlidersHorizontal, Cpu, DatabaseZap, Trash2, Milestone, ShieldCheck, Gem, Clock, Binary, Text, Hash, Music, Video, UserCheck, Eye, ChevronsRight, Clock2, TrendingUp, HandCoins, Laptop, XCircle } from "lucide-react";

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
      isCentral && "bg-primary text-primary-foreground border-primary-foreground/50 w-48 h-24 flex-col p-3",
      isSubTopic && "bg-card w-56 p-3",
      isLeaf && "bg-background text-sm p-2 px-3 w-44"
    )}>
      {Icon && <Icon className={cn(
        isCentral ? "h-6 w-6 mb-1" : 
        isSubTopic ? "h-5 w-5 mr-2" :
        "h-4 w-4 mr-2 text-muted-foreground"
      )} />}
      <span className={cn(
        isCentral ? "font-bold text-base" :
        isSubTopic ? "font-semibold text-sm" :
        "font-normal text-xs"
      , "text-sm")}>{title}</span>
    </div>
    {children && <div className={cn(
      "mt-8 flex justify-center gap-4 relative",
      level === 0 && "gap-x-8 lg:gap-x-16",
      level > 0 && "flex-col items-center gap-y-8"
    )}>
       {level < 2 && <div className="absolute top-0 left-0 right-0 h-px bg-border -translate-y-4"></div>}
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
        <CardContent className="p-4 md:p-6">
            <div className="flex justify-center overflow-x-auto py-8">
                 <Node title="දත්ත සහ තොරතුරු" Icon={BrainCircuit} isCentral level={0}>
                    <Node title="දත්ත යනු කුමක්ද?" Icon={Database} isSubTopic level={1}>
                       <Node title="අමු කරුණු, සංඛ්‍යා, සංකේත" isLeaf level={2}>
                           <Node title="සංඛ්‍යා (Numbers)" Icon={Binary} isLeaf level={3}/>
                           <Node title="ලිඛිත සටහන් (Text)" Icon={Text} isLeaf level={3}/>
                           <Node title="සංකේත (Symbols)" Icon={Hash} isLeaf level={3}/>
                           <Node title="ශබ්ද (Audio)" Icon={Music} isLeaf level={3}/>
                           <Node title="දෘශ්‍ය (Video)" Icon={Video} isLeaf level={3}/>
                       </Node>
                    </Node>
                    <Node title="දත්ත vs තොරතුරු" Icon={HeartHandshake} isSubTopic level={1}>
                        <Node title="දත්ත (අමු කරුණු)" Icon={Database} isLeaf level={2} />
                        <Node title="ක්‍රියාවලිය (Process)" Icon={Cpu} isLeaf level={2} />
                        <Node title="තොරතුරු (අර්ථවත්)" Icon={CheckCircle} isLeaf level={2} />
                        <Node title="දත්ත වර්ග" Icon={Milestone} isLeaf level={2}>
                            <Node title="ගුණාත්මක (Qualitative)" Icon={UserCheck} isLeaf level={3}/>
                            <Node title="ප්‍රමාණාත්මක (Quantitative)" Icon={TrendingUp} isLeaf level={3}>
                                <Node title="විවික්ත (Discrete)" Icon={HandCoins} isLeaf level={4}/>
                                <Node title="සන්තතික (Continuous)" Icon={ChevronsRight} isLeaf level={4}/>
                            </Node>
                        </Node>
                    </Node>
                    <Node title="දත්ත ජීවන චක්‍රය" Icon={GitBranch} isSubTopic level={1}>
                        <Node title="දත්ත නිර්මාණය/එකතු කිරීම" Icon={DatabaseZap} isLeaf level={2}>
                            <Node title="සෘජු ආදානය" isLeaf level={3}/>
                            <Node title="ස්වයංක්‍රීය ජනනය" isLeaf level={3}/>
                        </Node>
                        <Node title="දත්ත කළමනාකරණය" Icon={SlidersHorizontal} isLeaf level={2}>
                            <Node title="ගබඩා කිරීම (Storage)" isLeaf level={3}/>
                            <Node title="සැකසීම (Processing)" isLeaf level={3}/>
                            <Node title="භාවිතය (Usage)" isLeaf level={3}/>
                            <Node title="ලේඛනාගාරගත කිරීම (Archiving)" isLeaf level={3}/>
                        </Node>
                        <Node title="දත්ත ඉවත් කිරීම" Icon={Trash2} isLeaf level={2}>
                            <Node title="ආරක්ෂාව (Security)" isLeaf level={3}/>
                            <Node title="පිරිවැය අඩු කිරීම" isLeaf level={3}/>
                        </Node>
                    </Node>
                    <Node title="වටිනා තොරතුරු" Icon={Package} isSubTopic level={1}>
                        <Node title="අදාලත්වය (Relevance)" Icon={UserCheck} isLeaf level={2} />
                        <Node title="කාලීන බව (Timeliness)" Icon={Clock} isLeaf level={2} />
                        <Node title="නිරවද්‍යතාව (Accuracy)" Icon={CheckCircle} isLeaf level={2} />
                         <Node title="පූර්ණත්වය (Completeness)" Icon={Laptop} isLeaf level={2} />
                         <Node title="තේරුම් ගැනීමේ හැකියාව" Icon={Eye} isLeaf level={2} />
                         <Node title="අවිනිශ්චිතතාව අඩු වීම" Icon={XCircle} isLeaf level={2} />
                    </Node>
                    <Node title="මහා දත්ත (Big Data)" Icon={Zap} isSubTopic level={1}>
                        <Node title="පරිමාව (Volume)" Icon={Database} isLeaf level={2} />
                        <Node title="වේගය (Velocity)" Icon={Clock2} isLeaf level={2} />
                        <Node title="විවිධත්වය (Variety)" Icon={GitBranch} isLeaf level={2} />
                        <Node title="සත්‍යතාව (Veracity)" Icon={ShieldCheck} isLeaf level={2} />
                        <Node title="වටිනාකම (Value)" Icon={Gem} isLeaf level={2} />
                    </Node>
                 </Node>
            </div>
        </CardContent>
    </Card>
  );
};
