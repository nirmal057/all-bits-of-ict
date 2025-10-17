import type { DataStructure } from "./types";

export const data: DataStructure = {
  topics: [
    {
      id: "topic-1",
      title: "Fundamental Concepts of ICT",
      notes: [
        {
          id: "note-1-1",
          title: "Introduction to ICT",
          type: "html",
          content: "<h2>What is ICT?</h2><p>Information and Communication Technology (ICT) refers to technologies that provide access to information through telecommunications.</p>",
          tags: ["ICT", "fundamentals"],
        },
      ],
    },
    {
      id: "topic-2",
      title: "Introduction to Computer",
      notes: [
        {
          id: "note-2-1",
          title: "History of Computers",
          type: "markdown",
          content: "### First Generation\nThe first generation of computers used vacuum tubes.",
          tags: ["history", "computers"],
        },
      ],
    },
    {
      id: "topic-3",
      title: "Data Representation",
      notes: [
        {
          id: "note-3-1",
          title: "Binary and Hexadecimal",
          type: "markdown",
          content: `
# Number Systems

Understanding different number systems is fundamental in ICT.

## Binary (Base-2)
Binary uses only two digits: 0 and 1. Each digit is called a bit.

Example: The binary number 1011 is equivalent to:
(1 * 2^3) + (0 * 2^2) + (1 * 2^1) + (1 * 2^0) = 8 + 0 + 2 + 1 = 11 in decimal.

## Hexadecimal (Base-16)
Hexadecimal uses 16 symbols: 0-9 and A-F.
- A = 10
- B = 11
- C = 12
- D = 13
- E = 14
- F = 15

It's often used as a more human-friendly representation of binary-coded values. One hexadecimal digit can represent a four-digit binary number (a nibble).

Example: The hexadecimal number 2B is equivalent to:
(2 * 16^1) + (11 * 16^0) = 32 + 11 = 43 in decimal.
          `,
          tags: ["number systems", "binary", "hexadecimal"],
        },
      ],
    },
    {
      id: "topic-4",
      title: "Fundamentals of Digital Circuits",
      notes: [
         {
          id: "note-4-1",
          title: "Logic Gates",
          type: "html",
          content: "<h2>Basic Logic Gates</h2><ul><li>AND</li><li>OR</li><li>NOT</li></ul>",
          tags: ["digital circuits", "logic gates"],
        },
      ]
    },
    {
      id: "topic-5",
      title: "Computer Operating Systems",
      notes: [
        {
          id: "note-5-1",
          title: "What is an OS?",
          type: "markdown",
          content: "An operating system (OS) is system software that manages computer hardware and software resources and provides common services for computer programs.",
          tags: ["os", "basics"],
        },
      ]
    },
    {
      id: "topic-6",
      title: "Data Communication and Networking",
       notes: [
        {
          id: "note-6-1",
          title: "OSI Model Explained",
          type: "html",
          content: `
            <h2>The 7 Layers of the OSI Model</h2>
            <p>The Open Systems Interconnection (OSI) model is a conceptual framework used to describe the functions of a networking system. The OSI model characterizes computing functions into a universal set of rules and requirements in order to support interoperability between different products and software. </p>
            <ol>
              <li><b>Physical Layer:</b> Responsible for the physical connection between devices.</li>
              <li><b>Data Link Layer:</b> Responsible for reliable node-to-node data transfer.</li>
              <li><b>Network Layer:</b> Responsible for routing packets.</li>
              <li><b>Transport Layer:</b> Provides reliable message delivery from process to process.</li>
              <li><b>Session Layer:</b> Establishes, manages, and terminates connections between applications.</li>
              <li><b>Presentation Layer:</b> Translates data between a networking service and an application.</li>
              <li><b>Application Layer:</b> Human-computer interaction layer, where applications can access the network services.</li>
            </ol>
          `,
          tags: ["osi model", "networking", "layers"],
          diagram: "osi-model-diagram"
        },
      ]
    },
    { id: "topic-7", title: "Systems Analysis and Design", notes: [] },
    { id: "topic-8", title: "Database Management", notes: [] },
    { id: "topic-9", title: "Programming", notes: [] },
    { id: "topic-10", title: "Web Development", notes: [] },
    { id: "topic-11", title: "Internet of Things (IOT)", notes: [] },
    { id: "topic-12", title: "ICT in Business", notes: [] },
    { id: "topic-13", title: "New Trends and Future Directions of ICT", notes: [] },
  ],
  pastPapers: [
    {
      id: "past-paper-1",
      title: "2023 A/L ICT Past Paper",
      type: "markdown",
      content: "# 2023 A/L ICT Paper\n\nContent for the 2023 past paper will be available here.",
      tags: ["past paper", "2023"],
    },
  ],
  modelPapers: [
    {
      id: "model-paper-1",
      title: "2024 Model Paper 1",
      type: "markdown",
      content: "# 2024 Model Paper 1\n\nContent for the 2024 model paper will be available here.",
      tags: ["model paper", "2024"],
    },
  ],
  tools: [
     {
      id: "tool-1",
      title: "Binary to Decimal Converter",
      type: "markdown",
      content: "# Binary to Decimal Converter\n\nTool to convert binary numbers to decimal will be available here.",
      tags: ["tool", "converter"],
    },
  ],
};

export const allNotes = [
  ...data.topics.flatMap(topic => topic.notes || []),
  ...data.pastPapers,
  ...data.modelPapers,
  ...data.tools,
];
