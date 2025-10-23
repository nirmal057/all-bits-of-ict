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

type KMapValue = '0' | '1' | 'X';
type KMapSize = '2' | '3' | '4';
type Group = { term: string; cells: number[]; color: string };

const COLORS = [
  'bg-red-200 border-red-500',
  'bg-blue-200 border-blue-500',
  'bg-green-200 border-green-500',
  'bg-yellow-200 border-yellow-500',
  'bg-purple-200 border-purple-500',
  'bg-pink-200 border-pink-500',
  'bg-orange-200 border-orange-500',
  'bg-cyan-200 border-cyan-500',
];

// Gray code ordering for K-map
const GRAY_CODE_2 = [0, 1];
const GRAY_CODE_4 = [0, 1, 3, 2];

// Convert cell index to binary representation
const indexToBinary = (index: number, numVars: number): string => {
  return index.toString(2).padStart(numVars, '0');
};

// Get actual K-map position from binary index
const getKMapPosition = (index: number, numVars: number): { row: number; col: number } => {
  if (numVars === 2) {
    const row = Math.floor(index / 2);
    const col = index % 2;
    return { row: GRAY_CODE_2.indexOf(row), col: GRAY_CODE_2.indexOf(col) };
  } else if (numVars === 3) {
      const row = (index & 4) >> 2;
      const col = GRAY_CODE_4.indexOf(index & 3);
      return { row, col };
  } else { // 4 vars
      const row = GRAY_CODE_4.indexOf((index & 12) >> 2);
      const col = GRAY_CODE_4.indexOf(index & 3);
      return { row, col };
  }
};


// Get binary index from K-map position
const positionToIndex = (row: number, col: number, numVars: number): number => {
    if (numVars === 2) {
        const binRow = GRAY_CODE_2[row];
        const binCol = GRAY_CODE_2[col];
        return binRow * 2 + binCol;
    } else if (numVars === 3) {
        const binRow = row;
        const binCol = GRAY_CODE_4[col];
        return (binRow << 2) | binCol;
    } else { // 4 vars
        const binRow = GRAY_CODE_4[row];
        const binCol = GRAY_CODE_4[col];
        return (binRow << 2) | binCol;
    }
};

// Quine-McCluskey simplification algorithm
const solveKMap = (values: KMapValue[], numVars: number): { simplified: string; groups: Group[]; steps: string[] } => {
  const varNames = numVars === 2 ? ['A', 'B'] : numVars === 3 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
  const steps: string[] = [];
  
  // Collect minterms and don't cares
  const minterms: number[] = [];
  const dontCares: number[] = [];
  
  values.forEach((v, i) => {
    if (v === '1') minterms.push(i);
    if (v === 'X') dontCares.push(i);
  });
  
  if (minterms.length === 0) {
    return { simplified: '0', groups: [], steps: ['No minterms (1s) found. Result is 0.'] };
  }
  
  const allTerms = [...minterms, ...dontCares];
  steps.push(`Minterms: ${minterms.join(', ')}`);
  if (dontCares.length > 0) {
    steps.push(`Don't cares: ${dontCares.join(', ')}`);
  }
  
  // Find all prime implicants using grouping
  const groups: Group[] = [];
  let covered = new Set<number>();
  let colorIndex = 0;
  
  // Try to find groups of sizes: 16, 8, 4, 2, 1
  const groupSizes = [16, 8, 4, 2, 1];
  
  for (const size of groupSizes) {
    if (size > Math.pow(2, numVars)) continue;
    
    const foundGroups = findGroupsOfSize(allTerms, size, numVars, minterms);
    
    for (const group of foundGroups) {
      // Check if this group covers any uncovered minterms
      const coversNew = group.cells.some(c => minterms.includes(c) && !covered.has(c));
      if (coversNew) {
        groups.push({ ...group, color: COLORS[colorIndex % COLORS.length] });
        group.cells.forEach(c => {
          if (minterms.includes(c)) covered.add(c);
        });
        colorIndex++;
      }
    }
    
    if (covered.size === minterms.length) break;
  }
  
  steps.push(`Found ${groups.length} prime implicant group(s)`);
  
  // Build simplified expression
  if (groups.length === 0) {
    const expr = minterms.map(m => {
      const bin = indexToBinary(m, numVars);
      return bin.split('').map((bit, i) => bit === '1' ? varNames[i] : varNames[i] + "'").join('');
    }).join(' + ');
    return { simplified: expr, groups: [], steps };
  }
  
  const terms = groups.map(g => g.term).filter(t => t !== '');
  const simplified = terms.length > 0 ? terms.join(' + ') : '1';
  
  return { simplified, groups, steps };
};

