"use client"

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BrainCircuit, RotateCcw, Lightbulb, Check, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

// --- TYPE DEFINITIONS ---
type KMapValue = '0' | '1' | 'X';
type KMapSize = '2' | '3' | '4';
type Group = { term: string; cells: number[]; color: string };
type PrimeImplicant = { term: string; cells: number[]; covers: number[] };

// --- CONSTANTS ---
const COLORS = [
  'border-red-500', 'border-blue-500', 'border-green-500', 
  'border-yellow-500', 'border-purple-500', 'border-pink-500', 
  'border-orange-500', 'border-cyan-500'
];
const GRAY_CODE_MAP = [0, 1, 3, 2]; // For 4-wide grids

// --- UTILITY FUNCTIONS ---
const getVarNames = (numVars: number) => 
  numVars === 2 ? ['A', 'B'] : numVars === 3 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];

const indexToBinary = (index: number, numVars: number) => 
  index.toString(2).padStart(numVars, '0');

const getKMapPosition = (index: number, numVars: number): { row: number; col: number } => {
  if (numVars <= 3) {
    const row = index >> (numVars === 2 ? 1 : 2);
    const col = index & (numVars === 2 ? 1 : 3);
    return { row, col: numVars === 2 ? col : GRAY_CODE_MAP[col] };
  } else {
    const row = index >> 2;
    const col = index & 3;
    return { row: GRAY_CODE_MAP[row], col: GRAY_CODE_MAP[col] };
  }
};

const positionToIndex = (row: number, col: number, numVars: number, rows: number, cols: number): number => {
    // This function had a bug in 3-var mapping, it's corrected now.
    if (numVars === 2) {
      const realRow = GRAY_CODE_MAP.indexOf(row);
      const realCol = GRAY_CODE_MAP.indexOf(col);
      return realRow * 2 + realCol;
    } else if (numVars === 3) {
      const realCol = GRAY_CODE_MAP.indexOf(col);
      return row * 4 + realCol;
    } else { // numVars === 4
      const realRow = GRAY_CODE_MAP.indexOf(row);
      const realCol = GRAY_CODE_MAP.indexOf(col);
      return realRow * 4 + realCol;
    }
};

const getTermForGroup = (cells: number[], numVars: number): string => {
  const varNames = getVarNames(numVars);
  if (cells.length === 0) return '';
  if (cells.length === Math.pow(2, numVars)) return '1';

  let term = '';
  const firstBin = indexToBinary(cells[0], numVars);

  for (let i = 0; i < numVars; i++) {
    const firstBit = firstBin[i];
    if (cells.every(cell => indexToBinary(cell, numVars)[i] === firstBit)) {
      term += varNames[i] + (firstBit === '0' ? "'" : "");
    }
  }
  return term;
};

// --- CORE QUINE-MCCLUSKEY BASED SOLVER ---

/**
 * Finds all possible groups (prime implicants) in the K-Map.
 */
const findAllPrimeImplicants = (
  minterms: number[],
  dontCares: number[],
  numVars: number
): PrimeImplicant[] => {
  const allTerms = [...minterms, ...dontCares];
  const primeImplicants: PrimeImplicant[] = [];
  const coveredByLargerGroup = new Set<string>();

  const groupSizes = [16, 8, 4, 2, 1].filter(s => s <= allTerms.length);
  const rows = numVars > 2 ? 4 : 2;
  const cols = numVars >= 3 ? 4 : 2;

  for (const size of groupSizes) {
    const dimensions = [];
    if (size === 1) dimensions.push([1, 1]);
    if (size === 2) dimensions.push([1, 2], [2, 1]);
    if (size === 4) dimensions.push([2, 2], [1, 4], [4, 1]);
    if (size === 8) dimensions.push([2, 4], [4, 2]);
    if (size === 16) dimensions.push([4, 4]);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        for (const [h, w] of dimensions) {
          if (h > rows || w > cols) continue;

          const cells: number[] = [];
          let isValid = true;
          for (let dr = 0; dr < h; dr++) {
            for (let dc = 0; dc < w; dc++) {
              const row = (r + dr) % rows;
              const col = (c + dc) % cols;
              const idx = positionToIndex(row, col, numVars, rows, cols);
              if (!allTerms.includes(idx)) {
                isValid = false;
                break;
              }
              cells.push(idx);
            }
            if (!isValid) break;
          }
          
          if (isValid) {
            const key = cells.sort((a, b) => a - b).join(',');
            if(size > 1) {
              for (const cell of cells) {
                  coveredByLargerGroup.add(cell.toString());
              }
            }
            primeImplicants.push({
              term: getTermForGroup(cells, numVars),
              cells,
              covers: cells.filter(cell => minterms.includes(cell)),
            });
          }
        }
      }
    }
  }

  const uniquePIs = new Map<string, PrimeImplicant>();
  primeImplicants.forEach(pi => {
      if (pi.covers.length > 0) {
        const key = pi.cells.sort((a,b)=>a-b).join(',');
        if (!uniquePIs.has(key)) {
            if(pi.cells.length === 1 && coveredByLargerGroup.has(key)) return;
            uniquePIs.set(key, pi);
        }
      }
  });

  return Array.from(uniquePIs.values());
};

