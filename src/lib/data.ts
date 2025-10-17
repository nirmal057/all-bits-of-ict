
import type { DataStructure, Note, Topic, Paper, MCQQuestion, StructuredQuestion } from "./types";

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
              relatedQuestions: ["pq-2023-p2-2a"],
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
              content: "<h2>Characteristics of Valuable Information</h2><p>Covers timeliness, accuracy, presentation, enhanced understanding, and reduced uncertainty.</p><p>The 'Golden Rule of Information' states that the value of information decreases over time. This is often represented by a graph where value is highest at the moment of creation and then decays.</p>",
              tags: ["information", "value"],
              relatedQuestions: ["pq-2015-p1-35"],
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
              content: "<h2>Data Processing Steps</h2><p>Gathering, validation, processing, output, and storage. Also known as the Input-Process-Output cycle.</p>",
              tags: ["data processing", "steps"],
              relatedQuestions: ["pq-2024-p2-2a-i", "pq-2012-p2-4a"],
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
              relatedQuestions: ["pq-2018-p1-39"],
            },
            {
              id: "note-1-2-4",
              title: "Data Validation Methods",
              type: "html",
              content: "<h2>Data Validation Methods</h2><p>Type check, presence check, range check.</p>",
              tags: ["data processing", "validation"],
               relatedQuestions: ["pq-2023-p1-2"],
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
        },
        {
            id: "sub-topic-1-4",
            title: "Societal Impact of ICT",
            notes: [
                {
                    id: "note-1-4-1",
                    title: "Negative Impacts of ICT",
                    type: "html",
                    content: "<h2>Negative Impacts of ICT</h2><p>Includes issues like increased energy consumption leading to global warming, and data privacy violations.</p>",
                    tags: ["ict", "society", "impact"],
                    relatedQuestions: ["pq-2024-p2-2d", "pq-2024-p2-2e"],
                },
                 {
                    id: "note-1-4-2",
                    title: "Digital Divide",
                    type: "html",
                    content: "<h2>Digital Divide</h2><p>The gap between demographics and regions that have access to modern information and communications technology and those that don't or have restricted access.</p>",
                    tags: ["ict", "society", "digital divide"],
                    relatedQuestions: ["pq-2023-p2-2d-i"],
                }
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
          content: "### First Generation\nThe first generation of computers used vacuum tubes. The stored program concept was first proposed by Von Neumann.",
          tags: ["history", "computers"],
          relatedQuestions: ["pq-2017-p1-1"],
        },
        {
          id: "note-2-2",
          title: "Computer Memory",
          type: "html",
          content: "<h2>Computer Memory Hierarchy</h2><p>The speed of access to data depends on where it is stored. The general order from fastest to slowest is: Registers > Cache Memory > Main Memory (RAM) > Secondary Storage (Hard Disk, SSD).</p><p><b>Volatile memory</b> is computer storage that only maintains its data while the device is powered. Examples include Registers, Cache, and RAM. <b>Non-volatile memory</b> retains data even when power is off, like ROM and hard disks.</p>",
          tags: ["memory", "hardware", "volatile"],
          relatedQuestions: ["pq-2020-p1-1", "pq-2020-p1-2", "pq-2018-p1-12", "pq-2018-p1-13"],
        }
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
      id: "past-paper-2024",
      title: "2024 A/L ICT Paper",
      year: 2024,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper II",
        partA: {
          title: "Part A - Structured Essay",
          instructions: "Answer all questions on this paper itself.",
          questions: [
            {
              id: "pq-2024-p2-2a-i",
              questionNumber: "2(a)(i)",
              content: "<p>The input given by the user to an ICT system is processed and the required output is generated. In this Input-Process-Output cycle, the steps are referred to as A, B, and C. Identify the missing terms.</p><p><b>A:</b> .......................</p><p><b>B:</b> .......................</p><p><b>C:</b> .......................</p>",
              totalMarks: 3,
              relatedNote: "note-1-2-1"
            },
            {
              id: "pq-2024-p2-2d",
              questionNumber: "2(d)",
              content: "<p>The ICT sector has a high energy demand. Production of electronic devices and their use requires energy. Most energy production in the world still results in CO2 emissions, adding to global warming. Thus, there is a significant contribution of ICT to global warming. Identify a significant contribution of the ICT sector to global warming.</p>",
              totalMarks: 1,
              relatedNote: "note-1-4-1"
            },
            {
              id: "pq-2024-p2-2e",
              questionNumber: "2(e)",
              content: "<p>Collected data could be used for targeted advertising/given to third parties, resulting in privacy violation/breach. Provide an example of a negative contribution of ICT related to data usage.</p>",
              totalMarks: 1,
              relatedNote: "note-1-4-1"
            }
          ]
        },
        partB: {
          title: "Part B - Essay",
          instructions: "Answer any four questions only.",
          questions: []
        }
      }
    },
    {
      id: "past-paper-2023",
      title: "2023 A/L ICT Paper",
      year: 2023,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I & II",
        partA: {
          title: "Part A - Structured Essay",
          instructions: "Answer all questions on this paper itself.",
          questions: [
            {
                id: "pq-2023-p2-2a",
                questionNumber: "2(a)",
                content: "<p>A simple and high-level view of the data lifecycle consists of three steps. Write the 2<sup>nd</sup> and the 3<sup>rd</sup> steps of the data life cycle.</p><p>1st step is the creation of data</p><p>2nd step is ...................................</p><p>3rd step is ...................................</p>",
                totalMarks: 2,
                relatedNote: "note-1-1-1"
            },
            {
              id: "pq-2023-p2-2d-i",
              questionNumber: "2(d)(i)",
              content: "<p>Your friend thinks the digital divide is a tool used for arithmetic division. Briefly explain to your friend what the digital divide is.</p>",
              totalMarks: 2,
              relatedNote: "note-1-4-2"
            }
          ]
        },
        partB: {
          title: "Part B - Essay",
          instructions: "Answer any four questions only.",
          questions: []
        },
        questions: [
           {
              id: "pq-2023-p1-2",
              questionNumber: 2,
              content: "<p>Personal information of students and their exam marks are input to a Student Information System. Marks for a subject range from 0 to 100. A student has to study a collection of compulsory and optional subjects and sit for the relevant examinations.</p><p>Which of the following are suitable data validations for the above system?</p><p>A - A presence check for the marks of all subjects taken/not taken by the student</p><p>B - A range check to check whether an input exam mark is within the range 0 and 100</p><p>C - A data type check to ensure that the input made for the telephone number of the student contains only digits</p>",
              options: [
                "A only",
                "B only",
                "A and B only",
                "A and C only",
                "B and C only"
              ],
              correctAnswer: 5,
              relatedNote: "note-1-2-4"
            }
        ]
      }
    },
    {
      id: "past-paper-2020",
      title: "2020 A/L ICT Paper",
      year: 2020,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "Answer all questions.",
        questions: [
           {
              id: "pq-2020-p1-1",
              questionNumber: 1,
              content: "<p>A computer processor will operate fastest when the data that it wants is in the</p>",
              options: [ "cache memory.", "hard disk.", "magnetic tape.", "main memory.", "optical disk."],
              correctAnswer: 1,
              relatedNote: "note-2-2"
            },
            {
              id: "pq-2020-p1-2",
              questionNumber: 2,
              content: "<p>Which of the following hardware components will lose data when the power to a computer is switched off?</p><p>A - registers</p><p>B - cache memory</p><p>C - main memory</p><p>D - ROM</p><p>E - RAM</p><p>F - hard disk</p>",
              options: [ "A, B and C only", "A and C only", "A and B only", "A only", "All A, B, C, D, E, F" ],
              correctAnswer: 1,
              relatedNote: "note-2-2"
            }
        ]
      }
    },
     {
      id: "past-paper-2019",
      title: "2019 A/L ICT Paper",
      year: 2019,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper II",
        partA: {
          title: "Part A - Structured Essay",
          instructions: "Answer all questions on this paper itself.",
          questions: [
            {
              id: "pq-2019-p2-3b-v",
              questionNumber: "3(b)(v)",
              content: "<p>In data transmission, for the process of error detection, a ....................... is added to a binary string to ensure that the total number of 1-bits in the string is either even or odd.</p>",
              totalMarks: 1,
              relatedNote: "note-6-1"
            }
          ]
        },
        partB: {
           title: "Part B - Essay",
          instructions: "Answer any four questions only.",
          questions: []
        }
      }
    },
    {
      id: "past-paper-2018",
      title: "2018 A/L ICT Paper",
      year: 2018,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "Answer all questions.",
        questions: [
           {
              id: "pq-2018-p1-12",
              questionNumber: 12,
              content: "<p>Which of the following correctly lists the given computer storage components in the descending order of access speed?</p>",
              options: [ "cache memory > main memory > magnetic disk > register", "magnetic disk > main memory > cache memory > register", "magnetic disk > main memory > register > cache memory", "register > cache memory > main memory > magnetic disk", "register > main memory > magnetic disk > cache memory"],
              correctAnswer: 4,
              relatedNote: "note-2-2"
            },
            {
              id: "pq-2018-p1-13",
              questionNumber: 13,
              content: "<p>Consider the following computer memory types.</p><p>A - CMOS memory</p><p>B - cache memory</p><p>C - flash memory</p><p>D - hard disk</p><p>E - RAM</p><p>F - registers</p><p>Which of the above are volatile memory types?</p>",
              options: [ "A, C and D only", "A and D only", "A, E and F only", "B, E and F only", "All A, B, C" ],
              correctAnswer: 4,
              relatedNote: "note-2-2"
            },
            {
              id: "pq-2018-p1-39",
              questionNumber: 39,
              content: "<p>Consider the following data input devices:</p><p>A - On screen keyboard (virtual keyboard)</p><p>B - Bar code reader</p><p>C - Magnetic card reader</p><p>Which of the above devices can be used to input data more efficiently?</p>",
              options: [ "A only", "B only", "C only", "A and B only", "B and C only" ],
              correctAnswer: 5,
              relatedNote: "note-1-2-3"
            }
        ]
      }
    },
    {
      id: "past-paper-2017",
      title: "2017 A/L ICT Paper",
      year: 2017,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "Answer all questions.",
        questions: [
           {
              id: "pq-2017-p1-1",
              questionNumber: 1,
              content: "<p>Who is considered to have proposed the stored program concept first?</p>",
              options: [ "Von Neumann", "Charles Babbage", "Alan Turing", "Bill Gates", "Dennis Ritchie"],
              correctAnswer: 1,
              relatedNote: "note-2-1"
            }
        ]
      }
    },
    {
      id: "past-paper-2015",
      title: "2015 A/L ICT Paper",
      year: 2015,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "Answer all questions.",
        questions: [
           {
              id: "pq-2015-p1-35",
              questionNumber: 35,
              content: "<p>Which of the following graphs illustrates the Golden rule of information?</p>",
              options: [ "(1)", "(2)", "(3)", "(4)", "(5)"],
              correctAnswer: 1,
              relatedNote: "note-1-1-3"
            }
        ]
      }
    },
     {
      id: "past-paper-2012",
      title: "2012 A/L ICT Paper",
      year: 2012,
      subject: "Information and Communication Technology",
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper II",
         partA: {
          title: "Part A - Structured Essay",
          instructions: "Answer all questions on this paper itself.",
          questions: []
        },
        partB: {
          title: "Part B - Essay",
          instructions: "Answer any four questions only.",
          questions: [
            {
              id: "pq-2012-p2-4a",
              questionNumber: "4(a)",
              content: "<p>List the Inputs and the Output for the problem: Inputs: i) Input to indicate end of iteration ii) Food Type/Price of the food type iii) Number of items of the food type Output: Payment due for the tray</p>",
              totalMarks: 2,
              relatedNote: "note-1-2-1"
            }
          ]
        }
      }
    }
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

export const allNotes: Note[] = getAllNotes(data.topics);

export const allPapers: Paper[] = data.pastPapers;

const extractQuestions = (paper: Paper): (MCQQuestion | StructuredQuestion)[] => {
    if (paper.content.hasOwnProperty('questions')) {
        return (paper.content as any).questions;
    }
    const paperII = paper.content as any;
    return [...(paperII.partA?.questions || []), ...(paperII.partB?.questions || [])];
}

export const allQuestions: (MCQQuestion | StructuredQuestion)[] = data.pastPapers.flatMap(extractQuestions);


// This flattens all content into a single array for searching.
export const allContent: (Note | Paper)[] = [
  ...allNotes,
  ...data.pastPapers,
  ...data.modelPapers,
  ...data.tools,
];

    