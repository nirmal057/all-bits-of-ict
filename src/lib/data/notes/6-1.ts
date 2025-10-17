import type { Note } from "../../types";

export const note_6_1: Note = {
    id: "note-6-1",
    title: "OSI Model Explained",
    type: "html",
    content: `
      <h2>The 7 Layers of the OSI Model</h2>
      <p>The Open Systems Interconnection (OSI) model is a conceptual framework used to describe the functions of a networking system. The OSI model characterizes computing functions into a universal set of rules and requirements in order to support interoperability between different products and software. </p>
      <ol>
        <li><b>Physical Layer:</b> Responsible for the physical connection between devices.</li>
        <li><b>Data Link Layer:</b> Responsible for reliable node-to-node data transfer. For error detection, a parity bit can be added to a binary string.</li>
        <li><b>Network Layer:</b> Responsible for routing packets.</li>
        <li><b>Transport Layer:</b> Provides reliable message delivery from process to process.</li>
        <li><b>Session Layer:</b> Establishes, manages, and terminates connections between applications.</li>
        <li><b>Presentation Layer:</b> Translates data between a networking service and an application.</li>
        <li><b>Application Layer:</b> Human-computer interaction layer, where applications can access the network services.</li>
      </ol>
    `,
    tags: ["osi model", "networking", "layers"],
    diagram: "osi-model-diagram",
    relatedQuestions: ["pq-2019-p2-3b-v"],
};
