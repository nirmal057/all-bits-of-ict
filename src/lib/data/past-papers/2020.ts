
import type { Paper } from "../../types";

export const paper2020: Paper = {
    id: "past-paper-2020",
    title: "2020 A/L ICT Paper I (2021)",
    year: 2020,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Two hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper I",
      instructions: "* Answer all the questions.\\n* Write your Index Number in the space provided in the answer sheet.\\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\\n* Use of calculators is not allowed.",
      questions: [
         {
            id: "pq-2020-p1-1",
            questionNumber: 1,
            content: "<p>A computer processor will operate fastest when the data that it wants is in the</p>",
            options: [ "cache memory.", "hard disk.", "magnetic tape.", "main memory.", "optical disk."],
            correctAnswer: 1,
            relatedNoteId: "note-2-4-0"
          },
          {
            id: "pq-2020-p1-2",
            questionNumber: 2,
            content: "<p>Which of the following hardware components will lose data when the power to a computer is switched off?</p><p>A - registers</p><p>B - cache memory</p><p>C - main memory</p><p>D - ROM</p><p>E - RAM</p><p>F - hard disk</p>",
            options: [ "A, B and C only", "A, B, C and E only", "A and C only", "A and B only", "All A, B, C, D, E, F" ],
            correctAnswer: 2,
            relatedNoteId: "note-2-4-1"
          },
          {
            id: "pq-2020-p1-3",
            questionNumber: 3,
            content: "<p>Consider the evolution of computers from early mainframes to modern smart devices. Which invention contributed most to the reduction in the physical size of computers?</p>",
            options: ["Bus", "Integrated Circuits", "Registers", "Solid state memory", "Vacuum tubes"],
            correctAnswer: 2,
            relatedNoteId: "note-2-1-2"
          },
          {
            id: "pq-2020-p1-4",
            questionNumber: 4,
            content: "<p>Consider the block diagram showing some hardware components of a computer system. The hardware component labeled A within the CPU contains a set of registers with memory translation mappings of the currently running process. When a virtual address of the current process is input, it outputs the corresponding physical address, if one exists. What does A represent?</p>",
            options: ["Arithmetic and Logic Unit (ALU)", "Control unit", "L1 cache memory", "Memory Management Unit (MMU)", "Page table"],
            correctAnswer: 4,
            relatedNoteId: "note-5-4-0"
          },
          {
            id: "pq-2020-p1-5",
            questionNumber: 5,
            content: "<p>Consider the binary numbers P = 10110001 and Q = 01001110. What are the values of X = P OR Q and Y = P AND Q, respectively?</p>",
            options: ["11111111, 00000000", "01001110, 10110001", "10110001, 00000000", "11111111, 10110001", "10110001, 11111111"],
            correctAnswer: 1,
            relatedNoteId: "note-3-3-0"
          },
          {
            id: "pq-2020-p1-6",
            questionNumber: 6,
            content: "<p>What is the 2's complement representation of decimal -12?</p>",
            options: ["00001100", "11110100", "00110011", "11110011", "11111011"],
            correctAnswer: 2,
            relatedNoteId: "note-3-1-3"
          },
          {
            id: "pq-2020-p1-7",
            questionNumber: 7,
            content: "<p>Which of the following is true about 2's complement?</p>",
            options: ["An extra bit is used to represent the sign.", "It allows for faster and cheaper hardware to perform arithmetic operations.", "Addition and subtraction are performed as two different operations.", "It is usually represented by the hexadecimal number system.", "It was used in first-generation computers to perform logical operations."],
            correctAnswer: 2,
            relatedNoteId: "note-3-1-3"
          },
          {
            id: "pq-2020-p1-8",
            questionNumber: 8,
            content: "<p>Consider the character representations in Table 1 and Table 2. Which character encoding systems are used in Table 1 and Table 2, respectively?</p>",
            options: ["ASCII in both Table 1 and Table 2", "UNICODE in both Table 1 and Table 2", "ASCII in Table 1, UNICODE in Table 2", "EBCDIC in Table 1, ASCII in Table 2", "UNICODE in Table 1, ASCII in Table 2"],
            correctAnswer: 4,
            relatedNoteId: "note-3-2-0"
          },
          {
            id: "pq-2020-p1-9",
            questionNumber: 9,
            content: "<p>Which of the following is the most simplified expression equivalent to A̅B̅C + B̅C + AB̅C + BC?</p>",
            options: ["A̅C + B", "AB̅C + A̅B̅C + B", "B(AC̅+A̅C) + B", "C̅(AB̅+B) + C(A̅B̅ + B)", "AC̅ + A̅C + B"],
            correctAnswer: 1,
            relatedNoteId: "note-4-2-0"
          },
          {
            id: "pq-2020-p1-10",
            questionNumber: 10,
            content: "<p>Consider the block diagram of a sequential logic circuit with two blocks labeled A and B. Which statement(s) is/are true about the block diagram?</p><p>I - Block A is a combinational logic circuit.</p><p>II - Block B is a memory element.</p><p>III - Only block A can be implemented using logic gates.</p>",
            options: ["I only", "II only", "I and II only", "I and III only", "All I, II and III"],
            correctAnswer: 3,
            relatedNoteId: "note-4-4-0"
          },
          {
            id: "pq-2020-p1-11",
            questionNumber: 11,
            content: "<p>Consider the logic circuit composed of NAND gates with inputs A, B, X, Y and output F. If the desired output of the circuit is AB + A̅B̅ + C, what should be the inputs X and Y?</p>",
            options: ["X = B̅ and Y = C", "X = B and Y = C̅", "X = B̅ and Y = C̅", "X = B and Y = C", "X = C and Y = B"],
            correctAnswer: 1,
            relatedNoteId: "note-4-1-0"
          },
          {
            id: "pq-2020-p1-12",
            questionNumber: 12,
            content: "<p>The operating system is another program running on a computer with special responsibilities. Memory management, file management, and input/output management are some of those responsibilities. What is another important responsibility of the operating system?</p>",
            options: ["Backup management", "Cache memory management", "Compiler management", "Process management", "System clock management"],
            correctAnswer: 4,
            relatedNoteId: "note-5-1-0"
          },
          {
            id: "pq-2020-p1-13",
            questionNumber: 13,
            content: "<p>When a user starts more processes on a single-processor computer, what happens to the response time for each process and the memory management-related tasks of the operating system, respectively?</p>",
            options: ["Response time and memory management tasks both increase.", "Response time decreases while memory management tasks increase.", "Response time increases while memory management tasks decrease.", "Response time and memory management tasks both decrease.", "There is no change in either."],
            correctAnswer: 1,
            relatedNoteId: "note-5-3-0"
          },
          {
            id: "pq-2020-p1-14",
            questionNumber: 14,
            content: "<p>Which of the following is not a responsibility of the operating system?</p>",
            options: ["Allocating space in physical memory for processes", "Deciding which process should run", "Keeping track of the usage of compiled program files on a hard disk", "Keeping track of which parts of physical memory are in use and which are free", "Swapping processes between physical memory and the hard disk"],
            correctAnswer: 3,
            relatedNoteId: "note-5-1-0"
          },
          {
            id: "pq-2020-p1-15",
            questionNumber: 15,
            content: "<p>The size of a user program on a computer can exceed the size of the physical memory. Also, only the necessary parts of programs are kept in physical memory. These are results of what?</p>",
            options: ["Use of cache memory", "Use of contiguous file allocation", "Use of File Allocation Table (FAT)", "Use of Memory Management Unit (MMU)", "Use of pages, frames, and page tables"],
            correctAnswer: 5,
            relatedNoteId: "note-5-4-0"
          },
          {
            id: "pq-2020-p1-16",
            questionNumber: 16,
            content: "<p>Which statements are true about compilers and interpreters?</p><p>A - A compiler translates the entire program written in a high-level language into machine code.</p><p>B - An interpreter takes each statement of a high-level program and translates it into the corresponding machine code when the program is executed.</p><p>C - Generally, compiled code runs faster than interpreted code.</p>",
            options: ["A only", "A and B only", "A and C only", "B and C only", "All A, B, and C"],
            correctAnswer: 5,
            relatedNoteId: "note-9-5-0"
          },
          {
            id: "pq-2020-p1-17",
            questionNumber: 17,
            content: "<p>Which statements are true about guided and unguided media?</p><p>A - Transmission in guided media helps to achieve higher data speeds than in unguided media.</p><p>B - Guided media are less subject to interference than unguided media.</p><p>C - Transmission in unguided media is more secure than in guided media.</p><p>D - Transmission in unguided media uses less bandwidth than in guided media.</p>",
            options: ["A, B, and C only", "A, B, and D only", "A, C, and D only", "B, C, and D only", "All A, B, C, and D"],
            correctAnswer: 2,
            relatedNoteId: "note-6-2-0"
          },
          {
            id: "pq-2020-p1-18",
            questionNumber: 18,
            content: "<p>What is the process in the modulation technique of data transmission?</p>",
            options: ["Encoding information in the transmitted signal", "Encoding the signal of the transmitted information", "Extracting information from the transmitted signal", "Extracting the signal from the transmitted information", "Exchanging information with minimum distortion"],
            correctAnswer: 2,
            relatedNoteId: "note-6-3-0"
          },
          {
            id: "pq-2020-p1-19",
            questionNumber: 19,
            content: "<p>Which statements are incorrect about bus topology?</p><p>A - Computers and network devices are connected to a single cable.</p><p>B - All traffic occurs either clockwise or counter-clockwise.</p><p>C - Bandwidth is shared among nodes.</p><p>D - Each node is connected to its two neighbors.</p>",
            options: ["A and B only", "A and D only", "B and C only", "B and D only", "C and D only"],
            correctAnswer: 4,
            relatedNoteId: "note-6-5-0"
          },
          {
            id: "pq-2020-p1-20",
            questionNumber: 20,
            content: "<p>Consider the following statement with a blank. Media Access Control (MAC) addresses are usually presented in ...... numbers. What is the most suitable to fill in the blank?</p>",
            options: ["binary", "decimal", "hexadecimal", "natural", "octal"],
            correctAnswer: 3,
            relatedNoteId: "note-6-6-0"
          },
          {
            id: "pq-2020-p1-21",
            questionNumber: 21,
            content: "<p>You need to create 16 subnets with a Class C Internet Protocol (IP). Which of the following subnet masks is suitable for creating these subnets?</p>",
            options: ["255.255.255.240", "255.255.255.248", "255.255.255.250", "255.255.255.252", "255.255.255.224"],
            correctAnswer: 1,
            relatedNoteId: "note-6-7-0"
          },
          {
            id: "pq-2020-p1-22",
            questionNumber: 22,
            content: "<p>Which statement(s) is/are correct regarding system testing?</p><p>A - Black box testing involves a detailed examination of every line of code.</p><p>B - Unit testing helps to detect errors in the code.</p><p>C - System testing should not be performed before unit testing.</p>",
            options: ["A only", "B only", "C only", "A and C only", "B and C only"],
            correctAnswer: 5,
            relatedNoteId: "note-7-8-0"
          },
          {
            id: "pq-2020-p1-23",
            questionNumber: 23,
            content: "<p>Which of the following indicate functional requirements?</p><p>A - Users should be able to update their addresses and phone numbers.</p><p>B - Any user request should be responded to within 2 ms.</p><p>C - The system should be easily modifiable.</p>",
            options: ["A only", "B only", "C only", "A and C only", "All A, B, and C"],
            correctAnswer: 1,
            relatedNoteId: "note-7-6-0"
          },
          {
            id: "pq-2020-p1-24",
            questionNumber: 24,
            content: "<p>The following details are given for a software project. A - Requirements are stable (no changes are allowed throughout the project). B - The complete software product must be delivered at once. C - All details and specifications for each activity must be prepared during the project. What is the most suitable software process model for this project?</p>",
            options: ["agile", "prototype", "Rapid Application Development", "spiral", "waterfall"],
            correctAnswer: 5,
            relatedNoteId: "note-7-3-0"
          },
          {
            id: "pq-2020-p1-25",
            questionNumber: 25,
            content: "<p>Which statement about Data Flow Diagrams (DFD) is incorrect?</p>",
            options: ["The context diagram is the DFD with the highest level of abstraction.", "All data stores in the system should be represented in the context diagram.", "Data flows are used to connect the other components of the DFD.", "Elementary processes are not decomposed further.", "External entities in a DFD act as sources or recipients of data."],
            correctAnswer: 2,
            relatedNoteId: "note-7-6-0"
          }
      ]
    }
  };


    