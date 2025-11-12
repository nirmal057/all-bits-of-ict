
"use client";

import React, { useState, useEffect, useReducer, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, FileText, CheckCircle, Loader, Cpu, Printer, Server, User, Tape } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ButtonGroup } from '@/components/ui/button-group';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const JOBS = [
  { id: 'job1', name: 'Calculate Payroll', type: 'CPU', duration: 2000 },
  { id: 'job2', name: 'Print Report', type: 'I/O', duration: 3000 },
  { id: 'job3', name: 'Update Database', type: 'CPU', duration: 2500 },
  { id: 'job4', name: 'Generate Invoices', type: 'I/O', duration: 3500 },
];

type Job = typeof JOBS[0];
type Stage = 'IDLE' | 'COLLECTING' | 'BATCHING' | 'LOADING' | 'PROCESSING' | 'OUTPUTTING' | 'DONE';

const STAGE_DURATIONS = {
  COLLECTING: 1000,
  BATCHING: 1500,
  LOADING: 1000,
  OUTPUTTING: 1000,
};

const StageInfo: Record<Stage, { title: string, description: string }> = {
    IDLE: { title: "Ready", description: "Press 'Start' to begin the batch processing simulation." },
    COLLECTING: { title: "Collecting Jobs", description: "The human operator collects submitted jobs (e.g., punch cards) from users." },
    BATCHING: { title: "Batching", description: "Operator groups similar jobs together to form a batch for efficient processing." },
    LOADING: { title: "Loading Batch", description: "The entire batch of jobs is loaded onto a magnetic tape to be fed into the computer." },
    PROCESSING: { title: "Processing Batch", description: "The 'Monitor' (a simple OS) executes jobs sequentially. The CPU is still idle during I/O operations." },
    OUTPUTTING: { title: "Outputting Results", description: "The results of the entire batch are written to an output tape." },
    DONE: { title: "Finished", description: "Batch processed. The operator can now collect the output tape for printing." },
}

