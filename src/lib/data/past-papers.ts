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
      id: "past-paper-2022-p1",
      title: "2022 A/L ICT Paper I (2023)",
      year: 2022,
      subject: "Information and Communication Technology",
      subjectCode: 20,
      time: "Two hours",
      confidentiality: "Confidential",
      content: {
        title: "Paper I",
        instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
        questions: [
          {
            id: "pq-2022-p1-1",
            questionNumber: 1,
            content: "<p>පහත කවර ප්‍රකාශ/ය නිවැරදි වේ ද?</p><p>A - ස්ථීරාංග (firmware) යනු සාමාන්‍යයෙන් පරිගණකයක නශ්‍ය (volatile) මතකයේ කාවද්දන ලද පරිගණක ක්‍රමලේඛයකි.</p><p>B - මුද්‍රක ධාවකය (printer driver), යෙදුම් මෘදුකාංගයක් (application software) සඳහා උදාහරණයකි.</p><p>C - ලිනක්ස් (Linux), පද්ධති මෘදුකාංගයක් (system software) සඳහා උදාහරණයකි.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි"],
            correctAnswer: 3
          },
          {
            id: "pq-2022-p1-2",
            questionNumber: 2,
            content: "<p>පහත කවරක් සඳහා තථ්‍ය කාලික සැකසුම (real-time processing) අවශ්‍ය වේ ද?</p><p>A - ගනුදෙනුකරුවන්ගේ මාසික විදුලි බිල් ජනනය කිරීම</p><p>B - ගනුදෙනුකරුවකු ස්වයංක්‍රීය ටෙලර් යන්ත්‍රයකින් (ATM) මුදල් ලබාගන්නා විට ඇයගේ/ඔහුගේ බැංකු ගිණුමේ ශේෂය යාවත්කාලීන කිරීම</p><p>C - සාර්ථකව අවසන් වූ සෑම ගනුදෙනුවකටම පසුව ගබඩාවක ඉතිරි තොගය යාවත්කාලීන කිරීම</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි"],
            correctAnswer: 5
          },
          {
            id: "pq-2022-p1-3",
            questionNumber: 3,
            content: "<p>පරිගණක මතක ධූරාවලියක් ප්‍රවේශ වේගයේ අවරෝහණ පටිපාටියට සකසා ඇත්තේ පහත සඳහන් කවරක ද?</p>",
            options: ["දෘඪ ඩිස්කය, රෙජිස්තර, L2 නිහිත මතකය, L1 නිහිත මතකය, ප්‍රධාන මතකය", "ප්‍රධාන මතකය, L1 නිහිත මතකය, රෙජිස්තර, L2 නිහිත මතකය, දෘඪ ඩිස්කය", "රෙජිස්තර, ප්‍රධාන මතකය, දෘඪ ඩිස්කය, L1 නිහිත මතකය, L2 නිහිත මතකය", "රෙජිස්තර, L1 නිහිත මතකය, L2 නිහිත මතකය, ප්‍රධාන මතකය, දෘඪ ඩිස්කය", "L1 නිහිත මතකය, L2 නිහිත මතකය, රෙජිස්තර, ප්‍රධාන මතකය, දෘඪ ඩිස්කය"],
            correctAnswer: 4
          },
          {
            id: "pq-2022-p1-4",
            questionNumber: 4,
            content: "<p>01010100₂ සහ 11101001₂ යන ද්විමය සංඛ්‍යා දෙක අතර බිටු අනුසාරිත (bit-wise) AND සහ බිටු අනුසාරිත OR මෙහෙයුම්වල නිවැරදි ප්‍රතිඵල පිළිවෙළින් දැක්වෙන්නේ පහත කවරක ද?</p>",
            options: ["01000000₂, 11111101₂", "00000010₂, 10111001₂", "10111101₂, 11001010₂", "11000000₂, 00101100₂", "11111101₂, 01010011₂"],
            correctAnswer: 1
          },
          {
            id: "pq-2022-p1-5",
            questionNumber: 5,
            content: "<p>දශමය 12.75₁₀ ට තුල්‍ය වන නිවැරදි ද්විමය සංඛ්‍යාව කුමක් ද?</p>",
            options: ["1011.01₂", "1011.11₂", "1100.00₂", "1100.11₂", "1100.01₂"],
            correctAnswer: 4,
            relatedNote: "note-3-1-2"
          },
          {
            id: "pq-2022-p1-6",
            questionNumber: 6,
            content: "<p>බිටු 8 භාවිතයෙන් දශමය −41₁₀ හි නිවැරදි 2 හි අනුපූරක ද්විමය (2’s complement) නියෝජනය කුමක් ද?</p>",
            options: ["00101001", "01010110", "10101001", "11010110", "11010111"],
            correctAnswer: 5,
            relatedNote: "note-3-1-3"
          },
          {
            id: "pq-2022-p1-7",
            questionNumber: 7,
            content: "<p>උපදෙසක යොමුව (address) ෂඩදශමය 10F9 ලෙස පෙන්විණි. එම යොමුව දශමය ආකාරයට කුමක් වේ ද?</p>",
            options: ["25", "1249", "4345", "10159", "16249"],
            correctAnswer: 3,
            relatedNote: "note-3-1-2"
          },
          {
            id: "pq-2022-p1-8",
            questionNumber: 8,
            content: "<p>පාඨ ගොනුවක් (text file) එහි ද්විමය ආකාරයෙන් පෙන්වීමට යම් විධානයක් භාවිත කළ හැකි ය. එක්තරා ගොනුවක් පහත පාඨයෙන් සමන්විත යැයි උපකල්පනය කරන්න.</p><pre>0 Waste!</pre><p>පහත දක්වා ඇති වැදගත් සටහන් (i) සහ (ii) සලකා බලමින් එකී විධානය ඉහත ගොනුව මත ක්‍රියාත්මක කළ විට ලබාදෙන නිවැරදි ප්‍රතිදානය තෝරන්න.</p>",
            options: ["00110000 00100000 01010111 01100001 01110011 01110100 01100101 00001010", "00110000 01010111 01100001 01110011 01110100 01100101 00100001 00001010", "00110000 00100000 01010111 01100001 01110011 01110100 01100101 00100001 00001010", "00110000 00100000 01110111 01100001 01110011 01110100 01100101 00100001 00001010", "00110000 00100000 01010111 01100001 01110011 01110100 01100101 00100000 00001010"],
            correctAnswer: 3
          },
          {
            id: "pq-2022-p1-9",
            questionNumber: 9,
            content: "<p>පහත තාර්කික පරිපථය සලකන්න.<br><img src='https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F0910b80f-7b75-47e9-a363-d1445763a82e?alt=media&token=d1f4b3df-b4a1-4355-89f4-5f50220da2c9' alt='Logic circuit diagram' width='400'/><br>B=1 වන විට, Q හි ප්‍රතිදානය නියත වශයෙන්ම වනුයේ කුමක් ද?</p>",
            options: ["A", "A̅", "B", "B̅", "0"],
            correctAnswer: 1
          },
          {
            id: "pq-2022-p1-10",
            questionNumber: 10,
            content: "<p>සුළු කළ බූලීය ප්‍රකාශ වඩාත් සරල පරිපථ ලබාගැනීමට ඉවහල් වේ. X + X̅Y හි සුළු කළ ප්‍රකාශනයක් වන්නේ පහත කුමක් ද?</p>",
            options: ["X", "Y", "XY", "X̅Y", "X + Y"],
            correctAnswer: 5
          }
        ]
      }
    },
    {
      id: "past-paper-2022-p2",
      title: "2022 A/L ICT Paper II (2023)",
      year: 2022,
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
              id: "pq-2022-p2-1a",
              questionNumber: "1(a)",
              content: "<p>පහත සඳහන් HTML කේත ඛණ්ඩය වෙබ් අතරික්සුවක් (web browser) මගින් විදැහු (render) විට අපේක්ෂිත ප්‍රතිදානය අඳින්න.</p><pre><code>&lt;html&gt;\n&lt;body&gt;\n&lt;table border=1&gt;\n&lt;tr&gt; &lt;th&gt;Designation&lt;/th&gt; &lt;th&gt; Contact Telephone Numbers &lt;/th&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td rowspan=2&gt; Principal&lt;/td&gt; &lt;td&gt; 061-2223211 &lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td&gt; 067-5557772&lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td&gt; Vice Principal&lt;/td&gt; &lt;td&gt; 061-5557771 &lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td colspan=2&gt; Common Phone Number: 019-2233445&lt;/td&gt; &lt;/tr&gt;\n&lt;/table&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>",
              totalMarks: 5
            }
          ]
        },
        partB: {
          title: "Part B - Essay",
          instructions: "Answer any four questions only.",
          questions: [
             {
              id: "pq-2022-p2-5a",
              questionNumber: "5(a)",
              content: "<p>ආදාන P, Q හා R සහ ප්‍රතිදානය Z වන පහත රූපයේ දී ඇති තර්කන පරිපථය සලකන්න.<br/><img src='https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F331b1424-6338-4e31-8f5b-117282b826ce?alt=media&token=14b2d56a-1ca0-410a-85d8-c700e340e4f8' alt='Logic circuit for 5a' width='500'/><br/>(i) ඉහත පරිපථය සඳහා සම්පූර්ණ සත්‍යතා වගුව අඳින්න.<br/>(ii) ඉහත පරිපථයට අදාළ කානෝ සිතියම පහත ආකෘතිය පරිදි සම්පූර්ණ කරන්න.<br/>(iii) Z ප්‍රතිදානය සඳහා ගුණිතවල එකතුවෙහි (sum-of-products) වඩාත් සරලතම ප්‍රකාශය කානෝ සිතියම භාවිතයෙන් ව්‍යුත්පන්න කරන්න...</p>",
              totalMarks: 10
            }
          ]
        }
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

    
