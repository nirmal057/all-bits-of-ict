import type { DataStructure } from "./types";

export const data: DataStructure = {
  topics: [
    {
      id: "topic-1",
      title: "Fundamental Concepts of ICT",
      notes: [],
      subTopics: [
        {
          id: "sub-topic-1-1",
          title: "Data and Information",
          notes: [
            {
              id: "note-1-1-1",
              title: "Life Cycle of Data",
              type: "html",
              content: "<h2>Life Cycle of Data</h2><p>This includes data creation, management, and the removal of obsolete data.</p>",
              tags: ["data", "lifecycle"],
            },
            {
              id: "note-1-1-2",
              title: "Data vs. Information",
              type: "html",
              content: "<h2>Data vs. Information</h2><p>Defining data and the interpretation of data as information.</p>",
              tags: ["data", "information"],
            },
            {
              id: "note-1-1-3",
              title: "Characteristics of Valuable Information",
              type: "html",
              content: "<h2>Characteristics of Valuable Information</h2><p>Covers timeliness, accuracy, presentation, enhanced understanding, and reduced uncertainty.</p>",
              tags: ["information", "value"],
            },
            {
              id: "note-1-1-4",
              title: "Big Data",
              type: "html",
              content: "<h2>Big Data</h2><p>Handling data with large volumes and complexity.</p>",
              tags: ["data", "big data"],
            },
          ],
        },
        {
          id: "sub-topic-1-2",
          title: "Data Processing",
          notes: [
            {
              id: "note-1-2-1",
              title: "Data Processing Steps",
              type: "html",
              content: "<h2>Data Processing Steps</h2><p>Gathering, validation, processing, output, and storage.</p>",
              tags: ["data processing", "steps"],
            },
            {
              id: "note-1-2-2",
              title: "Data Gathering Methods",
              type: "html",
              content: "<h2>Data Gathering Methods</h2><p>Manual, semi-automated, and automated methods.</p>",
              tags: ["data processing", "gathering"],
            },
            {
              id: "note-1-2-3",
              title: "Data Gathering Devices",
              type: "html",
              content: "<h2>Data Gathering Devices (Tools)</h2><p>OMR, OCR, MICR, card/strip readers, light-pen, magnetic stripe reader, sensors, and loggers.</p>",
              tags: ["data processing", "devices"],
            },
            {
              id: "note-1-2-4",
              title: "Data Validation Methods",
              type: "html",
              content: "<h2>Data Validation Methods</h2><p>Type check, presence check, range check.</p>",
              tags: ["data processing", "validation"],
            },
             {
              id: "note-1-2-5",
              title: "Data Input Modes",
              type: "html",
              content: "<h2>Data Input Modes</h2><p>Direct and remote; online and offline.</p>",
              tags: ["data processing", "input modes"],
            },
            {
              id: "note-1-2-6",
              title: "Data Processing Methods",
              type: "html",
              content: "<h2>Data Processing Methods</h2><p>Batch and real-time processing.</p>",
              tags: ["data processing", "methods"],
            },
          ],
        },
        {
          id: "sub-topic-1-3",
          title: "ICT Components and Roles",
          notes: [
            {
              id: "note-1-3-1",
              title: "Hardware and Software",
              type: "html",
              content: "<h2>Hardware and Software Components</h2><p>Definition and classification of hardware and software components.</p>",
              tags: ["ict", "hardware", "software"],
            },
            {
              id: "note-1-3-2",
              title: "Proprietary vs. Open Source",
              type: "html",
              content: "<h2>Proprietary vs. Open Source Software</h2><p>Advantages and disadvantages of each.</p>",
              tags: ["software", "proprietary", "open source"],
            },
            {
              id: "note-1-3-3",
              title: "Role of Human Operators",
              type: "html",
              content: "<h2>Role of Human Operators</h2><p>The human activities within ICT systems.</p>",
              tags: ["ict", "human role"],
            },
          ]
        }
      ]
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

const getAllNotes = (topics: Topic[]): Note[] => {
  let notes: Note[] = [];
  for (const topic of topics) {
    if (topic.notes) {
      notes = notes.concat(topic.notes);
    }
    if (topic.subTopics) {
      notes = notes.concat(getAllNotes(topic.subTopics));
    }
  }
  return notes;
};

export const allNotes = [
  ...getAllNotes(data.topics),
  ...data.pastPapers,
  ...data.modelPapers,
  ...data.tools,
];
