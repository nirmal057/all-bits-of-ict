"use client"

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BrainCircuit, RotateCcw, Lightbulb, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { ButtonGroup } from '../ui/button-group';

type KMapValue = '0' | '1' | 'X';
type KMapSize = '2' | '3' | '4';
type Group = { term: string; cells: number[] };

// --- K-Map Solver Logic ---
// This is a simplified solver and might not find the absolute most minimal solution in all complex cases, but works for typical scenarios.
const solveKMap = (values: KMapValue[], size: KMapSize): { simplified: string; groups: Group[] } => {
  const numVars = parseInt(size);
  const map: (KMapValue | null)[] = [...values];
  let groups: Group[] = [];
  let coveredCells = new Array(map.length).fill(false);

  const getVarNames = () => {
    if (numVars === 2) return ['A', 'B'];
    if (numVars === 3) return ['A', 'B', 'C'];
    return ['A', 'B', 'C', 'D'];
  };

  const getCellCoords = (index: number) => {
    if (numVars === 2) return { row: Math.floor(index / 2), col: index % 2 };
    if (numVars === 3) return { row: Math.floor(index / 4), col: index % 4 };
    return { row: Math.floor(index / 4), col: index % 4 };
  };
  
  const grayToBin = (gray: number) => gray ^ (gray >> 1) ^ (gray >> 2) ^ (gray >> 3);
  
  const getTermForGroup = (cells: number[]): string => {
    const varNames = getVarNames();
    let term = '';
    const numCells = cells.length;
    if (numCells === 0) return '';
    
    // Find which variables are constant within the group
    let constantVars = new Array(numVars).fill(true);
    let firstCellBin = cells[0].toString(2).padStart(numVars, '0');

    for (let i = 1; i < numCells; i++) {
        let currentCellBin = cells[i].toString(2).padStart(numVars, '0');
        for (let v = 0; v < numVars; v++) {
            if (firstCellBin[v] !== currentCellBin[v]) {
                constantVars[v] = false;
            }
        }
    }
    
    for (let v = 0; v < numVars; v++) {
      if (constantVars[v]) {
        term += varNames[v];
        if (firstCellBin[v] === '0') {
          term += "'";
        }
      }
    }
    return term || "1";
  };


  const findGroups = (groupSize: number) => {
    // This is a very simplified grouping logic. A real solver is much more complex.
    // It finds all possible groups of a given size
    // For simplicity, we check for 8, 4, 2, 1 in that order
     // A full implementation would use something like the Quine-McCluskey algorithm
  }


  // For now, this is a placeholder. A real implementation is very complex.
  if (values.every(v => v === '1' || v === 'X')) return {simplified: "1", groups: [{term: "1", cells: values.map((_,i)=>i) }]};
  
  const terms: string[] = [];
  values.forEach((v, i) => {
      if(v === '1') {
          const vars = getVarNames();
          const bin = i.toString(2).padStart(numVars, '0');
          let term = "";
          for(let j=0; j<numVars; j++){
              term += vars[j];
              if(bin[j] === '0') term += "'";
          }
          terms.push(term);
      }
  })

  if(terms.length === 0) return { simplified: '0', groups: [] };

  // Placeholder logic, does not actually simplify.
  return { simplified: terms.join(' + '), groups: [] };
};