// Find all valid groups of a specific size
const findGroupsOfSize = (terms: number[], size: number, numVars: number, minterms: number[]): Group[] => {
  const groups: Group[] = [];
  const checked = new Set<string>();
  
  for (const startTerm of terms) {
    const group = tryFormGroup(startTerm, size, numVars, terms);
    if (group && group.length === size) {
      const key = group.sort((a, b) => a - b).join(',');
      if (!checked.has(key)) {
        checked.add(key);
        // Only keep groups that cover at least one minterm (not just don't cares)
        if (group.some(c => minterms.includes(c))) {
          const term = getTermForGroup(group, numVars);
          groups.push({ term, cells: group, color: '' });
        }
      }
    }
  }
  
  return groups;
};

// Try to form a rectangular group starting from a cell
const tryFormGroup = (start: number, size: number, numVars: number, availableTerms: number[]): number[] | null => {
  if (size === 1) {
    return availableTerms.includes(start) ? [start] : null;
  }
  
  const totalCells = Math.pow(2, numVars);
  const rows = numVars <= 2 ? 2 : 4;
  const cols = numVars === 2 ? 2 : 4;
  
  // Try different rectangular dimensions
  const dimensions = [];
  if (size === 2) dimensions.push([1, 2], [2, 1]);
  if (size === 4) dimensions.push([2, 2], [1, 4], [4, 1]);
  if (size === 8) dimensions.push([2, 4], [4, 2]);
  if (size === 16) dimensions.push([4, 4]);
  
  for (const [h, w] of dimensions) {
    if (h > rows || w > cols) continue;
    
    const startPos = getKMapPosition(start, numVars);
    
    // Try wrapping in both dimensions
    for (let wrapRow = 0; wrapRow < 2; wrapRow++) {
      for (let wrapCol = 0; wrapCol < 2; wrapCol++) {
        const cells: number[] = [];
        let valid = true;
        
        for (let r = 0; r < h; r++) {
          for (let c = 0; c < w; c++) {
            let row = (startPos.row + r) % rows;
            let col = (startPos.col + c) % cols;
            
            if (wrapRow && startPos.row + h > rows) {
              row = (startPos.row + r) % rows;
            } else if (startPos.row + h > rows) {
              valid = false;
              break;
            }
            
            if (wrapCol && startPos.col + w > cols) {
              col = (startPos.col + c) % cols;
            } else if (startPos.col + w > cols) {
              valid = false;
              break;
            }
            
            const idx = positionToIndex(row, col, numVars);
            if (!availableTerms.includes(idx)) {
              valid = false;
              break;
            }
            cells.push(idx);
          }
          if (!valid) break;
        }
        
        if (valid && cells.length === size) {
          return cells;
        }
      }
    }
  }
  
  return null;
};

// Get simplified term for a group
const getTermForGroup = (cells: number[], numVars: number): string => {
  const varNames = numVars === 2 ? ['A', 'B'] : numVars === 3 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
  
  if (cells.length === Math.pow(2, numVars)) return '1';
  
  // Find which variables are constant
  const firstBin = indexToBinary(cells[0], numVars);
  let term = '';
  
  for (let i = 0; i < numVars; i++) {
    let constant = true;
    const firstBit = firstBin[i];
    
    for (const cell of cells) {
      const bin = indexToBinary(cell, numVars);
      if (bin[i] !== firstBit) {
        constant = false;
        break;
      }
    }
    
    if (constant) {
      term += varNames[i];
      if (firstBit === '0') term += "'";
    }
  }
  
  return term || '1';
};

