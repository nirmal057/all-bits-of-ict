

"use client";

import { cn } from "@/lib/utils";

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
    <svg viewBox="0 0 400 300" className="w-full max-w-md h-auto bg-muted/10 p-2 border rounded-lg">
         <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
        </defs>
        {/* Main board */}
        <rect x="10" y="10" width="380" height="280" rx="10" className="fill-background stroke-border" strokeWidth="2"/>

        {/* CPU Socket (X) */}
        <rect x="150" y="100" width="100" height="100" className="fill-muted stroke-foreground" />
        <text x="200" y="150" textAnchor="middle" className="font-bold">CPU</text>
        <line x1="130" y1="130" x2="150" y2="130" className="stroke-foreground" marker-end="url(#arrow)" />
        <text x="125" y="135" textAnchor="end" className="font-bold">X</text>

        {/* RAM Slots (Y) */}
        <rect x="270" y="80" width="20" height="140" className="fill-muted stroke-foreground" />
        <rect x="300" y="80" width="20" height="140" className="fill-muted stroke-foreground" />
        <line x1="330" y1="150" x2="320" y2="150" className="stroke-foreground" marker-end="url(#arrow)" />
        <text x="335" y="155" className="font-bold">Y</text>

        {/* PCIe Slot (Z) */}
        <rect x="100" y="240" width="200" height="20" className="fill-muted stroke-foreground" />
        <line x1="200" y1="230" x2="200" y2="240" className="stroke-foreground" marker-end="url(#arrow)" />
        <text x="200" y="225" textAnchor="middle" className="font-bold">Z</text>


        {/* Ports */}
        <g transform="translate(20, 20)">
            <rect width="60" height="100" className="fill-muted/50 stroke-border" />
            <text x="30" y="-5" textAnchor="middle" className="text-xs">I/O Ports</text>

            <rect y="10" width="15" height="15" className="fill-pink-400/50" />
            <text x="20" y="22" className="font-bold text-xs">C</text>

            <rect y="30" width="15" height="15" className="fill-blue-400/50" />
             <text x="20" y="42" className="font-bold text-xs">E</text>

            <rect y="50" width="15" height="15" className="fill-green-400/50" />
            <text x="20" y="62" className="font-bold text-xs">D</text>
        </g>
        
         {/* Storage Connector (A) */}
        <g transform="translate(30, 240)">
            <rect width="50" height="20" className="fill-muted stroke-foreground" />
            <line x1="55" y1="10" x2="50" y2="10" className="stroke-foreground" marker-end="url(#arrow)"/>
            <text x="60" y="15" className="font-bold">A</text>
        </g>
        
         {/* ROM BIOS (B) */}
        <g transform="translate(330, 30)">
            <rect width="40" height="20" className="fill-black stroke-foreground" />
             <line x1="320" y1="40" x2="330" y2="40" className="stroke-foreground" marker-end="url(#arrow)"/>
            <text x="315" y="45" textAnchor="end" className="font-bold">B</text>
        </g>
    </svg>
)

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
    <svg viewBox="0 0 250 350" className="w-full max-w-xs h-auto">
        <defs>
            <marker id="arrow-flow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
        </defs>

        <g className="text-sm text-center">
            {/* Start */}
            <ellipse cx="125" cy="20" rx="40" ry="15" className="fill-card stroke-foreground" />
            <text x="125" y="24" textAnchor="middle">Start</text>
            <line x1="125" y1="35" x2="125" y2="55" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>
            
            {/* Input */}
            <path d="M 75 55 L 175 55 L 165 85 L 65 85 Z" className="fill-card stroke-foreground"/>
            <text x="125" y="74" textAnchor="middle">Read L, K</text>
            <line x1="125" y1="85" x2="125" y2="105" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>

            {/* Initialization */}
            <rect x="75" y="105" width="100" height="30" className="fill-card stroke-foreground"/>
            <text x="125" y="124" textAnchor="middle">n ← len(L)</text>
            <line x1="125" y1="135" x2="125" y2="155" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>
            <rect x="75" y="155" width="100" height="30" className="fill-card stroke-foreground"/>
            <text x="125" y="174" textAnchor="middle">count ← 0</text>
            <line x1="125" y1="185" x2="125" y2="205" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>

            {/* Loop Condition */}
            <path d="M 125 205 L 165 225 L 125 245 L 85 225 Z" className="fill-card stroke-foreground"/>
            <text x="125" y="229" textAnchor="middle">Q</text>
            <line x1="165" y1="225" x2="200" y2="225" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>
            <text x="182" y="220" textAnchor="middle" className="text-xs">False</text>
             <line x1="125" y1="245" x2="125" y2="265" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>
             <text x="115" y="258" textAnchor="middle" className="text-xs">True</text>

            {/* Loop Body */}
            <rect x="100" y="265" width="50" height="30" className="fill-card stroke-foreground"/>
            <text x="125" y="284" textAnchor="middle">P</text>
            
            {/* Loop back */}
            <line x1="125" y1="295" x2="125" y2="305" className="stroke-foreground"/>
            <line x1="125" y1="305" x2="50" y2="305" className="stroke-foreground"/>
            <line x1="50" y1="305" x2="50" y2="225" className="stroke-foreground"/>
            <line x1="50" y1="225" x2="85" y2="225" markerEnd="url(#arrow-flow)" className="stroke-foreground"/>

            {/* Output */}
            <path d="M 200 210 L 250 210 L 240 240 L 190 240 Z" className="fill-card stroke-foreground"/>
            <text x="215" y="229" textAnchor="middle">Print count</text>
        </g>
    </svg>
)

