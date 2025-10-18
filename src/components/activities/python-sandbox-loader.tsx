
"use client"

import dynamic from 'next/dynamic';
import { Skeleton } from '../ui/skeleton';
import { Card, CardContent, CardHeader } from '../ui/card';
import { useEffect, useState } from 'react';

const PythonSandbox = dynamic(() => import('./python-sandbox').then(mod => mod.PythonSandbox), { 
    ssr: false,
    loading: () => (
        <Card className="not-prose">
            <CardHeader className="flex flex-row items-center justify-between">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-10 w-24" />
            </CardHeader>
            <CardContent>
                <Skeleton className="h-[200px] w-full" />
                 <div className="mt-4">
                    <Skeleton className="h-6 w-32 mb-2" />
                    <Skeleton className="h-[50px] w-full" />
                </div>
            </CardContent>
        </Card>
    )
});

interface PythonSandboxLoaderProps {
  initialCode: string;
  isPrintView: boolean;
}

export const PythonSandboxLoader = ({ initialCode, isPrintView }: PythonSandboxLoaderProps) => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return (
            <Card className="not-prose">
                <CardHeader className="flex flex-row items-center justify-between">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-10 w-24" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-[200px] w-full" />
                     <div className="mt-4">
                        <Skeleton className="h-6 w-32 mb-2" />
                        <Skeleton className="h-[50px] w-full" />
                    </div>
                </CardContent>
            </Card>
        );
    }
    
    return <PythonSandbox initialCode={initialCode} isPrintView={isPrintView} />;
};