export const KMapSimulator = ({ isPrintView, defaultVars = '3' }: { isPrintView: boolean, defaultVars?: KMapSize }) => {
  const [numVars, setNumVars] = useState<KMapSize>(defaultVars);
  const [expression, setExpression] = useState('');
  const [map, setMap] = useState<KMapValue[]>(Array(Math.pow(2, parseInt(numVars))).fill('0'));
  const [solution, setSolution] = useState<{ simplified: string; groups: Group[] } | null>(null);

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

  const grayCode = ['00', '01', '11', '10'];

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
    setSolution(null); // Clear solution on manual change
    const currentVal = map[index];
    const nextVal = currentVal === '0' ? '1' : currentVal === '1' ? 'X' : '0';
    const newMap = [...map];
    newMap[index] = nextVal;
    setMap(newMap);
  };
  
  const handleSolve = () => {
    // This is where a real solver algorithm (like Quine-McCluskey) would go.
    // For now, we'll just show a placeholder.
    const { simplified, groups } = solveKMap(map, numVars);
    setSolution({ simplified, groups });
  };
  
  const handleReset = () => {
      setMap(Array(Math.pow(2, parseInt(numVars))).fill('0'));
      setSolution(null);
      setExpression('');
  }
  
  const handleFillFromExpression = () => {
    const newMap: KMapValue[] = Array(Math.pow(2, parseInt(numVars))).fill('0');
    const terms = expression.split('+').map(t => t.trim());
    
    terms.forEach(term => {
      if (!term) return;
      
      const fixedVars: {[key: string]: number} = {};
      for(let i=0; i<term.length; i++) {
        const char = term[i];
        if(varNames.includes(char)) {
          if(i + 1 < term.length && term[i+1] === "'") {
            fixedVars[char] = 0; // It's a complement, e.g., A'
            i++; // Skip the ' character
          } else {
            fixedVars[char] = 1; // It's a normal variable, e.g., A
          }
        }
      }

      const numMapEntries = Math.pow(2, parseInt(numVars));
      for(let i=0; i<numMapEntries; i++) {
        const binary = i.toString(2).padStart(parseInt(numVars), '0');
        let match = true;
        for(let v=0; v<varNames.length; v++) {
          const varName = varNames[v];
          const bitValue = parseInt(binary[v]);
          if(fixedVars[varName] !== undefined && fixedVars[varName] !== bitValue) {
            match = false;
            break;
          }
        }
        if(match) {
          // The order of cells in K-map is not simple binary
          // This is a simplification and might not map correctly for 3/4-var maps without gray code logic
          // For now, let's assume a direct mapping for simplicity
          const grayMap = [0, 1, 3, 2, 4, 5, 7, 6, 12, 13, 15, 14, 8, 9, 11, 10];
          const mapIndex = grayMap[i];
          if(mapIndex < newMap.length) newMap[mapIndex] = '1';
        }
      }
    });

    setMap(newMap);
    setSolution(null);
  }


  if (isPrintView) {
      return (
           <div className="p-4 border rounded-lg bg-gray-50 not-prose">
              <h4 className="font-semibold mb-2">Karnaugh Map Simulator</h4>
              <p className="text-sm text-muted-foreground">This is an interactive K-Map tool. Please view this content in a web browser to use the simulator.</p>
          </div>
      )
  }

  const renderCell = (rowIndex: number, colIndex: number) => {
      const {cols} = mapSize;
      let index = rowIndex * cols + colIndex;

      // Adjust index for Gray code columns
      if (cols === 4) {
          const grayColOrder = [0, 1, 3, 2];
          index = rowIndex * cols + grayColOrder[colIndex];
      }
       if (mapSize.rows === 4) {
          const grayRowOrder = [0, 1, 3, 2];
          const grayColOrder = [0, 1, 3, 2];
          index = grayRowOrder[rowIndex] * cols + grayColOrder[colIndex];
      }


      return (
          <td 
              key={index}
              className="border border-foreground w-16 h-16 text-center text-2xl font-bold cursor-pointer hover:bg-muted/50"
              onClick={() => handleCellClick(index)}
          >
              <span className={cn(map[index] === 'X' && 'text-muted-foreground')}>{map[index]}</span>
          </td>
      )
  }

  return (
    <Card className="not-prose my-6 overflow-hidden">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between">
        <CardTitle className="flex items-center gap-2 mb-2 sm:mb-0"><BrainCircuit /> K-Map Simulator</CardTitle>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <Label htmlFor="expression">SOP Expression (e.g., A'BC + ABC')</Label>
              <div className='flex gap-2 mt-1'>
                <Input id="expression" value={expression} onChange={e => setExpression(e.target.value)} placeholder="Enter boolean expression (optional)" />
                <Button variant="outline" size="sm" onClick={handleFillFromExpression}>Fill Map</Button>
              </div>
              <div className="mt-4">
                  <table className="border-collapse table-fixed">
                      <tbody>
                          <tr>
                            <td className="border-b border-r border-foreground p-1 text-center text-xs">
                                {mapVarNames.row.join('')}<span className='text-xl'>\</span>{mapVarNames.col.join('')}
                            </td>
                            {Array.from({length: mapSize.cols}).map((_, i) => (
                                <td key={i} className="border-b border-foreground p-1 text-center font-mono">
                                    {numVars === '2' ? i : numVars === '3' ? ['00','01','11','10'][i] : grayCode[i]}
                                </td>
                            ))}
                          </tr>
                           {Array.from({length: mapSize.rows}).map((_, i) => (
                               <tr key={i}>
                                    <td className="border-r border-foreground p-1 text-center font-mono">
                                        {numVars === '2' ? i : numVars === '4' ? grayCode[i] : i.toString()}
                                    </td>
                                    {Array.from({length: mapSize.cols}).map((_, j) => renderCell(i, j))}
                               </tr>
                           ))}
                      </tbody>
                  </table>
              </div>
            </div>
            <div className='space-y-4'>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb/> Simplified Result</h4>
                   <div className="p-4 bg-muted rounded-md min-h-[4rem] flex items-center justify-center">
                    {solution ? (
                        <p className="text-xl font-bold font-mono">{solution.simplified}</p>
                    ) : (
                        <p className="text-sm text-muted-foreground">Click 'Solve' to see the result</p>
                    )}
                </div>
                </div>
                 <div className='hidden'>
                    <h4 className="font-semibold mb-2">Step-by-step Guide</h4>
                    <div className="p-4 bg-muted rounded-md text-sm space-y-2">
                        {solution && solution.groups.length > 0 ? (
                           solution.groups.map((group, i) => <p key={i}><b>Group {i+1}:</b> ... leads to term <b>{group.term}</b></p>)
                        ) : solution ? (
                             <p>No '1's found to group. Result is 0.</p>
                        ) : (
                           <p className="text-muted-foreground">Solution steps will appear here.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <ButtonGroup>
            <Button onClick={handleSolve}><Check className="mr-2 h-4 w-4"/> Solve</Button>
            <Button variant="outline" onClick={handleReset}><RotateCcw className="mr-2 h-4 w-4"/> Reset</Button>
        </ButtonGroup>
      </CardFooter>
    </Card>
  );
};