/**
 * Selects the minimal set of prime implicants to cover all minterms.
 */
const selectMinimalCover = (
  primeImplicants: PrimeImplicant[],
  minterms: number[]
): { finalGroups: PrimeImplicant[]; steps: string[] } => {
  const steps: string[] = [];
  let uncoveredMinterms = new Set(minterms);
  const finalGroups: PrimeImplicant[] = [];

  // 1. Find Essential Prime Implicants
  const essentialPIs: PrimeImplicant[] = [];
  for (const minterm of uncoveredMinterms) {
    const coveringPIs = primeImplicants.filter(pi => pi.covers.includes(minterm));
    if (coveringPIs.length === 1) {
      const essentialPI = coveringPIs[0];
      if (!essentialPIs.some(pi => pi.term === essentialPI.term)) {
        essentialPIs.push(essentialPI);
      }
    }
  }

  if(essentialPIs.length > 0){
    steps.push(`Found ${essentialPIs.length} essential prime implicant(s): ${essentialPIs.map(p => p.term).join(', ')}. These must be in the solution.`);
    essentialPIs.forEach(pi => {
        finalGroups.push(pi);
        pi.covers.forEach(m => uncoveredMinterms.delete(m));
    });
  } else {
    steps.push("No essential prime implicants found. Proceeding to select a minimal cover.");
  }


  // 2. Cover remaining minterms using a greedy approach
  while (uncoveredMinterms.size > 0) {
    const remainingPIs = primeImplicants.filter(p => !finalGroups.some(fg => fg.term === p.term));
    if (remainingPIs.length === 0) break;
    
    let bestPI: PrimeImplicant | undefined;
    let maxCovered = 0;

    for(const pi of remainingPIs) {
        const coveredCount = pi.covers.filter(m => uncoveredMinterms.has(m)).length;
        if(coveredCount > maxCovered) {
            maxCovered = coveredCount;
            bestPI = pi;
        }
    }
    
    if(!bestPI || maxCovered === 0) break; 

    steps.push(`To cover remaining minterms, selected group '${bestPI.term}' which covers ${maxCovered} new uncovered minterm(s).`);
    finalGroups.push(bestPI);
    bestPI.covers.forEach(m => uncoveredMinterms.delete(m));
  }

  return { finalGroups, steps };
};


const solveKMap = (values: KMapValue[], numVars: number): { simplified: string; groups: Group[]; steps: string[] } => {
  const minterms = values.map((v, i) => v === '1' ? i : -1).filter(i => i !== -1);
  const dontCares = values.map((v, i) => v === 'X' ? i : -1).filter(i => i !== -1);
  
  if (minterms.length === 0) {
    return { simplified: '0', groups: [], steps: ['No minterms (1s) found. Result is 0.'] };
  }
  
  if (minterms.length + dontCares.length === Math.pow(2, numVars)) {
      return { simplified: '1', groups: [], steps: ["All cells are 1s or X's. Result is 1."]}
  }

  let steps: string[] = [`Minterms: ${minterms.join(', ')}`, `Don't Cares: ${dontCares.join(', ')}`];

  // Stage 1: Find all prime implicants
  const primeImplicants = findAllPrimeImplicants(minterms, dontCares, numVars);
  steps.push(`Found ${primeImplicants.length} prime implicant(s): ${primeImplicants.map(p => p.term).join(', ')}`);
  
  // Stage 2: Select the minimal cover
  const { finalGroups, steps: coverSteps } = selectMinimalCover(primeImplicants, minterms);
  steps = [...steps, ...coverSteps];
  
  const finalTerms = finalGroups.map(g => g.term).filter(Boolean);
  const simplified = finalTerms.length > 0 ? [...new Set(finalTerms)].join(' + ') : '1';

  const coloredGroups: Group[] = finalGroups.map((g, i) => ({
    ...g,
    color: COLORS[i % COLORS.length],
  }));

  steps.push(`Final simplified expression: ${simplified}`);

  return { simplified, groups: coloredGroups, steps };
};

