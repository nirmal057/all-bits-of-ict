
"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'inherit'
});

interface FlowchartProps {
  mermaidCode: string;
}

const FlowchartRenderer: React.FC<FlowchartProps> = ({ mermaidCode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  useEffect(() => {
    if (mermaidCode && ref.current) {
      try {
        mermaid.render('flowchart-svg' + Date.now(), mermaidCode).then(({ svg }) => {
            setSvg(svg);
            setError(null);
        }).catch(e => {
            console.error(e);
            setError("Failed to render diagram. Check Mermaid syntax.");
        });
      } catch (e) {
        console.error(e);
        setError("Diagram rendering failed.");
      }
    }
  }, [mermaidCode]);

  return (
    <div className="flex justify-center my-4">
      {error && <div className="text-destructive text-sm p-4 bg-destructive/10 rounded-md">{error}</div>}
      {svg && !error ? (
        <div ref={ref} dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        !error && <p>Loading diagram...</p>
      )}
    </div>
  );
};


const KMapCell = ({ val, x, y, className }: { val: string, x: number, y: number, className?: string }) => (
    <text x={x} y={y} textAnchor="middle" alignmentBaseline="middle" className={cn("text-lg font-bold", className)}>{val}</text>
);

export const KMap2024Q14 = () => (
    <svg viewBox="0 0 250 150" className="w-full max-w-xs h-auto">
        {/* Grid lines */}
        <line x1="50" y1="50" x2="250" y2="50" className="stroke-foreground" />
        <line x1="50" y1="90" x2="250" y2="90" className="stroke-foreground" />
        <line x1="100" y1="10" x2="100" y2="130" className="stroke-foreground" />
        <line x1="150" y1="10" x2="150" y2="130" className="stroke-foreground" />
        <line x1="200" y1="10" x2="200" y2="130" className="stroke-foreground" />


        {/* Labels */}
        <text x="25" y="35" className="text-sm fill-muted-foreground">y</text>
        <text x="5" y="70" className="text-sm fill-muted-foreground">0</text>
        <text x="5" y="110" className="text-sm fill-muted-foreground">1</text>
        <text x="45" y="20" className="text-sm fill-muted-foreground">xz</text>
        <text x="75" y="35" className="text-sm fill-muted-foreground">00</text>
        <text x="125" y="35" className="text-sm fill-muted-foreground">01</text>
        <text x="175" y="35" className="text-sm fill-muted-foreground">11</text>
        <text x="225" y="35" className="text-sm fill-muted-foreground">10</text>
        
        {/* K-Map values */}
        <KMapCell val="0" x="75" y="70" />
        <KMapCell val="1" x="125" y="70" />
        <KMapCell val="0" x="175" y="70" />
        <KMapCell val="0" x="225" y="70" />

        <KMapCell val="0" x="75" y="110" />
        <KMapCell val="1" x="125" y="110" />
        <KMapCell val="0" x="175" y="110" />
        <KMapCell val="0" x="225" y="110" />

        {/* Grouping */}
        <rect x="105" y="55" width="40" height="70" rx="5" ry="5" className="fill-primary/20 stroke-primary" strokeWidth="2" />
    </svg>
);


export const LogicGate2024Q12 = () => (
    <svg viewBox="0 0 300 100" className="w-full max-w-[250px] h-auto">
      <text x="10" y="25">X</text><line x1="20" y1="20" x2="50" y2="20" className="stroke-foreground"/>
      <text x="10" y="55">Y</text><line x1="20" y1="50" x2="50" y2="50" className="stroke-foreground"/>
      <text x="10" y="85">Z</text><line x1="20" y1="80" x2="160" y2="80" className="stroke-foreground"/>

      <path d="M 50 10 C 70 10, 70 60, 50 60 L 50 10 Z" className="fill-card stroke-foreground" strokeWidth="1.5" />
      <circle cx="80" cy="35" r="3" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <line x1="83" y1="35" x2="120" y2="35" className="stroke-foreground"/>

      <path d="M 160 30 L 160 85 C 180 85, 180 30, 160 30 Z" transform="translate(-20,0)" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <line x1="183" y1="57.5" x2="220" y2="57.5" className="stroke-foreground"/>
      <text x="230" y="62.5">F</text>
    </svg>
);

export const MotherboardDiagram2024Q5 = () => (
  <FlowchartRenderer mermaidCode={`
    graph TD
      subgraph Motherboard
        direction TB
        subgraph CPU_Area [X - CPU Socket]
          CPU[CPU]
        end
        subgraph RAM_Area [Y - RAM Slots]
          RAM1[Slot] & RAM2[Slot]
        end
        subgraph PCIe_Area [Z - PCIe Slot]
          PCIe[Slot for Video Card]
        end
        subgraph IO_Ports [I/O Ports]
          C[C: Audio]
          E[E: USB]
          D[D: Network]
        end
        subgraph Storage_Connector [A - Storage Connector]
          SATA[SATA]
        end
        subgraph BIOS_Chip [B - ROM BIOS]
          BIOS[BIOS]
        end

        CPU_Area --> PCIe_Area
        CPU_Area --> RAM_Area
        Storage_Connector --> CPU_Area
        IO_Ports --> CPU_Area
        BIOS_Chip --> CPU_Area
      end
  `} />
);


export const DFD2023P1Q28 = () => (
     <svg viewBox="0 0 450 300" className="w-full max-w-lg h-auto">
      <defs>
        <marker id="arrow-dfd" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
      </defs>
      {/* External Entity */}
      <rect x="20" y="125" width="80" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
      <text x="60" y="152.5" textAnchor="middle">සාමාජිකයා</text>
      
      {/* Process 1 */}
      <ellipse cx="200" cy="70" rx="60" ry="30" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <text x="200" y="65" textAnchor="middle" className="text-sm">1.0</text>
      <text x="200" y="80" textAnchor="middle" className="text-sm">පොත් සෙවීම</text>

      {/* Process 2 */}
       <ellipse cx="200" cy="230" rx="60" ry="30" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <text x="200" y="225" textAnchor="middle" className="text-sm">2.0</text>
      <text x="200" y="240" textAnchor="middle" className="text-sm">පොත් තාවකාලිකව</text>
      
      {/* Process 3 */}
       <ellipse cx="370" cy="150" rx="60" ry="30" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <text x="370" y="145" textAnchor="middle" className="text-sm">3.0</text>
      <text x="370" y="160" textAnchor="middle" className="text-sm">පොත් නැවත භාරදීම</text>
      
      {/* Data Stores */}
      <rect x="280" y="20" width="100" height="40" className="fill-card stroke-foreground" strokeWidth="1.5" strokeDasharray="5,5"/>
      <text x="330" y="45" textAnchor="middle">D1 පොත්</text>
      <line x1="280" y1="40" x2="380" y2="40" className="stroke-foreground" />
      
      <rect x="280" y="240" width="100" height="40" className="fill-card stroke-foreground" strokeWidth="1.5" strokeDasharray="5,5"/>
      <text x="330" y="265" textAnchor="middle">D2 සාමාජිකයින්</text>
      <line x1="280" y1="260" x2="380" y2="260" className="stroke-foreground" />

      {/* Arrows */}
      <line x1="100" y1="135" x2="180" y2="85" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />
      <text x="140" y="100" className="text-xs fill-muted-foreground">(P)</text>
      <line x1="180" y1="55" x2="100" y2="125" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />
      <text x="120" y="80" className="text-xs fill-muted-foreground">සෙවුම් ප්‍රතිඵල</text>

      <line x1="200" y1="100" x2="200" y2="200" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />
      <text x="205" y="150" className="text-xs fill-muted-foreground">(Q)</text>

      <line x1="260" y1="230" x2="300" y2="240" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />
      <text x="280" y="225" className="text-xs fill-muted-foreground">(R)</text>

      <line x1="280" y1="40" x2="250" y2="65" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />
      <line x1="330" y1="240" x2="350" y2="180" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />

      <line x1="100" y1="165" x2="310" y2="160" markerEnd="url(#arrow-dfd)" className="stroke-foreground" />
      <text x="200" y="175" className="text-xs fill-muted-foreground">(S)</text>

    </svg>
);


export const ERDiagram2023P1Q34 = () => (
     <svg viewBox="0 0 350 250" className="w-full max-w-sm h-auto">
        <rect x="125" y="100" width="100" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="175" y="128" textAnchor="middle" className="font-semibold">Employee</text>

        {/* Attributes */}
        <g>
            <line x1="175" y1="100" x2="175" y2="50" className="stroke-foreground" />
            <ellipse cx="175" cy="30" rx="60" ry="20" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <text x="175" y="33" textAnchor="middle" className="text-sm underline">Employee_Number</text>
        </g>
        <g>
            <line x1="225" y1="110" x2="285" y2="80" className="stroke-foreground" />
            <ellipse cx="295" cy="60" rx="50" ry="20" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <text x="295" y="63" textAnchor="middle" className="text-sm">Employee_Name</text>
        </g>
        <g>
            <line x1="125" y1="110" x2="65" y2="80" className="stroke-foreground" />
            <ellipse cx="55" cy="60" rx="50" ry="20" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <text x="55" y="63" textAnchor="middle" className="text-sm">Designation</text>
        </g>
         <g>
            <line x1="125" y1="140" x2="65" y2="170" className="stroke-foreground" />
            <ellipse cx="55" cy="190" rx="50" ry="20" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <text x="55" y="193" textAnchor="middle" className="text-sm">Qualifications</text>
             <ellipse cx="55" cy="190" rx="45" ry="16" className="fill-card stroke-foreground" strokeWidth="1.5" />
        </g>
         <g>
            <line x1="225" y1="140" x2="285" y2="170" className="stroke-foreground" />
            <ellipse cx="295" cy="190" rx="55" ry="20" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <text x="295" y="193" textAnchor="middle" className="text-sm">Date_of_Birth</text>

            <line x1="295" y1="210" x2="295" y2="225" className="stroke-foreground" />
            <ellipse cx="295" cy="235" rx="25" ry="12" className="fill-card stroke-foreground" strokeDasharray="3" strokeWidth="1.5" />
             <text x="295" y="238" textAnchor="middle" className="text-sm">Age</text>
        </g>
    </svg>
)

export const ERDiagram2023P1Q35 = () => (
     <svg viewBox="0 0 400 150" className="w-full max-w-lg h-auto">
        {/* Lecturer Entity */}
        <rect x="20" y="50" width="100" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="70" y="78" textAnchor="middle" className="font-semibold">Lecturer</text>
        
        {/* Course Entity */}
        <rect x="280" y="50" width="100" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="330" y="78" textAnchor="middle" className="font-semibold">Course</text>
        
        {/* Relationship */}
        <path d="M 120 75 L 180 75 L 200 55 L 220 75 L 280 75" className="fill-none stroke-foreground" strokeWidth="1.5"/>
        <text x="200" y="45" textAnchor="middle" className="text-sm">Teaches</text>

        {/* Cardinality */}
        <text x="130" y="70" className="text-sm">1</text>
        <text x="260" y="70" className="text-sm">M</text>
    </svg>
);

export const DFD2023P2Q4 = () => (
     <svg viewBox="0 0 450 300" className="w-full max-w-lg h-auto">
      <defs>
        <marker id="arrow-dfd2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
      </defs>
      {/* Entities */}
      <rect x="10" y="50" width="100" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
      <text x="60" y="78" textAnchor="middle" className="font-bold">(P)</text>
      
      <rect x="10" y="200" width="100" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
      <text x="60" y="228" textAnchor="middle" className="font-bold">(W)</text>

      {/* Processes */}
      <ellipse cx="220" cy="50" rx="60" ry="30" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <text x="220" y="45" textAnchor="middle" className="text-sm">1.0</text>
      <text x="220" y="60" textAnchor="middle" className="font-bold text-sm">(R)</text>
      
      <ellipse cx="220" cy="150" rx="60" ry="30" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <text x="220" y="145" textAnchor="middle" className="text-sm">2.0</text>
      <text x="220" y="160" textAnchor="middle" className="font-bold text-sm">(U)</text>
      
      <ellipse cx="220" cy="250" rx="60" ry="30" className="fill-card stroke-foreground" strokeWidth="1.5"/>
      <text x="220" y="245" textAnchor="middle" className="text-sm">3.0</text>
      <text x="220" y="260" textAnchor="middle" className="font-bold text-sm">Student Mgt</text>

      {/* Data Stores */}
      <rect x="330" y="50" width="100" height="40" className="fill-card stroke-foreground" strokeWidth="1.5" strokeDasharray="5,5"/>
      <text x="380" y="70" textAnchor="middle">D1 (S)</text>
      <line x1="330" y1="70" x2="430" y2="70" className="stroke-foreground" />
      
      <rect x="330" y="230" width="100" height="40" className="fill-card stroke-foreground" strokeWidth="1.5" strokeDasharray="5,5"/>
      <text x="380" y="250" textAnchor="middle">D2 (T)</text>
      <line x1="330" y1="250" x2="430" y2="250" className="stroke-foreground" />
      
      {/* Arrows */}
      <line x1="110" y1="60" x2="160" y2="60" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="135" y="55" textAnchor="middle" className="text-xs">Student No + Req Details</text>
      
      <line x1="160" y1="40" x2="110" y2="40" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="135" y="35" textAnchor="middle" className="text-xs">Results</text>
      
      <line x1="280" y1="65" x2="330" y2="65" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="305" y="60" textAnchor="middle" className="text-xs">(Q)</text>
      
      <line x1="110" y1="150" x2="160" y2="150" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="135" y="145" textAnchor="middle" className="text-xs">Student No</text>
      
      <line x1="160" y1="160" x2="110" y2="160" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="135" y="175" textAnchor="middle" className="text-xs">Student Details</text>
      
      <line x1="110" y1="240" x2="160" y2="240" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="135" y="235" textAnchor="middle" className="text-xs">Student Details</text>
      
      <line x1="160" y1="260" x2="110" y2="260" markerEnd="url(#arrow-dfd2)" className="stroke-foreground"/>
      <text x="135" y="275" textAnchor="middle" className="text-xs">Confirmation</text>
      
      <line x1="280" y1="250" x2="330" y2="250" markerEnd="url(#arrow-dfd2)" className="stroke-foreground" />
      <text x="305" y="245" textAnchor="middle" className="text-xs">Student Details</text>
      
      <line x1="330" y1="260" x2="280" y2="260" markerEnd="url(#arrow-dfd2)" className="stroke-foreground" />
      <text x="305" y="275" textAnchor="middle" className="text-xs">Student Details</text>

    </svg>
)

export const AnalogDigitalSignal2024Q18 = () => (
    <svg viewBox="0 0 400 150" className="w-full max-w-lg h-auto">
        <g transform="translate(10, 10)">
            <text x="75" y="10" textAnchor="middle" className="font-semibold">A</text>
            <rect x="0" y="20" width="150" height="100" className="fill-none stroke-foreground" strokeWidth="1"/>
            <path d="M 0 70 Q 37.5 20, 75 70 T 150 70" stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
            <line x1="0" y1="70" x2="150" y2="70" className="stroke-foreground stroke-dashed" strokeWidth="0.5"/>
            <text x="-5" y="70" textAnchor="end" className="text-xs">V</text>
            <text x="75" y="130" textAnchor="middle" className="text-xs">t</text>
        </g>
         <g transform="translate(200, 10)">
            <text x="75" y="10" textAnchor="middle" className="font-semibold">B</text>
            <rect x="0" y="20" width="150" height="100" className="fill-none stroke-foreground" strokeWidth="1"/>
            <path d="M 0 95 L 25 95 L 25 45 L 50 45 L 50 95 L 75 95 L 75 45 L 100 45 L 100 95 L 125 95 L 125 45 L 150 45" stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
             <line x1="0" y1="70" x2="150" y2="70" className="stroke-foreground stroke-dashed" strokeWidth="0.5"/>
             <text x="-5" y="45" textAnchor="end" className="text-xs">1</text>
             <text x="-5" y="95" textAnchor="end" className="text-xs">0</text>
            <text x="75" y="130" textAnchor="middle" className="text-xs">t</text>
        </g>
    </svg>
)

export const SequentialLogicCircuit2019Q10 = () => (
     <svg viewBox="0 0 300 150" className="w-full max-w-sm h-auto">
      <defs>
        <marker id="arrow-seq" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
      </defs>
      
      {/* Input */}
      <line x1="10" y1="75" x2="50" y2="75" markerEnd="url(#arrow-seq)" className="stroke-foreground"/>
      <text x="25" y="70" textAnchor="middle" className="text-sm">Input</text>
      
      {/* Block A */}
      <rect x="50" y="50" width="100" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
      <text x="100" y="78" textAnchor="middle" className="font-bold">A</text>
      
      {/* Output */}
       <line x1="150" y1="75" x2="200" y2="75" markerEnd="url(#arrow-seq)" className="stroke-foreground"/>
      <text x="175" y="70" textAnchor="middle" className="text-sm">Output</text>
      
      {/* Block B and loop */}
      <rect x="200" y="50" width="50" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
      <text x="225" y="78" textAnchor="middle" className="font-bold">B</text>
      
      <line x1="225" y1="100" x2="225" y2="120" className="stroke-foreground"/>
      <line x1="225" y1="120" x2="75" y2="120" className="stroke-foreground"/>
      <line x1="75" y1="120" x2="75" y2="100" markerEnd="url(#arrow-seq)" className="stroke-foreground"/>

    </svg>
)

export const NANDGateCircuit2019Q11 = () => (
     <svg viewBox="0 0 400 200" className="w-full max-w-md h-auto">
        {/* Inputs */}
        <text x="10" y="25">A</text><line x1="20" y1="20" x2="50" y2="20" className="stroke-foreground"/>
        <text x="10" y="55">B</text><line x1="20" y1="50" x2="50" y2="50" className="stroke-foreground"/>
        <text x="10" y="125">X</text><line x1="20" y1="120" x2="50" y2="120" className="stroke-foreground"/>
        <text x="10" y="155">Y</text><line x1="20" y1="150" x2="50" y2="150" className="stroke-foreground"/>

        {/* First layer of NAND gates */}
        {/* NAND 1 (A,B) */}
        <path d="M 50 10 C 70 10, 70 60, 50 60 L 50 10 Z" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <circle cx="80" cy="35" r="3" className="fill-card stroke-foreground" strokeWidth="1.5"/>
        <line x1="83" y1="35" x2="120" y2="35" className="stroke-foreground"/>

         {/* NAND 2 (X,Y) */}
        <path d="M 50 110 C 70 110, 70 170, 50 170 L 50 110 Z" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <circle cx="80" cy="140" r="3" className="fill-card stroke-foreground" strokeWidth="1.5"/>
        <line x1="83" y1="140" x2="120" y2="140" className="stroke-foreground"/>
        
        {/* Second layer of NAND gates */}
        <line x1="120" y1="35" x2="150" y2="70" className="stroke-foreground"/>
        <line x1="120" y1="140" x2="150" y2="110" className="stroke-foreground"/>

        <path d="M 150 60 C 170 60, 170 120, 150 120 L 150 60 Z" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <circle cx="180" cy="90" r="3" className="fill-card stroke-foreground" strokeWidth="1.5"/>
        <line x1="183" y1="90" x2="220" y2="90" className="stroke-foreground"/>
        <text x="230" y="95">F</text>
    </svg>
)

export const Flowchart2019Q32 = () => (
    <FlowchartRenderer mermaidCode={`
        flowchart TD
            Start((Start)) --> Read[Read L, K]
            Read --> InitN[n ← len(L)]
            InitN --> InitCount[count ← 0]
            InitCount --> Condition{Q}
            Condition -- True --> ProcessP[P]
            ProcessP --> LoopBack
            subgraph Loop
              direction LR
              LoopBack( ) -.-> Condition
            end
            Condition -- False --> Print[Print count]
    `} />
);


export const Flowchart2024Q29 = () => (
    <FlowchartRenderer mermaidCode={`
      flowchart TD
        Start[ආරම්භය] --> A[A]
        A --> Decision1{පරිශීලකයාට වෙන් කිරීමක් සිදු කිරීමට අවශ්‍ය නම්}
        Decision1 -- Yes --> B[B]
        Decision1 -- No --> End[අවසානය]
        B --> C[C]
        C --> Decision2{පරිශීලකයා සිසුවකු නොවේ නම්}
        Decision2 -- Yes --> D[D]
        Decision2 -- No --> Confirm[වෙන් කිරීම ස්ථිර කර...]
        D --> Confirm
        Confirm --> End
    `} />
);

export const NormalizationTable2024Q34 = () => (
    <div className="w-full overflow-x-auto text-sm">
        <table className="border-collapse border border-foreground">
            <thead className="bg-muted">
                <tr><th className="border p-2" colSpan={4}>ප්‍රමත අවස්ථා (Normal Forms)</th><th className="border p-2" colSpan={4}>විස්තරය (Description)</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border p-2">0</td><td className="border p-2" colSpan={3}>Zero Normal Form</td>
                    <td className="border p-2">A</td><td className="border p-2" colSpan={3}>Atomic value attributes</td>
                </tr>
                 <tr>
                    <td className="border p-2">1</td><td className="border p-2" colSpan={3}>First Normal Form</td>
                    <td className="border p-2">B</td><td className="border p-2" colSpan={3}>Full functional dependency</td>
                </tr>
                 <tr>
                    <td className="border p-2">2</td><td className="border p-2" colSpan={3}>Second Normal Form</td>
                    <td className="border p-2">C</td><td className="border p-2" colSpan={3}>Repeating data</td>
                </tr>
                 <tr>
                    <td className="border p-2">3</td><td className="border p-2" colSpan={3}>Third Normal Form</td>
                    <td className="border p-2">D</td><td className="border p-2" colSpan={3}>Transitive dependency</td>
                </tr>
            </tbody>
        </table>
    </div>
);

export const ComputerArchitectureBlockDiagram = () => (
    <svg viewBox="0 0 400 200" className="w-full max-w-lg h-auto">
        <defs>
            <marker id="arrow-arch" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" /></marker>
        </defs>
        {/* CPU */}
        <rect x="150" y="50" width="100" height="100" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="200" y="105" textAnchor="middle" className="font-bold">CPU</text>
        <rect x="160" y="80" width="80" height="40" rx="3" className="fill-muted/50 stroke-foreground" strokeWidth="1" />
        <text x="200" y="95" textAnchor="middle" className="font-bold">A</text>

        {/* Memory */}
        <rect x="300" y="75" width="90" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="345" y="103" textAnchor="middle" className="font-semibold">Memory</text>

        {/* Display */}
        <rect x="150" y="170" width="100" height="30" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="200" y="190" textAnchor="middle" className="font-semibold">Display</text>

         {/* Keyboard */}
        <rect x="10" y="75" width="90" height="50" rx="5" className="fill-card stroke-foreground" strokeWidth="1.5" />
        <text x="55" y="103" textAnchor="middle" className="font-semibold">Keyboard</text>

        {/* Arrows */}
        <line x1="100" y1="100" x2="150" y2="100" markerEnd="url(#arrow-arch)" className="stroke-foreground"/>
        <line x1="250" y1="100" x2="300" y2="100" markerEnd="url(#arrow-arch)" className="stroke-foreground"/>
        <line x1="300" y1="110" x2="250" y2="110" markerEnd="url(#arrow-arch)" className="stroke-foreground"/>
        <line x1="200" y1="150" x2="200" y2="170" markerEnd="url(#arrow-arch)" className="stroke-foreground"/>

    </svg>
);

export const MemoryHierarchyPyramid = () => (
    <div className="my-6 p-4 flex justify-center">
        <svg viewBox="0 0 320 220" className="w-full max-w-sm h-auto">
            <polygon points="160,10 290,210 30,210" className="fill-background stroke-border" strokeWidth="1"/>
            
            <text x="160" y="45" text-anchor="middle" font-size="14" font-weight="bold" fill="hsl(var(--primary))">A</text>
            <line x1="70" y1="60" x2="250" y2="60" className="stroke-border" stroke-dasharray="2,2"/>
            
            <text x="160" y="85" text-anchor="middle" font-size="14" font-weight="bold" fill="hsl(var(--primary))">B</text>
            <line x1="55" y1="105" x2="265" y2="105" className="stroke-border" stroke-dasharray="2,2"/>
            
            <text x="160" y="130" text-anchor="middle" font-size="14" font-weight="bold" fill="hsl(var(--primary))">C</text>
            <line x1="45" y1="150" x2="275" y2="150" className="stroke-border" stroke-dasharray="2,2"/>

            <text x="160" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="hsl(var(--primary))">D</text>
            <line x1="35" y1="190" x2="285" y2="190" className="stroke-border" stroke-dasharray="2,2"/>

            <text x="160" y="205" text-anchor="middle" font-size="14" font-weight="bold" fill="hsl(var(--primary))">E</text>

            {/* Arrow for Capacity */}
            <line x1="20" y1="210" x2="20" y2="10" stroke="currentColor" marker-end="url(#arrow)"/>
            <text x="10" y="110" writing-mode="vertical-rl" text-anchor="middle" font-size="10">ධාරිතාව</text>

            {/* Arrow for Access Speed */}
            <line x1="300" y1="10" x2="300" y2="210" stroke="currentColor" marker-end="url(#arrow)"/>
            <text x="310" y="110" writing-mode="vertical-rl" text-anchor="middle" font-size="10">ප්‍රවේශ වේගය</text>
            
            <defs><marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" /></marker></defs>
        </svg>
    </div>
);

export const KMapAndCircuit2024Q9 = () => (
    <div className="flex flex-wrap justify-center gap-8 items-center">
        <svg viewBox="0 0 250 150" className="w-full max-w-xs h-auto">
            <title>Karnaugh Map</title>
            <text x="125" y="10" textAnchor="middle" className="text-sm font-bold">(a) කානෝ සිතියම</text>
            <rect x="50" y="50" width="200" height="80" className="fill-none stroke-foreground" stroke-width="1.5" />
            <line x1="50" y1="90" x2="250" y2="90" className="stroke-foreground" />
            <line x1="100" y1="50" x2="100" y2="130" className="stroke-foreground" />
            <line x1="150" y1="50" x2="150" y2="130" className="stroke-foreground" />
            <line x1="200" y1="50" x2="200" y2="130" className="stroke-foreground" />
            <text x="25" y="70" textAnchor="middle">C</text>
            <text x="25" y="110" textAnchor="middle">1</text>
            <text x="125" y="35" textAnchor="middle">AB</text>
            <text x="75" y="45" textAnchor="middle">00</text>
            <text x="125" y="45" textAnchor="middle">01</text>
            <text x="175" y="45" textAnchor="middle">11</text>
            <text x="225" y="45" textAnchor="middle">10</text>
            <text x="35" y="70" textAnchor="middle">0</text>
            <KMapCell val="0" x="75" y="70" />
            <KMapCell val="0" x="125" y="70" />
            <KMapCell val="f" x="175" y="70" />
            <KMapCell val="e" x="225" y="70" />
            <KMapCell val="1" x="75" y="110" />
            <KMapCell val="h" x="125" y="110" />
            <KMapCell val="g" x="175" y="110" />
            <KMapCell val="1" x="225" y="110" />
        </svg>
        <svg viewBox="0 0 250 150" className="w-full max-w-xs h-auto">
            <title>Logic Circuit</title>
            <text x="125" y="10" textAnchor="middle" className="text-sm font-bold">(b) තර්කන පරිපථය</text>
            <line x1="20" y1="30" x2="80" y2="30" className="stroke-foreground" /><text x="10" y="35">A</text>
            <line x1="20" y1="60" x2="80" y2="60" className="stroke-foreground" /><text x="10" y="65">B</text>
            <line x1="20" y1="90" x2="160" y2="90" className="stroke-foreground" /><text x="10" y="95">C</text>
            <path d="M 80 20 C 100 20, 100 70, 80 70 L 80 20 Z" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <line x1="110" y1="45" x2="160" y2="45" className="stroke-foreground" />
            <path d="M 80 80 C 100 80, 100 110, 80 110 L 80 80 Z" className="fill-card stroke-foreground" transform="translate(0, -30)" strokeWidth="1.5" />
            <line x1="110" y1="65" x2="160" y2="65" className="stroke-foreground" />
            <path d="M 160 40 L 160 95 C 180 95, 180 40, 160 40 Z" className="fill-card stroke-foreground" strokeWidth="1.5" />
            <line x1="190" y1="67.5" x2="220" y2="67.5" className="stroke-foreground" /><text x="225" y="72.5">Z</text>
        </svg>
    </div>
);

export const ProcessStateTransition2024Q10 = () => (
    <FlowchartRenderer mermaidCode={`
        graph TD
            New(නව) --> Ready(සූදානම්)
            Ready -- B --> Running(ධාවනය වන)
            Running -- A --> Ready
            Running -- C --> Blocked(අවහිර කළ)
            Blocked -- D --> Ready
            Running --> Terminated(අවසන්)
    `} />
);

export const FATTable2024Q12 = () => (
    <div className="overflow-x-auto">
        <table className="border-collapse border border-foreground text-center">
            <caption className="caption-bottom text-sm text-muted-foreground mt-2">ගොනු විභජන වගුව (FAT)</caption>
            <thead className="bg-muted">
                <tr><th className="p-2 border">කාණ්ඩ අංකය</th><th className="p-2 border">ඊළඟ කාණ්ඩය</th></tr>
            </thead>
            <tbody>
                <tr><td className="p-2 border">100</td><td className="p-2 border">101</td></tr>
                <tr><td className="p-2 border">101</td><td className="p-2 border">-1</td></tr>
                <tr><td className="p-2 border">102</td><td className="p-2 border"></td></tr>
                <tr><td className="p-2 border">103</td><td className="p-2 border">100</td></tr>
                <tr><td className="p-2 border">104</td><td className="p-2 border"></td></tr>
            </tbody>
        </table>
    </div>
);

export const SystemTypesMatch2024Q21 = () => (
    <div className="overflow-x-auto text-sm">
        <table className="border-collapse border border-foreground">
            <thead className="bg-muted">
                <tr><th className="border p-2" colSpan={2}>A ලැයිස්තුව</th><th className="border p-2" colSpan={2}>B ලැයිස්තුව</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border p-2">A1</td><td className="border p-2">ව්‍යවසාය සම්පත් සැලසුම් (ERP) පද්ධතිය</td>
                    <td className="border p-2">B1</td><td className="border p-2">බැංකුවක පවතින පාරිභෝගික ගිණුම් පද්ධතියක්</td>
                </tr>
                 <tr>
                    <td className="border p-2">A2</td><td className="border p-2">විශේෂඥ (expert) පද්ධතිය</td>
                    <td className="border p-2">B2</td><td className="border p-2">නිමි ඇඳුම් ව්‍යාපාරයක නිෂ්පාදනය, අලෙවිකරණය හා වෙළෙඳාම පහසු කෙරෙන පද්ධතියක්</td>
                </tr>
                 <tr>
                    <td className="border p-2">A3</td><td className="border p-2">ගනුදෙනු (transaction) සැකසුම් පද්ධතිය</td>
                    <td className="border p-2">B3</td><td className="border p-2">දැනුම් ගබඩාවක් (knowledge base) භාවිත කර ආයුර්වේද ඖෂධ නියම කෙරෙන පද්ධතියක්</td>
                </tr>
            </tbody>
        </table>
    </div>
);


const diagrams: Record<string, React.FC<any>> = {
    "computer-architecture-block": ComputerArchitectureBlockDiagram,
    "2024-p1-q5": MotherboardDiagram2024Q5,
    "2024-p1-q12": LogicGate2024Q12,
    "2024-p1-q14": KMap2024Q14,
    "2024-p1-q18": AnalogDigitalSignal2024Q18,
    "2024-p1-q29": Flowchart2024Q29,
    "2024-p1-q34": NormalizationTable2024Q34,
    "2023-p1-q28": DFD2023P1Q28,
    "2023-p1-q34": ERDiagram2023P1Q34,
    "2023-p1-q35": ERDiagram2023P1Q35,
    "2023-p2-q4a": DFD2023P2Q4,
    "2019-p1-q10": SequentialLogicCircuit2019Q10,
    "2019-p1-q11": NANDGateCircuit2019Q11,
    "2019-p1-q32": Flowchart2019Q32,
    "memory-hierarchy-pyramid": MemoryHierarchyPyramid,
    "k-map-and-circuit-2024-9": KMapAndCircuit2024Q9,
    "process-state-transition-2024-10": ProcessStateTransition2024Q10,
    "fat-table-2024-12": FATTable2024Q12,
    "system-types-match-2024-21": SystemTypesMatch2024Q21,
};

export const PastPaperDiagram = ({ id }: { id: string }) => {
    const DiagramComponent = diagrams[id];
    if (!DiagramComponent) {
        return <div className="p-4 bg-destructive/10 text-destructive-foreground border border-destructive rounded-md">Error: Diagram '{id}' not found.</div>;
    }
    return <div className="flex justify-center my-4"><DiagramComponent /></div>;
};

    

    