export const BatchProcessingVisualizer = ({ isPrintView }: { isPrintView: boolean }) => {
  const [stage, setStage] = useState<Stage>('IDLE');
  const [submittedJobs, setSubmittedJobs] = useState<Job[]>([]);
  const [currentBatch, setCurrentBatch] = useState<Job[]>([]);
  const [processedJobs, setProcessedJobs] = useState<Job[]>([]);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  
  const startSimulation = () => {
    if(isRunning) return;
    setIsRunning(true);
    setStage('COLLECTING');
    setTimeout(() => {
        setSubmittedJobs(JOBS);
        setStage('BATCHING');
        setTimeout(() => {
            setCurrentBatch(JOBS);
            setSubmittedJobs([]);
            setStage('LOADING');
            setTimeout(() => {
                setStage('PROCESSING');
                setCurrentJobIndex(0);
            }, STAGE_DURATIONS.LOADING);
        }, STAGE_DURATIONS.BATCHING);
    }, STAGE_DURATIONS.COLLECTING);
  };
  
  useEffect(() => {
    if (stage === 'PROCESSING' && currentJobIndex < currentBatch.length) {
      const job = currentBatch[currentJobIndex];
      const timer = setTimeout(() => {
        setProcessedJobs(prev => [...prev, job]);
        setCurrentJobIndex(prev => prev + 1);
      }, job.duration);
      return () => clearTimeout(timer);
    }
    if (stage === 'PROCESSING' && currentJobIndex === currentBatch.length) {
      setStage('OUTPUTTING');
      setTimeout(() => {
        setStage('DONE');
        setIsRunning(false);
      }, STAGE_DURATIONS.OUTPUTTING)
    }
  }, [stage, currentJobIndex, currentBatch]);

  const resetSimulation = () => {
    setIsRunning(false);
    setStage('IDLE');
    setSubmittedJobs([]);
    setCurrentBatch([]);
    setProcessedJobs([]);
    setCurrentJobIndex(0);
  };

  if (isPrintView) {
    return (
      <div className="p-4 border rounded-lg bg-gray-50 not-prose">
        <h4 className="font-semibold mb-2">Batch Processing</h4>
        <p className="text-sm text-muted-foreground">This is an interactive simulation demonstrating early batch processing systems. Please view this content in a web browser to use the simulator.</p>
      </div>
    );
  }

  const JobCard = ({ job, isFaded }: { job: Job, isFaded?: boolean }) => (
    <motion.div layout key={job.id} initial={{opacity: 0, y: 20}} animate={{opacity: isFaded ? 0.3 : 1, y: 0}} exit={{opacity: 0, x: -20}} className="p-2 border rounded-md bg-background flex items-center gap-2 text-xs shadow-sm">
      {job.type === 'CPU' ? <Cpu className="h-4 w-4 text-blue-500" /> : <Printer className="h-4 w-4 text-orange-500" />}
      <span>{job.name}</span>
    </motion.div>
  );

  return (
    <Card className="not-prose my-6 overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">Batch Processing Visualizer</CardTitle>
        <p className="text-sm text-muted-foreground pt-2">See how early operating systems grouped jobs into batches to improve CPU efficiency over serial processing.</p>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-6">
          
          <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
            <h3 className="font-semibold text-center flex items-center justify-center gap-2"><User className="h-5 w-5"/> Operator Station</h3>
            <div className="p-2 bg-background border rounded min-h-[150px] space-y-2">
              <p className="text-xs text-muted-foreground">Submitted Jobs:</p>
              <AnimatePresence>
                {submittedJobs.map(job => <JobCard key={job.id} job={job}/>)}
              </AnimatePresence>
              {stage === 'IDLE' && <p className="text-xs text-center pt-4 text-muted-foreground">Jobs from users will appear here.</p>}
            </div>
          </div>
          
          <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
             <h3 className="font-semibold text-center flex items-center justify-center gap-2"><Server className="h-5 w-5"/> Computer System</h3>
             <div className="p-2 bg-background border rounded min-h-[150px] space-y-2">
                 <p className="text-xs text-muted-foreground flex items-center gap-1"><Tape className="h-4 w-4"/> Input Tape:</p>
                 <AnimatePresence>
                   {currentBatch.map((job, index) => <JobCard key={job.id} job={job} isFaded={index < currentJobIndex}/>)}
                 </AnimatePresence>
             </div>
          </div>

          <div className="space-y-4">
             <Card>
                <CardHeader className="p-3">
                    <CardTitle className="text-base">Current Status</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0">
                    <p className="font-semibold text-primary">{StageInfo[stage].title}</p>
                    <p className="text-xs text-muted-foreground">{StageInfo[stage].description}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="p-3 pb-1">
                    <CardTitle className="text-base">Processing Timeline</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0">
                  <div className="w-full h-10 bg-muted rounded-md flex items-center overflow-hidden">
                    {processedJobs.map((job) => (
                      <TooltipProvider key={job.id}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <motion.div 
                            initial={{width: 0, opacity: 0}}
                            animate={{width: `${(job.duration / 10000) * 100}%`, opacity: 1}}
                            transition={{duration: 0.5}}
                            className={cn("h-full flex items-center justify-center text-white text-[10px] px-1", job.type === 'CPU' ? 'bg-green-500' : 'bg-red-500')}>
                              {job.type === 'CPU' ? <Cpu size={12}/> : <Printer size={12}/>}
                          </motion.div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{job.name} ({job.type}) - {(job.duration/1000).toFixed(1)}s</p>
                          <p className="text-xs text-muted-foreground">{job.type === 'CPU' ? 'CPU Active' : 'CPU Idle (waiting for I/O)'}</p>
                        </TooltipContent>
                      </Tooltip>
                      </TooltipProvider>
                    ))}
                     <AnimatePresence>
                     {stage === 'PROCESSING' && currentJobIndex < currentBatch.length && <Loader className="h-4 w-4 text-muted-foreground animate-spin ml-2"/>}
                     </AnimatePresence>
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                      <span className="text-green-600 font-semibold flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"/>CPU Active</span>
                      <span className="text-red-600 font-semibold flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"/>CPU Idle</span>
                  </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <ButtonGroup>
          <Button onClick={startSimulation} disabled={isRunning || stage === 'DONE'}>
            <Play className="h-4 w-4 mr-2" /> Start Simulation
          </Button>
          <Button onClick={resetSimulation} variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" /> Reset
          </Button>
        </ButtonGroup>
      </CardFooter>
    </Card>
  );
};

    