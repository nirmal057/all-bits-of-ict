import type { Topic } from "../types";

export const topics: Topic[] = [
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
              content: `
                <h2>දත්ත ජීවන චක්‍රය (Life Cycle of Data)</h2>
                <p>දත්ත ජීවන චක්‍රය ප්‍රධාන අදියර තුනකින් සමන්විත වේ:</p>
                <ul>
                  <li><b>දත්ත නිර්මාණය (Data Creation):</b> පද්ධතියට අවශ්‍ය මූලික සාධක ඇතුළත් කිරීම.</li>
                  <li><b>දත්ත කළමනාකරණය (Data Management):</b> දත්ත සුරක්ෂිතව තබා ගැනීම සහ අවශ්‍ය අවස්ථාවකදී පහසුවෙන් ප්‍රවේශ වීමට සැලැස්වීම.</li>
                  <li><b>අභාවිත දත්ත ඉවත් කිරීම (Data Disposal):</b> තවදුරටත් අනවශ්‍ය යැයි හැඟෙන දත්ත පද්ධතියෙන් ඉවත් කිරීම.</li>
                </ul>
              `,
              tags: ["data", "lifecycle", "දත්ත", "ජීවන චක්‍රය"],
              relatedQuestions: ["pq-2023-p2-2a"],
            },
            {
              id: "note-1-1-2",
              title: "Data vs. Information",
              type: "html",
              content: `
                <h2>දත්ත සහ තොරතුරු (Data vs. Information)</h2>
                <p>දත්ත යනු සංඛ්‍යා, වචන, ශබ්ද සහ රූප වැනි අමු කරුණු වන අතර, ඒවා තනිවම අර්ථවත් තීරණ ගැනීම සඳහා සකස් වී නොමැත. අර්ථවත් තොරතුරු නිර්මාණය කිරීම සඳහා දත්ත සැකසීමකට (ක්‍රියාවලියකට) ලක් කළ යුතුය.</p>
                <p><b>දත්ත -> සැකසීම -> තොරතුරු</b></p>
                <p>මෙම අන්තර් සම්බන්ධතාවය පැහැදිලිව හඳුනා ගැනීම වැදගත් වේ. එක් ක්‍රියාවලියක ප්‍රතිදානය වන තොරතුර, තවත් ක්‍රියාවලියක් සඳහා දත්තයක් ලෙස යෙදවිය හැකිය.</p>
                <p>දත්ත ප්‍රමාණාත්මක (quantitative) සහ ගුණාත්මක (qualitative) ලෙස වර්ග කළ හැක. ප්‍රමාණාත්මක දත්ත සංඛ්‍යාත්මකව නිරූපණය කළ හැකි අතර, ගුණාත්මක දත්ත ගුණාංග මත පදනම් වේ.</p>
              `,
              tags: ["data", "information", "දත්ත", "තොරතුරු"],
            },
            {
              id: "note-1-1-3",
              title: "Characteristics of Valuable Information",
              type: "html",
              content: `
                <h2>වටිනා තොරතුරක ගුණාංග</h2>
                <p>ගුණාත්මක තොරතුරක් മികച്ച තීරණ ගැනීමට උපකාරී වේ. ප්‍රයෝජනවත් තොරතුරක තිබිය යුතු ගුණාංග පහත පරිදි වේ:</p>
                <ul>
                  <li><b>අදාළතාව (Relevance):</b> තොරතුරුවල වටිනාකම අදාළ පුද්ගලයාට ඇති වැදගත්කම මත රඳා පවතී.</li>
                  <li><b>කාලීන බව (Timeliness):</b> සියලු තොරතුරු යාවත්කාලීන විය යුතුය. කාලෝචිත තොරතුරු සාර්ථක තීරණ ගැනීම සඳහා ඉතා වැදගත් වේ.</li>
                  <li><b>නිරවද්‍යතාව (Accuracy):</b> නිවැරදි තොරතුරු නිසි තීරණ ගැනීමට උපකාරී වේ.</li>
                  <li><b>සම්පූර්ණත්වය (Completeness):</b> අසම්පූර්ණ තොරතුරු නිවැරදි තීරණ ගැනීමට ප්‍රමාණවත් නොවේ.</li>
                  <li><b>තේරුම් ගැනීමේ හැකියාව (Understandability):</b> තොරතුරු නිරවුල් සහ පැහැදිලි විය යුතුය.</li>
                </ul>
                <h3>තොරතුරු පිළිබඳ ස්වර්ණමය නීතිය (Golden Rule of Information)</h3>
                <p>මෙම නීතියට අනුව, තොරතුරක් නිර්මාණය වූ මොහොතේ (කාලය=0) එහි වටිනාකම උපරිම වන අතර, කාලයත් සමඟ එහි වටිනාකම ක්‍රමයෙන් අඩු වේ.</p>
              `,
              tags: ["information", "value", "quality", "තොරතුරු", "ගුණාංග"],
              relatedQuestions: ["pq-2015-p1-35"],
            },
            {
              id: "note-1-1-4",
              title: "Big Data",
              type: "html",
              content: `
                <h2>මහා දත්ත (Big Data)</h2>
                <p>සම්ප්‍රදායික දත්ත සැකසුම් මෘදුකාංගවලින් සැකසිය නොහැකි, ඉතා සංකීර්ණ සහ විශාල පරිමාවකින් යුතු දත්ත එකතුව "මහා දත්ත" ලෙස හැඳින්වේ.</p>
                <p>මහා දත්ත විශ්ලේෂණයේදී මතුවන ප්‍රධාන අභියෝග නම් දත්ත ග්‍රහණය කර ගැනීම, ගබඩා කිරීම, විශ්ලේෂණය, සෙවීම, බෙදාගැනීම, දෘශ්‍යමාන කිරීම, සහ තොරතුරුවල පෞද්ගලිකත්වය රැකීමයි.</p>
              `,
              tags: ["data", "big data", "මහා දත්ත"],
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
  ];