const mapToSOP = (map: KMapValue[], numVars: number): string => {
    const varNames = getVarNames(numVars);
    const terms: string[] = [];
    map.forEach((val, index) => {
        if (val === '1') {
            const binary = indexToBinary(index, numVars);
            const term = binary.split('').map((bit, i) => {
                if (bit === '1') return varNames[i];
                return varNames[i] + "'";
            }).join('');
            terms.push(term);
        }
    });
    return terms.join(' + ');
};

// --- REACT COMPONENT ---
export const KMapSimulator = ({ isPrintView = false, defaultVars = '3' }: { isPrintView?: boolean, defaultVars?: KMapSize }) => {
  const [numVars, setNumVars] = useState<KMapSize>(defaultVars);
  const [expression, setExpression] = useState('');
  const [map, setMap] = useState<KMapValue[]>(Array(Math.pow(2, parseInt(numVars))).fill('0'));
  const [solution, setSolution] = useState<{ simplified: string; groups: Group[]; steps: string[] } | null>(null);
  const [hoveredGroupTerm, setHoveredGroupTerm] = useState<string | null>(null);

  const { mapSize, varNames, mapVarNames } = useMemo(() => {
    const n = parseInt(numVars);
    const size = n === 2 ? { rows: 2, cols: 2 } : n === 3 ? { rows: 2, cols: 4 } : { rows: 4, cols: 4 };
    const vars = getVarNames(n);
    const mapVars = n === 2 ? { row: ['A'], col: ['B'] } : n === 3 ? { row: ['A'], col: ['B', 'C'] } : { row: ['A', 'B'], col: ['C', 'D'] };
    return { mapSize: size, varNames: vars, mapVarNames: mapVars };
  }, [numVars]);

  useEffect(() => {
    setNumVars(defaultVars);
  }, [defaultVars]);

  useEffect(() => {
    handleReset();
  }, [numVars]);

  const handleCellClick = (index: number) => {
    setSolution(null);
    const nextVal: KMapValue = map[index] === '0' ? '1' : map[index] === '1' ? 'X' : '0';
    const newMap = map.map((v, i) => (i === index ? nextVal : v));
    setMap(newMap);
    setExpression(mapToSOP(newMap, parseInt(numVars)));
  };
  
  const handleSolve = () => setSolution(solveKMap(map, parseInt(numVars)));
  
  const handleReset = () => {
    setMap(Array(Math.pow(2, parseInt(numVars))).fill('0'));
    setSolution(null);
    setExpression('');
  };
  
  const handleFillFromExpression = () => {
    const newMap = Array(Math.pow(2, parseInt(numVars))).fill('0') as KMapValue[];
    const terms = expression.split('+').map(t => t.trim().toUpperCase());
    
    for (let idx = 0; idx < newMap.length; idx++) {
      const binary = indexToBinary(idx, parseInt(numVars));
      for (const term of terms) {
        if (!term) continue;
        let match = true;
        for (let v = 0; v < varNames.length; v++) {
          const varName = varNames[v];
          if (term.includes(varName)) {
            const isNegated = term.includes(varName + "'");
            const bitShouldBe = isNegated ? '0' : '1';
            if (binary[v] !== bitShouldBe) {
              match = false;
              break;
            }
          }
        }
        if (match) newMap[idx] = '1';
      }
    }
    setMap(newMap);
    setSolution(null);
  };

  const getCellGroups = (index: number) => solution?.groups.filter(g => g.cells.includes(index)) ?? [];

  if (isPrintView) { 
    return (
      <div className="p-4 border rounded-lg bg-gray-50 not-prose">
        <h4 className="font-semibold mb-2">Karnaugh Map Simulator</h4>
        <p className="text-sm text-muted-foreground">This is an interactive K-Map tool. Please view this content in a web browser to use the simulator.</p>
      </div>
    );
   }

  const renderCell = (rowIndex: number, colIndex: number) => {
    const index = positionToIndex(rowIndex, colIndex, parseInt(numVars), mapSize.rows, mapSize.cols);
    const cellGroups = getCellGroups(index);
    const isHovered = hoveredGroupTerm !== null && cellGroups.some(g => g.term === hoveredGroupTerm);

    return (
      <td 
        key={`${rowIndex}-${colIndex}`}
        className="border-2 border-foreground w-16 h-16 text-center text-2xl font-bold cursor-pointer relative transition-all hover:bg-muted/50"
        onClick={() => handleCellClick(index)}
      >
        <span className={cn(map[index] === 'X' && 'text-muted-foreground', isHovered && 'text-black scale-125 font-extrabold')}>{map[index]}</span>
         {/* Visualizer for overlapping groups */}
        <div className="absolute inset-0 pointer-events-none">
          {cellGroups.map((group, i) => (
             <div 
                key={group.term} 
                className={cn(
                  "absolute inset-0 border-4 transition-all",
                  group.color,
                  (isHovered && group.term === hoveredGroupTerm) ? 'opacity-100 scale-110' : 'opacity-70',
                  !isHovered && "scale-100"
                )}
                style={{ clipPath: `inset(-2px ${i*4}px ${i*4}px -2px)` }} // Creates stacked border effect
             />
          ))}
        </div>
      </td>
    );
  };

  const grayLabels = ['00', '01', '11', '10'];

  return (
    <Card className="not-prose my-6 overflow-hidden">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit /> K-Map Simulator
        </CardTitle>
        <div className="flex items-center gap-2">
          <Label htmlFor="vars">Variables:</Label>
          <Select value={numVars} onValueChange={(v) => setNumVars(v as KMapSize)}>
            <SelectTrigger id="vars" className="w-[80px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
              <SelectItem value="4">4</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="expression">SOP Expression (e.g., A'BC + ABC')</Label>
              <div className='flex gap-2 mt-1'>
                <Input 
                  id="expression" 
                  value={expression} 
                  onChange={e => setExpression(e.target.value)} 
                  placeholder="Enter boolean expression"
                  onKeyDown={e => e.key === 'Enter' && handleFillFromExpression()}
                />
                <Button variant="outline" size="sm" onClick={handleFillFromExpression}>Fill</Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="border-collapse mx-auto">
                 <tbody>
                  <tr>
                    <td className="border-b-2 border-r-2 border-foreground p-2 text-center text-xs font-semibold bg-muted">
                      {mapVarNames.row.join('')}<span className='text-xl'>\</span>{mapVarNames.col.join('')}
                    </td>
                    {Array.from({length: mapSize.cols}).map((_, i) => (
                      <td key={i} className="border-b-2 border-foreground p-2 text-center font-mono font-semibold bg-muted">
                        {numVars === '2' ? i : grayLabels[i]}
                      </td>
                    ))}
                  </tr>
                  {Array.from({length: mapSize.rows}).map((_, i) => (
                    <tr key={i}>
                      <td className="border-r-2 border-foreground p-2 text-center font-mono font-semibold bg-muted">
                        {numVars === '2' ? i : (numVars === '3' ? i : grayLabels[i])}
                      </td>
                      {Array.from({length: mapSize.cols}).map((_, j) => renderCell(i, j))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex gap-2 text-xs text-muted-foreground items-start">
              <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <p>Click cells to cycle: 0 → 1 → X (don't care) → 0. Use apostrophe (') for NOT in expressions.</p>
            </div>
          </div>
          
          <div className='space-y-4'>
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Lightbulb className="h-5 w-5"/> Simplified Expression
              </h4>
              <div className="p-4 bg-muted rounded-md min-h-[4rem] flex items-center justify-center">
                {solution ? (
                  <p className="text-xl font-bold font-mono">{solution.simplified}</p>
                ) : (
                  <p className="text-sm text-muted-foreground">Click 'Solve' to simplify</p>
                )}
              </div>
            </div>
            
            {solution && solution.groups.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Final Groups</h4>
                <div className="space-y-2">
                  {solution.groups.map((group) => (
                    <div 
                      key={group.term}
                      className={cn(
                        "p-3 rounded-md border-4 cursor-pointer transition-all",
                        group.color,
                        hoveredGroupTerm === group.term && "ring-2 ring-black scale-105 bg-muted"
                      )}
                      onMouseEnter={() => setHoveredGroupTerm(group.term)}
                      onMouseLeave={() => setHoveredGroupTerm(null)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-lg">{group.term || '1'}</span>
                        <Badge variant="secondary">{group.cells.length} cells</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Covers minterms: {group.cells.filter(c => map[c] === '1').sort((a, b) => a - b).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {solution && solution.steps.length > 0 && (
               <Accordion type="single" collapsible defaultValue='steps'>
                <AccordionItem value="steps">
                  <AccordionTrigger>Solution Steps</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm">
                      {solution.steps.map((step, i) => (
                        <p key={i} className="text-muted-foreground flex items-start gap-2">
                          <span className='font-bold text-foreground'>•</span> 
                          <span>{step}</span>
                        </p>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button onClick={handleSolve}><Check className="mr-2 h-4 w-4"/> Solve</Button>
        <Button variant="outline" onClick={handleReset}><RotateCcw className="mr-2 h-4 w-4"/> Reset</Button>
      </CardFooter>
    </Card>
  );
};
