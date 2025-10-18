import type { Paper } from "../types";

export const pastPapers: Paper[] = [
    {
      id: "past-paper-2024",
      title: "2024 A/L ICT Paper",
      year: 2024,
      subject: "Information and Communication Technology",
      subjectCode: 20,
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
      subjectCode: 20,
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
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
      subjectCode: 20,
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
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
      subjectCode: 20,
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
      subjectCode: 20,
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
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
      subjectCode: 20,
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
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
      subjectCode: 20,
      time: "Three hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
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
      subjectCode: 20,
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
  ];

    