export const KMapSimulator = ({ isPrintView = false, defaultVars = '3' }: { isPrintView?: boolean, defaultVars?: KMapSize }) => {
  const [numVars, setNumVars] = useState<KMapSize>(defaultVars);
  const [expression, setExpression] = useState('');
  const [map, setMap] = useState<KMapValue[]>(Array(Math.pow(2, parseInt(numVars))).fill('0'));
  const [solution, setSolution] = useState<{ simplified: string; groups: Group[]; steps: string[] } | null>(null);
  const [hoveredGroup, setHoveredGroup] = useState<number | null>(null);

  const mapSize = useMemo(() => {
    const n = parseInt(numVars);
    if (n === 2) return { rows: 2, cols: 2 };
    if (n === 3) return { rows: 2, cols: 4 };
    return { rows: 4, cols: 4 };
  }, [numVars]);

  const varNames = useMemo(() => {
    if (numVars === '2') return ['A', 'B'];
    if (numVars === '3') return ['A', 'B', 'C'];
    return ['A', 'B', 'C', 'D'];
  }, [numVars]);

  const mapVarNames = useMemo(() => {
    if (numVars === '2') return { row: ['A'], col: ['B'] };
    if (numVars === '3') return { row: ['A'], col: ['B', 'C'] };
    return { row: ['A', 'B'], col: ['C', 'D'] };
  }, [numVars]);

  useEffect(() => {
    setNumVars(defaultVars);
  }, [defaultVars]);

  useEffect(() => {
    const size = Math.pow(2, parseInt(numVars));
    setMap(Array(size).fill('0'));
    setSolution(null);
    setExpression('');
  }, [numVars]);

  const handleCellClick = (index: number) => {
    setSolution(null);
    const currentVal = map[index];
    const nextVal = currentVal === '0' ? '1' : currentVal === '1' ? 'X' : '0';
    const newMap = [...map];
    newMap[index] = nextVal;
    setMap(newMap);
  };
  
  const handleSolve = () => {
    const result = solveKMap(map, parseInt(numVars));
    setSolution(result);
  };
  
  const handleReset = () => {
    setMap(Array(Math.pow(2, parseInt(numVars))).fill('0'));
    setSolution(null);
    setExpression('');
  };
  
  const handleFillFromExpression = () => {
    const newMap: KMapValue[] = Array(Math.pow(2, parseInt(numVars))).fill('0');
    const terms = expression.split('+').map(t => t.trim());
    
    terms.forEach(term => {
      if (!term) return;
      
      const fixedVars: { [key: string]: number } = {};
      let i = 0;
      while (i < term.length) {
        const char = term[i];
        if (varNames.includes(char)) {
          if (i + 1 < term.length && term[i + 1] === "'") {
            fixedVars[char] = 0; // It's a complement, e.g., A'
            i += 2;
          } else {
            fixedVars[char] = 1; // It's a normal variable, e.g., A
            i++;
          }
        } else {
          i++;
        }
      }

      // Find all minterms that match this term
      for (let idx = 0; idx < Math.pow(2, parseInt(numVars)); idx++) {
        const binary = indexToBinary(idx, parseInt(numVars));
        let match = true;
        for (let v = 0; v < varNames.length; v++) {
          const varName = varNames[v];
          const bitValue = parseInt(binary[v]);
          if (fixedVars[varName] !== undefined && fixedVars[varName] !== bitValue) {
            match = false;
            break;
          }
        }
        if (match) {
          newMap[idx] = '1';
        }
      }
    });

    setMap(newMap);
    setSolution(null);
  };

  const getCellGroups = (index: number): Group[] => {
    if (!solution) return [];
    return solution.groups.filter(g => g.cells.includes(index));
  };

  if (isPrintView) {
    return (
      <div className="p-4 border rounded-lg bg-gray-50 not-prose">
        <h4 className="font-semibold mb-2">Karnaugh Map Simulator</h4>
        <p className="text-sm text-muted-foreground">This is an interactive K-Map tool. Please view this content in a web browser to use the simulator.</p>
      </div>
    );
  }

  const renderCell = (rowIndex: number, colIndex: number) => {
    const index = positionToIndex(rowIndex, colIndex, parseInt(numVars));
    const cellGroups = getCellGroups(index);
    const isHovered = hoveredGroup !== null && cellGroups.some((_, i) => i === hoveredGroup);
    
    return (
      <td 
        key={`${rowIndex}-${colIndex}`}
        className={cn(
          "border-2 border-foreground w-16 h-16 text-center text-2xl font-bold cursor-pointer relative transition-all",
          cellGroups.length > 0 && cellGroups[0].color,
          isHovered && "ring-4 ring-black",
          !isHovered && "hover:bg-muted/50"
        )}
        onClick={() => handleCellClick(index)}
      >
        <span className={cn(map[index] === 'X' && 'text-muted-foreground')}>{map[index]}</span>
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
                        {numVars === '2' ? i : grayLabels[i]}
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
                <h4 className="font-semibold mb-2">Prime Implicants</h4>
                <div className="space-y-2">
                  {solution.groups.map((group, i) => (
                    <div 
                      key={i}
                      className={cn(
                        "p-3 rounded-md border-2 cursor-pointer transition-all",
                        group.color,
                        hoveredGroup === i && "ring-2 ring-black scale-105"
                      )}
                      onMouseEnter={() => setHoveredGroup(i)}
                      onMouseLeave={() => setHoveredGroup(null)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold">{group.term}</span>
                        <Badge variant="secondary">{group.cells.length} cells</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Minterms: {group.cells.sort((a, b) => a - b).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {solution && solution.steps.length > 0 && (
              <Accordion type="single" collapsible>
                <AccordionItem value="steps">
                  <AccordionTrigger>Solution Steps</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm">
                      {solution.steps.map((step, i) => (
                        <p key={i} className="text-muted-foreground">• {step}</p>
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
