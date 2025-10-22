
import { VonNeumannArchitectureDiagram } from './von-neumann-architecture';
import { ControlFlowStructuresDiagram } from './control-flow-structures';
import { PastPaperDiagram } from './past-paper-diagrams';
import { BigDataVisualization } from './big-data-visualization';

// This is a mapping from string identifiers to React components.
// It's used in NoteView.tsx to dynamically render components
// based on <Component id="..." /> tags in the note content.

export const componentMap: Record<string, React.ComponentType<any>> = {
    'diagram-von-neumann-architecture': VonNeumannArchitectureDiagram,
    'diagram-control-flow-structures': ControlFlowStructuresDiagram,
    'diagram-big-data-visualization': BigDataVisualization,

    // This component dynamically renders diagrams based on their ID from past papers
    'diagram-past-paper': PastPaperDiagram, 
    // It seems more efficient to map past paper diagrams directly
    // This can be refactored if needed
};

// Add specific past paper diagrams to the map
const pastPaperDiagramIds = [
    "computer-architecture-block", "2024-p1-q5", "2024-p1-q12", "2024-p1-q14", 
    "2024-p1-q18", "2024-p1-q29", "2024-p1-q34",
    "2023-p1-q28", "2023-p1-q34", "2023-p1-q35", "2023-p2-q4a",
    "2019-p1-q10", "2019-p1-q11", "2019-p1-q32",
    // New diagrams from user prompt
    "memory-hierarchy-pyramid", "k-map-and-circuit-2024-9", "process-state-transition-2024-10", "fat-table-2024-12", "system-types-match-2024-21"
];

pastPaperDiagramIds.forEach(id => {
    // This is a bit of a trick. The PastPaperDiagram component itself
    // looks up the correct SVG to render based on the 'id' prop.
    // So we map each ID to the same generic component.
    componentMap[id] = (props: any) => <PastPaperDiagram id={id} {...props} />;
});

    

    

