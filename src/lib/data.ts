import type { Note } from "./types";

export const notes: Note[] = [
  {
    id: "1",
    title: "Introduction to Networking",
    type: "html",
    content: `
      <h2>Chapter 1: What is a Network?</h2>
      <p>A network is a collection of computers, servers, mainframes, network devices, peripherals, or other devices connected to one another to allow the sharing of data. An excellent example of a network is the Internet, which connects millions of people all over the world.</p>
      <h3>Types of Networks:</h3>
      <ul>
        <li><b>LAN (Local Area Network):</b> A network that is confined to a relatively small area. It is generally limited to a geographic area such as a writing lab, school, or building.</li>
        <li><b>WAN (Wide Area Network):</b> A network that is not confined to a single location. It can connect several LANs that are in different geographical locations.</li>
        <li><b>MAN (Metropolitan Area Network):</b> A network that covers a larger geographic area than a LAN but smaller than a WAN. It usually spans a city.</li>
      </ul>
      <h2>Chapter 2: Network Topologies</h2>
      <p>Network Topology is the schematic description of a network arrangement, connecting various nodes (sender and receiver) through lines of connection.</p>
      `,
    tags: ["networking", "basics", "chapter 1"],
  },
  {
    id: "2",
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
  {
    id: "3",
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
    tags: ["number systems", "binary", "hexadecimal", "past paper"],
  },
  {
    id: "4",
    title: "CPU Architecture",
    type: "html",
    content: `
      <h2>The Von Neumann Architecture</h2>
      <p>The Von Neumann architecture, also known as the Von Neumann model or Princeton architecture, is a computer architecture based on a 1945 description by John von Neumann.</p>
      <h3>Components:</h3>
      <ul>
        <li><b>Control Unit (CU):</b> Manages the processor's operations.</li>
        <li><b>Arithmetic Logic Unit (ALU):</b> Performs arithmetic and logic operations.</li>
        <li><b>Memory Unit:</b> Stores both data and instructions. This is a key feature.</li>
        <li><b>Registers:</b> Small, fast storage locations within the CPU.</li>
        <li><b>Input/Output (I/O):</b> Mechanisms for communicating with external devices.</li>
      </ul>
      <p>This architecture is characterized by the shared memory for both program instructions and data, which is a bottleneck known as the Von Neumann bottleneck.</p>
    `,
    tags: ["cpu", "architecture", "von neumann"],
  },
];