export const Flowchart2024Q29 = () => (
    <svg viewBox="0 0 300 450" className="w-full max-w-xs h-auto">
        <defs>
            <marker id="arrow-flow-q29" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
        </defs>
        <g className="text-sm text-center">
            <ellipse cx="150" cy="30" rx="50" ry="20" className="fill-card stroke-foreground" />
            <text x="150" y="34" textAnchor="middle">ආරම්භය</text>
            <line x1="150" y1="50" x2="150" y2="70" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />
            
            <rect x="100" y="70" width="100" height="40" className="fill-card stroke-foreground" />
            <text x="150" y="95" textAnchor="middle">A</text>
            <line x1="150" y1="110" x2="150" y2="130" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />

            <path d="M 150 130 L 200 150 L 150 170 L 100 150 Z" className="fill-card stroke-foreground"/>
            <text x="150" y="154" textAnchor="middle">පරිශීලකයාට වෙන්<br/>කිරීමක් අවශ්‍ය ද?</text>
            <line x1="150" y1="170" x2="150" y2="190" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />
            <text x="160" y="185" textAnchor="start" className="text-xs">Yes</text>

            <rect x="100" y="190" width="100" height="40" className="fill-card stroke-foreground" />
            <text x="150" y="215" textAnchor="middle">B</text>
            <line x1="150" y1="230" x2="150" y2="250" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />

            <rect x="100" y="250" width="100" height="40" className="fill-card stroke-foreground" />
            <text x="150" y="275" textAnchor="middle">C</text>
            <line x1="150" y1="290" x2="150" y2="310" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />

            <path d="M 150 310 L 200 330 L 150 350 L 100 330 Z" className="fill-card stroke-foreground"/>
            <text x="150" y="334" textAnchor="middle">පරිශීලකයා<br/>සිසුවකු නොවේ ද?</text>
            <line x1="200" y1="330" x2="250" y2="330" className="stroke-foreground" />
             <text x="225" y="325" textAnchor="middle" className="text-xs">No</text>
            <line x1="150" y1="350" x2="150" y2="370" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />
            <text x="160" y="365" textAnchor="start" className="text-xs">Yes</text>

            <rect x="250" y="310" width="50" height="40" className="fill-card stroke-foreground" />
            <text x="275" y="335" textAnchor="middle">D</text>

            <rect x="100" y="370" width="100" height="40" className="fill-card stroke-foreground" />
            <text x="150" y="395" textAnchor="middle">වෙන් කිරීම තහවුරු කරන්න</text>

             <line x1="275" y1="350" x2="275" y2="390" className="stroke-foreground" />
             <line x1="275" y1="390" x2="200" y2="390" markerEnd="url(#arrow-flow-q29)" className="stroke-foreground" />
        </g>
    </svg>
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
    <svg viewBox="0 0 400 300" className="w-full max-w-lg h-auto">
         <defs>
            <marker id="arrow-state" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" /></marker>
        </defs>
        <g className="text-center" textAnchor="middle">
            <rect x="20" y="130" width="80" height="40" rx="5" className="fill-card stroke-foreground"/>
            <text x="60" y="155" className="text-sm">නව (New)</text>
            <line x1="100" y1="150" x2="140" y2="150" marker-end="url(#arrow-state)" className="stroke-foreground"/>
            <text x="120" y="145" className="text-xs">ඇතුළු කිරීම</text>

            <rect x="140" y="130" width="80" height="40" rx="5" className="fill-card stroke-foreground"/>
            <text x="180" y="155" className="text-sm">සූදානම් (Ready)</text>

            <rect x="280" y="50" width="80" height="40" rx="5" className="fill-card stroke-foreground"/>
            <text x="320" y="75" className="text-sm">ධාවනය වන (Running)</text>

            <rect x="280" y="210" width="80" height="40" rx="5" className="fill-card stroke-foreground"/>
            <text x="320" y="235" className="text-sm">අවහිර කළ (Blocked)</text>

            <rect x="420" y="50" width="80" height="40" rx="5" className="fill-card stroke-foreground"/>
            <text x="460" y="75" className="text-sm">අවසන් (Terminated)</text>

            <path d="M 220 150 L 280 80" marker-end="url(#arrow-state)" className="stroke-foreground fill-none"/>
            <text x="250" y="105" className="text-xs">B</text>

            <path d="M 280 60 L 220 130" marker-end="url(#arrow-state)" className="stroke-foreground fill-none"/>
            <text x="250" y="85" className="text-xs">A (මුදා හැරීම)</text>

            <path d="M 300 90 L 300 210" marker-end="url(#arrow-state)" className="stroke-foreground fill-none"/>
            <text x="305" y="150" className="text-xs">C</text>

             <path d="M 280 220 L 200 170" marker-end="url(#arrow-state)" className="stroke-foreground fill-none"/>
            <text x="240" y="185" className="text-xs">D</text>

            <line x1="360" y1="70" x2="420" y2="70" marker-end="url(#arrow-state)" className="stroke-foreground"/>
            <text x="390" y="65" className="text-xs">අවසන්</text>
        </g>
    </svg>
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


const diagrams: Record<string, React.FC> = {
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
    // New diagrams for 2024 paper from user prompt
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

    


    



    