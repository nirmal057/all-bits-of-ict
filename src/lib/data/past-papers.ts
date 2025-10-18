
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
              markingScheme: [
                { id: "m-2024-2a-i-A", description: "A: Input/Data", marks: 1 },
                { id: "m-2024-2a-i-B", description: "B: Process", marks: 1 },
                { id: "m-2024-2a-i-C", description: "C: Output/Information", marks: 1 }
              ],
              relatedNote: "note-1-1-2"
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
            correctAnswer: 3,
            relatedNote: "note-1-3-2",
          },
          {
            id: "pq-2022-p1-2",
            questionNumber: 2,
            content: "<p>පහත කවරක් සඳහා තථ්‍ය කාලික සැකසුම (real-time processing) අවශ්‍ය වේ ද?</p><p>A - ගනුදෙනුකරුවන්ගේ මාසික විදුලි බිල් ජනනය කිරීම</p><p>B - ගනුදෙනුකරුවකු ස්වයංක්‍රීය ටෙලර් යන්ත්‍රයකින් (ATM) මුදල් ලබාගන්නා විට ඇයගේ/ඔහුගේ බැංකු ගිණුමේ ශේෂය යාවත්කාලීන කිරීම</p><p>C - සාර්ථකව අවසන් වූ සෑම ගනුදෙනුවකටම පසුව ගබඩාවක ඉතිරි තොගය යාවත්කාලීන කිරීම</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි"],
            correctAnswer: 5,
            relatedNote: "note-1-5-0",
          },
          {
            id: "pq-2022-p1-3",
            questionNumber: 3,
            content: "<p>පරිගණක මතක ධූරාවලියක් ප්‍රවේශ වේගයේ අවරෝහණ පටිපාටියට සකසා ඇත්තේ පහත සඳහන් කවරක ද?</p>",
            options: ["දෘඪ ඩිස්කය, රෙජිස්තර, L2 නිහිත මතකය, L1 නිහිත මතකය, ප්‍රධාන මතකය", "ප්‍රධාන මතකය, L1 නිහිත මතකය, රෙජිස්තර, L2 නිහිත මතකය, දෘඪ ඩිස්කය", "රෙජිස්තර, ප්‍රධාන මතකය, දෘඪ ඩිස්කය, L1 නිහිත මතකය, L2 නිහිත මතකය", "රෙජිස්තර, L1 නිහිත මතකය, L2 නිහිත මතකය, ප්‍රධාන මතකය, දෘඪ ඩිස්කය", "L1 නිහිත මතකය, L2 නිහිත මතකය, රෙජිස්තර, ප්‍රධාන මතකය, දෘඪ ඩිස්කය"],
            correctAnswer: 4,
            relatedNote: "note-2-4-0",
          },
          {
            id: "pq-2022-p1-4",
            questionNumber: 4,
            content: "<p>01010100₂ සහ 11101001₂ යන ද්විමය සංඛ්‍යා දෙක අතර බිටු අනුසාරිත (bit-wise) AND සහ බිටු අනුසාරිත OR මෙහෙයුම්වල නිවැරදි ප්‍රතිඵල පිළිවෙළින් දැක්වෙන්නේ පහත කවරක ද?</p>",
            options: ["01000000₂, 11111101₂", "00000010₂, 10111001₂", "10111101₂, 11001010₂", "11000000₂, 00101100₂", "11111101₂, 01010011₂"],
            correctAnswer: 1,
            relatedNote: "note-3-3-0",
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
            content: `<p>පාඨ ගොනුවක් (text file) එහි ද්විමය ආකාරයෙන් පෙන්වීමට යම් විධානයක් භාවිත කළ හැකි ය. එක්තරා ගොනුවක් පහත පාඨයෙන් සමන්විත යැයි උපකල්පනය කරන්න.</p><pre><code>0 Waste!</code></pre><p>පහත දක්වා ඇති වැදගත් සටහන් (i) සහ (ii) සලකා බලමින් එකී විධානය ඉහත ගොනුව මත ක්‍රියාත්මක කළ විට ලබාදෙන නිවැරදි ප්‍රතිදානය තෝරන්න.</p><p><b>වැදගත් සටහන්:</b><br/>(i) ගොනුව LINE FEED අනු ලක්ෂණයෙන් අවසන් වේ.<br/>(ii) 7-bit ASCII වගුවේ තෝරාගත් පේළි කිහිපයක් පහත දැක්වේ.</p>
            <table>
              <thead><tr><th>Char</th><th>Binary</th><th>Char</th><th>Binary</th></tr></thead>
              <tbody>
                <tr><td>(LINE FEED)</td><td>0001010</td><td>a</td><td>1100001</td></tr>
                <tr><td>(SPACE)</td><td>0100000</td><td>e</td><td>1100101</td></tr>
                <tr><td>!</td><td>0100001</td><td>s</td><td>1110011</td></tr>
                <tr><td>0</td><td>0110000</td><td>t</td><td>1110100</td></tr>
                <tr><td>W</td><td>1010111</td><td>w</td><td>1110111</td></tr>
              </tbody>
            </table>`,
            options: ["00110000 00100000 01010111 01100001 01110011 01110100 01100101 00001010", "00110000 01010111 01100001 01110011 01110100 01100101 00100001 00001010", "00110000 00100000 01010111 01100001 01110011 01110100 01100101 00100001 00001010", "00110000 00100000 01110111 01100001 01110011 01110100 01100101 00100001 00001010", "00110000 00100000 01010111 01100001 01110011 01110100 01100101 00100000 00001010"],
            correctAnswer: 3,
            relatedNote: "note-3-2-0",
          },
          {
            id: "pq-2022-p1-9",
            questionNumber: 9,
            content: "<p>පහත තාර්කික පරිපථය සලකන්න.<br/><img src='https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F0910b80f-7b75-47e9-a363-d1445763a82e?alt=media&token=d1f4b3df-b4a1-4355-89f4-5f50220da2c9' alt='Logic circuit diagram' width='400'/><br/>B=1 වන විට, Q හි ප්‍රතිදානය නියත වශයෙන්ම වනුයේ කුමක් ද?</p>",
            options: ["A", "A̅", "B", "B̅", "0"],
            correctAnswer: 1,
            relatedNote: "note-4-1-0",
          },
          {
            id: "pq-2022-p1-10",
            questionNumber: 10,
            content: "<p>සුළු කළ බූලීය ප්‍රකාශ වඩාත් සරල පරිපථ ලබාගැනීමට ඉවහල් වේ. X + X̅Y හි සුළු කළ ප්‍රකාශනයක් වන්නේ පහත කුමක් ද?</p>",
            options: ["X", "Y", "XY", "X̅Y", "X + Y"],
            correctAnswer: 5,
            relatedNote: "note-4-2-0",
          },
           {
            id: "pq-2022-p1-11",
            questionNumber: 11,
            content: "<p>පහත සත්‍යතා වගුව සලකන්න.</p><table class='w-full text-center'><thead><tr><th>A</th><th>B</th><th>C</th><th>Z</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td></tr></tbody></table><p>ඉහත සත්‍යතා වගුව සඳහා නිවැරදි කානෝ සිතියම කුමක් ද?</p>",
            options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
            correctAnswer: 2,
            relatedNote: "note-4-2-0",
          },
          {
            id: "pq-2022-p1-12",
            questionNumber: 12,
            content: "<p>...ක්‍රියායනයකට අදාළ තත්ත්ව සංක්‍රාන්ති පිළිවෙළක් (state transition sequence) පහත කවරක නිවැරදිව නිරූපණය කරයි ද?</p>",
            options: ["නව → සූදානම් → ක්‍රියාත්මක → අවහිර කළ → සූදානම් → ක්‍රියාත්මක → අවසන්", "නව → සූදානම් → අවහිර කළ → ක්‍රියාත්මක → අවහිර කළ → ක්‍රියාත්මක → අවසන්", "නව → ක්‍රියාත්මක → සූදානම් → අවහිර කළ → ක්‍රියාත්මක → සූදානම් → අවසන්", "නව → ක්‍රියාත්මක → අවහිර කළ → සූදානම් → අවහිර කළ → ක්‍රියාත්මක → අවසන්", "නව → අවහිර කළ → ක්‍රියාත්මක → සූදානම් → ක්‍රියාත්මක → සූදානම් → අවසන්"],
            correctAnswer: 1,
            relatedNote: "note-5-3-0",
          },
          {
            id: "pq-2022-p1-13",
            questionNumber: 13,
            content: "<p>පරිගණක මෙහෙයුම් පද්ධතියක කාර්යයක් නොවන්නේ පහත කවරක් ද?</p>",
            options: ["ක්‍රියායනයක පිටුවක් (page) සඳහා මතක රාමුවක් (memory frame) තෝරාගැනීම", "නිදහස් (දැනට භාවිතයේ නොමැති) මතක රාමු ලැයිස්තුවක් පවත්වා ගැනීම", "එක් එක් ක්‍රියායනය සඳහා පිටු වගුවක් (page table) පවත්වා ගැනීම", "දෘඪ ඩිස්කයක ඇති ද්විමය ගොනුවල (binary files) භාවිතය අධීක්ෂණය කිරීම", "ප්‍රධාන මතකය හා දෘඪ ඩිස්කය අතර ක්‍රියායන ප්‍රතිහරණය (swapping)"],
            correctAnswer: 4,
            relatedNote: "note-5-1-0",
          },
          {
            id: "pq-2022-p1-14",
            questionNumber: 14,
            content: "<p>ඩිස්කයක එක් කාණ්ඩයක විශාලත්වය (block size) 4KB වේ. එම ඩිස්කයේ ගොනු විභාජන වගුවේ (FAT) කොටසක්... average.py ගොනුවේ නාමාවලි තොරතුර සහ average.py ගොනුව සඳහා ඩිස්කයේ වෙන් කර ඇති ඉඩ ප්‍රමාණය පිළිවෙළින් දැක්වෙන්නේ පහත කවරක ද?</p>",
            options: ["200, 12KB", "200, 16KB", "200, 20KB", "203, 16KB", "203, 20KB"],
            correctAnswer: 4,
            relatedNote: "note-5-2-0",
          },
          {
            id: "pq-2022-p1-15",
            questionNumber: 15,
            content: "<p>TCP/IP ආකෘතියේ ප්‍රවාහන ස්තරයේ (Transport Layer) නියමාවලි වන්නේ මොනවා ද?</p><p>A – සම්ප්‍රේෂණ පාලන නියමාවලිය (TCP)</p><p>B – පරිශීලක දත්ත පණිවිඩ නියමාවලිය (UDP)</p><p>C – ගොනු හුවමාරු නියමාවලිය (FTP)</p><p>D – අන්තර්ජාල නියමාවලිය (IP)</p>",
            options: ["A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "B සහ D පමණි", "A, B, C සහ D සියල්ලම"],
            correctAnswer: 1,
            relatedNote: "note-6-8-0",
          },
          {
            id: "pq-2022-p1-16",
            questionNumber: 16,
            content: "<p>MAC සහ IPv4 ලිපියොමු සම්බන්ධයෙන් පහත සඳහන් කවරක් නිවැරදි ද?</p><p>A - MAC ලිපියොමුවල දිග බිටු 32 ක් වන අතර ඒවා ජාල (network) ස්තරයේ භාවිත වේ.</p><p>B - MAC ලිපියොමුවල දිග බිටු 48 ක් වන අතර ඒවා දත්ත සබැඳි (datalink) ස්තරයේ භාවිත වේ.</p><p>C - IPv4 ලිපියොමුවල දිග බිටු 32 ක් වන අතර ඒවා ජාල (network) ස්තරයේ භාවිත වේ.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "B සහ C පමණි"],
            correctAnswer: 5,
            relatedNote: "note-6-6-0",
          },
          {
            id: "pq-2022-p1-17",
            questionNumber: 17,
            content: "<p>ගිනිපවුරක් (firewall) සම්බන්ධයෙන් පහත සඳහන් කවරක් නිවැරදි ද?</p><p>A - එයට අභ්‍යන්තර ජාලයකින් පිටතට යන දත්ත ප්‍රවාහයන් නිරීක්ෂණය සහ පෙරීම (filter) සිදු කළ හැකි ය.</p><p>B - එය ජාලයක් අනවසර ප්‍රවේශයන්ගෙන් ආරක්ෂා කිරීම සිදු කරයි.</p><p>C - එය දෘඪාංගයක්, මෘදුකාංගයක් හෝ ඒ දෙකම හෝ විය හැකි ය.</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 5,
            relatedNote: "note-6-11-0",
          },
          {
            id: "pq-2022-p1-18",
            questionNumber: 18,
            content: "<p>IP ලිපින 193.1.1.0/24 කාණ්ඩය පවරා ඇති සංවිධානයකට උපජාල අටක් සෑදීමට අවශ්‍ය වේ...</p>",
            options: ["24, 3, 5", "24, 5, 3", "24, 27, 5", "27, 3, 5", "27, 30, 2"],
            correctAnswer: 4,
            relatedNote: "note-6-7-0",
          },
          {
            id: "pq-2022-p1-19",
            questionNumber: 19,
            content: "<p>ජාල ස්ථලක (topology) සම්බන්ධයෙන් පහත සඳහන් කුමන ප්‍රකාශය නිවැරදි ද?</p>",
            options: ["බස් ස්ථලකයේදී, සියලුම නෝඩු (nodes) සම්බන්ධ කිරීමට මධ්‍යගත ජාල නාභියක් (hub) භාවිත වේ.", "තාරකා ස්ථලකයේදී, සියලුම නෝඩු සම්බන්ධ කිරීමට රේඛීය කේබලයක් භාවිත වේ.", "මුදු ස්ථලකයේදී, පණිවිඩ යවනු ලබන්නේ දක්ෂිණාවර්තව (clockwise) පමණි.", "මුදු ස්ථලකයේදී, එක් එක් නෝඩුව ඍජුවම සම්බන්ධ වන්නේ අසල්වැසි නෝඩු දෙකකට පමණි.", "බැඳි (mesh) ස්ථලකයේදී, එක් එක් නෝඩුව සැමවිටම තවත් එක් නෝඩුවකට පමණක් සම්බන්ධ වේ."],
            correctAnswer: 4,
            relatedNote: "note-6-5-0",
          },
          {
            id: "pq-2022-p1-20",
            questionNumber: 20,
            content: "<p>ස්තර හතකින් යුත් OSI ජාල ආකෘතිය සලකා පහත P සිට S දක්වා... ගලපන්න.</p>",
            options: ["P-1, Q-3, R-2, S-4", "P-2, Q-4, R-3, S-1", "P-3, Q-1, R-2, S-4", "P-3, Q-1, R-4, S-2", "P-4, Q-2, R-1, S-3"],
            correctAnswer: 4,
            relatedNote: "note-6-10-0",
          },
          {
            id: "pq-2022-p1-21",
            questionNumber: 21,
            content: "<p>පහත සඳහන් කුමන ප්‍රකාශ/ය නිවැරදි ද?</p><p>A - අංකිත අත්සන (digital signature) පණිවිඩයක සත්‍යතාව සහතික කරයි.</p><p>B - අසමමිතික යතුරු කේතනයේදී (asymmetric key encryption), ගුප්තකේතනය (encryption) සහ විකේතනය (decryption) සඳහා විවිධ යතුරු භාවිත වේ.</p><p>C - ගුප්තකේතන ක්‍රියාවලිය සරල අක්ෂර (plain text), රහස් අක්ෂර (ciphertext) බවට පරිවර්තනය කරයි.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 5,
            relatedNote: "note-6-11-0",
          },
          {
            id: "pq-2022-p1-22",
            questionNumber: 22,
            content: "<p>P සිට T දක්වා ලබා දී ඇති එක් එක් දත්ත සන්නිවේදන නියමාවලිය, 1 සිට 5 දක්වා... විස්තර සමග ගලපන්න.</p>",
            options: ["P-2, Q-4, R-1, S-5, T-3", "P-2, Q-5, R-4, S-1, T-3", "P-3, Q-2, R-1, S-5, T-4", "P-3, Q-4, R-5, S-1, T-2", "P-4, Q-2, R-3, S-1, T-5"],
            correctAnswer: 3,
            relatedNote: "note-6-9-0",
          },
          {
            id: "pq-2022-p1-23",
            questionNumber: 23,
            content: "<p>පරිගණක පද්ධති ස්ථාපනය කිරීමේ (deployment) ආකාර තුනක් පහත (A), (B) සහ (C) ලෙස සලකුණු කළ රූපවලින් දැක්වේ...<br/>පහත කවරක් (A), (B) සහ (C) පද්ධති ස්ථාපනය කිරීමේ ආකාර පිළිවෙළින් දක්වයි ද?</p>",
            options: ["ඍජු (direct), අවධි (phased) සහ සමාන්තර (parallel)", "ඍජු, නියාමක (pilot) සහ සමාන්තර", "සමාන්තර, අවධි සහ ඍජු", "සමාන්තර, නියාමක සහ අවධි", "අවධි‚ ඍජු සහ නියාමක"],
            correctAnswer: 1,
            relatedNote: "note-7-9-0",
          },
          {
            id: "pq-2022-p1-24",
            questionNumber: 24,
            content: "<p>A ලැයිස්තුවේ ඇති තොරතුරු පද්ධති වර්ග සහ B ලැයිස්තුවේ ඇති විස්තරාත්මක උදාහරණ සලකා බලන්න...</p>",
            options: ["A1-B1, A2-B2, A3-B3", "A1-B2, A2-B1, A3-B3", "A1-B2, A2-B3, A3-B1", "A1-B3, A2-B1, A3-B2", "A1-B3, A2-B2, A3-B1"],
            correctAnswer: 4,
            relatedNote: "note-7-2-0",
          },
          {
            id: "pq-2022-p1-25",
            questionNumber: 25,
            content: "<p>පද්ධති සංවර්ධන ජීවන චක්‍ර (SDLC) ආකෘති සම්බන්ධයෙන් පහත කුමන ප්‍රකාශ/ය නිවැරදි ද?</p><p>A - සුචල්‍ය (agile) ආකෘතියේදී, ක්‍රමානුකූලව සංවර්ධනය කළ ක්‍රියාකාරී මෘදුකාංගවල කුඩා කොටස් නිරන්තරයෙන් සේවාදායකයාට ලබා දෙනු ලැබේ.</p><p>B - අවශ්‍යතාවන්ගේ පසු වෙනස්කම් සඳහා දියඇලි ආකෘතියේදී (waterfall model) පහසුවෙන් ඉඩ ලබාගත හැකි ය.</p><p>C - සේවාදායකයාගේ අන්තර් ක්‍රියාකාරිත්වයෙන් තොරව මූලාකෘති (prototyping) ආකෘතිය ක්‍රියාවෙහි යෙදවිය හැකි ය.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "A සහ C පමණි"],
            correctAnswer: 1,
            relatedNote: "note-7-3-0",
          },
          {
            id: "pq-2022-p1-26",
            questionNumber: 26,
            content: "<p>කාර්යබද්ධ නොවන (non-functional) අවශ්‍යතාවක් සඳහා උදාහරණයක් වන්නේ පහත සඳහන් කවරක් ද?</p>",
            options: ["විද්‍යුත් තැපැල් පද්ධතිය පරිශීලකයින්ට ගොනු ඇමිණීමට ඉඩ ලබාදිය යුතු ය.", "වෙබ් අඩවියේ සෑම පිටුවක්ම තත්පර 4 ක් ඇතුළත පූරණය (load) විය යුතු ය.", "ඊ-වාණිජ්‍ය වෙබ් අඩවියේ පරිපාලකට, ගනුදෙනුකරුවන්ගේ ලැයිස්තුවක් බැලීමට හැකි විය යුතු ය.", "මාර්ගගත බැංකු පද්ධතිය භාවිත කරන්නෙකුට අවසන් ගනුදෙනු බැලීමට හැකි විය යුතු ය.", "ATM යන්ත්‍රය භාවිත කරන්නන්ට රිසිට්පතක් මුද්‍රණය කිරීමට ඉඩ ලබාදිය යුතු ය."],
            correctAnswer: 2,
            relatedNote: "note-7-6-0",
          },
          {
            id: "pq-2022-p1-27",
            questionNumber: 27,
            content: "<p>දත්ත ගැලීමේ ආකෘතිකරණය පිළිබඳ නීතිරීති අනුව පහත සඳහන් කුමන දත්ත ගැලීම් රූපසටහන (DFD) නිවැරදි වන්නේ ද? (සටහන: A – බාහිර භූතාර්ථයක්, B – ක්‍රියාවලියක්‚ C – දත්ත ගබඩාවක්)</p>",
            options: ["A -> 1.0 B -> C", "1.0 B -> A -> C", "A -> C -> 1.0 B", "1.0 B -> A; C -> 1.0 B", "A -> C"],
            correctAnswer: 4,
            relatedNote: "note-7-6-0",
          },
          {
            id: "pq-2022-p1-28",
            questionNumber: 28,
            content: "<p>මෘදුකාංග පරීක්ෂාව සම්බන්ධයෙන් පහත සඳහන් ප්‍රකාශ අතුරෙන් නිවැරදි වන්නේ කුමක් ද?</p>",
            options: ["ඒකාබද්ධ (integration) පරීක්ෂාව සාමාන්‍යයෙන් ඒකක (unit) පරීක්ෂාවට පෙර සිදු කෙරේ.", "කාලමංජුසා (black-box) පරීක්ෂාවේ ශිල්පීය ක්‍රම සාමාන්‍යයෙන් ප්‍රතිග්‍රහණ (acceptance) පරීක්ෂාවේදී භාවිත වේ.", "ශ්වේත මංජුසා (white-box) පරීක්ෂාවේ දී මෘදුකාංගයක හැසිරීම, පද්ධතියට ලබා දෙන ආදාන මත පමණක් පදනම්ව පරීක්ෂා කෙරේ.", "ඒකක පරීක්ෂාවේදී සම්පූර්ණ පද්ධතියේ ක්‍රියාකාරිත්වය, සමස්තයක් ලෙස පරීක්ෂා කෙරේ.", "පද්ධති (system) පරීක්ෂාව සාමාන්‍යයෙන් සේවාදායක ප්‍රතිග්‍රහණ (user acceptance) පරීක්ෂාවට පසුව සිදු කෙරේ."],
            correctAnswer: 2,
            relatedNote: "note-7-8-0",
          },
          {
            id: "pq-2022-p1-29",
            questionNumber: 29,
            content: "<p>...ශිෂ්‍ය (Student) සහ විෂය (Subject) භූතාර්ථ අතර සම්බන්ධතාව නිවැරදිව නිරූපණය කිරීම සඳහා පහත සඳහන් කුමන භූතාර්ථ සම්බන්ධතා රූපසටහන (ER diagram) වඩාත් සුදුසු වේ ද?</p>",
            options: ["Student (1) -- (studies) -- (1) Subject", "Student (1) -- (studies) -- (m) Subject", "Student (m) -- (subject) -- (1) Study", "Student (n) -- (subject) -- (m) Study", "Student (n) -- (studies) -- (m) Subject"],
            correctAnswer: 5,
            relatedNote: "note-8-2-0",
          },
          {
            id: "pq-2022-p1-30",
            questionNumber: 30,
            content: "<p>Order සහ Order_Product වගු සඳහා වඩාත් සුදුසු ප්‍රාථමික යතුරු පිළිවෙළින් දැක්වෙන්නේ පහත කවරක ද?</p>",
            options: ["Order: CusId, Order_Product: OrderId", "Order: OrderId, Order_Product: OrderId", "Order: OrderId, Order_Product: OrderId + ProdId", "Order: CusId + SellerId, Order_Product: ProdId", "Order: OrderId + CusId, Order_Product: OrderId"],
            correctAnswer: 3,
            relatedNote: "note-8-3-0",
          },
          {
            id: "pq-2022-p1-31",
            questionNumber: 31,
            content: `<p>පහත SQL ප්‍රකාශය ක්‍රියාත්මක කිරීමෙන් පසු ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>SELECT Customer.Fname, Customer.Lname, Order.OrderId FROM Customer INNER JOIN \`Order\` ON Customer.CusId = Order.CusId WHERE Customer.Location="Galle";</code></pre>`,
            options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
            correctAnswer: 5,
            relatedNote: "note-8-6-0",
          },
          {
            id: "pq-2022-p1-32",
            questionNumber: 32,
            content: "<p>Order වගුව සැලකීමේදී පහත සඳහන් කුමක් නිවැරදි ද?</p>",
            options: ["CusId උපලක්ෂණය (attribute) මගින් වගුවේ එක් එක් උපලැකියාන (tuple) අනන්‍යව හඳුනාගනී.", "වගුව එහි ප්‍රථම ප්‍රමත අවස්ථාවේ (First Normal Form-1NF) පවතී.", "වගුව එහි දෙවන ප්‍රමත අවස්ථාවේ (Second Normal Form-2NF) පවතී.", "එක් එක් පාරිභෝගිකයාගේ ඇණවුම් හසුරුවනු ලබන්නේ අනන්‍ය විකුණුම්කරුවෙකු විසිනි.", "වගුව සංයුක්ත ප්‍රාථමික යතුරකින් (composite primary key) සමන්විත වේ."],
            correctAnswer: 2,
            relatedNote: "note-8-7-0",
          },
          {
            id: "pq-2022-p1-33",
            questionNumber: 33,
            content: "<p>ප්‍රමතකරණය (normalization) සංකල්පය සම්බන්ධයෙන් පහත සඳහන් කුමන ප්‍රකාශ/ය නිවැරදි ද?</p><p>A - පළමු ප්‍රමත අවස්ථාවේදී (1NF), වගුව තුළ ඇති පරමාණුක උපලක්ෂණ (atomic attributes) ඉවත් කරනු ලැබේ.</p><p>B - දෙවන ප්‍රමත අවස්ථාවේදී (2NF), ප්‍රාථමික යතුර (primary key) මත උපලක්ෂණවල ආංශික පරායත්තතාව (partial dependency) ඉවත් කරනු ලැබේ.</p><p>C - තෙවන ප්‍රමත අවස්ථාවේදී (3NF), උපලක්ෂණවල සංක්‍රාන්ති පරායත්තතාව (transitive dependency) ඉවත් කරනු ලැබේ.</p>",
            options: ["B පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 4,
            relatedNote: "note-8-7-0",
          },
          {
            id: "pq-2022-p1-34",
            questionNumber: 34,
            content: "<p>භූතාර්ථ සම්බන්ධතා ආකෘතිකරණය (ER Modelling) සම්බන්ධයෙන් පහත සඳහන් කුමන ප්‍රකාශ/ය නිවැරදි ද?</p><p>A - දුර්වල භූතාර්ථයක් (weak entity) තවත් භූතාර්ථයක් මත රඳා පවතී.</p><p>B - ව්‍යුත්පන්න කරන ලද උපලක්ෂණයක් (derived attribute) වගුවක් තුළදී, උපලක්ෂණයක් ලෙස නිරූපණය වේ.</p><p>C - භූතාර්ථයකට, එකම වේලාවේදී බහු-අගය (multi-value) උපලක්ෂණයක් සහ සංයුක්ත (composite) උපලක්ෂණයක් අඩංගු විය හැකි ය.</p>",
            options: ["A පමණි", "B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 3,
            relatedNote: "note-8-2-0",
          },
          {
            id: "pq-2022-p1-35",
            questionNumber: 35,
            content: "<p>පහත භූතාර්ථ සම්බන්ධතා රූපසටහන (ER diagram) මගින් සිසුන් පුස්තකාලයකින් පොත් ලබාගන්නා සංසිද්ධියක් නිරූපණය කරයි...</p>",
            options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
            correctAnswer: 4,
            relatedNote: "note-8-4-0",
          },
          {
            id: "pq-2022-p1-36",
            questionNumber: 36,
            content: "<p>දී ඇති ගැලීම් සටහනින් ප්‍රකාශිත ඇල්ගොරිතමය (algorithm) සම්බන්ධයෙන් පහත සඳහන් කුමන ප්‍රකාශ/ය නිවැරදි ද?</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි"],
            correctAnswer: 3,
            relatedNote: "note-9-3-0",
          },
          {
            id: "pq-2022-p1-37",
            questionNumber: 37,
            content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ආදානය 25 වූ විට, ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>x = int(input())\nx = (x % (x - 21)) ** 3\nprint(x)</code></pre>`,
            options: ["0", "1", "3", "12", "25"],
            correctAnswer: 2,
            relatedNote: "note-9-7-0",
          },
          {
            id: "pq-2022-p1-38",
            questionNumber: 38,
            content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේද?</p><pre><code>def fun(para1, para2):\n  x=foo(para2, para1)\n  return x\ndef foo(para3, para4):\n  return para3 - para4\nresult=fun(2,4)\nprint("Result is " + str(result))</code></pre>`,
            options: ["Result is 0", "Result is 2", "Result is -2", "Result is (2, 4)", "Result is +2"],
            correctAnswer: 2,
            relatedNote: "note-9-9-0",
          },
          {
            id: "pq-2022-p1-39",
            questionNumber: 39,
            content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේද?</p><pre><code>def foo(name, age=18, address="Kandy"):\n  print(name, address, age)\nfoo("Nimal", 25, "Colombo")</code></pre>`,
            options: ["Nimal Colombo 25", "Nimal, Colombo, 25", "Nimal, Kandy, 18", "Nimal Kandy 18", "Nimal 18 Kandy"],
            correctAnswer: 1,
            relatedNote: "note-9-9-0",
          },
          {
            id: "pq-2022-p1-40",
            questionNumber: 40,
            content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේද?</p><pre><code>numbers=[10, 20, 30, 40, 50]\nnumbers.pop(1)\nnumbers.append(60)\nnumbers.pop(2)\nprint(numbers)</code></pre>`,
            options: ["[10, 30, 50, 60]", "[10, 30, 40, 60]", "[10, 20, 40, 60]", "[10, 20, 30, 60]", "[10, 40, 50, 60]"],
            correctAnswer: 2,
            relatedNote: "note-9-10-0",
          },
          {
            id: "pq-2022-p1-41",
            questionNumber: 41,
            content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේද?</p><pre><code>val = 9\nfor i in range(5):\n  for j in range(2, 3, 1):\n    val += 1\n    if (val % 2) == 0:\n      continue\n    val += 2\n  else:\n    val += 2\nprint(val)</code></pre>`,
            options: ["18", "24", "29", "38", "39"],
            correctAnswer: 3,
            relatedNote: "note-9-8-0",
          },
          {
            id: "pq-2022-p1-42",
            questionNumber: 42,
            content: "<p>පයිතන් ශ්‍රිත සම්බන්ධයෙන් පහත සඳහන් කුමක් නිවැරදි වන්නේ ද?</p><p>A - පයිතන් ශ්‍රිතයකට අගයන් සමූහයක් ඇති දත්ත ව්‍යූහයක් (data structure) ප්‍රත්‍යාගමනය (return) කළ හැකි ය.</p><p>B - පයිතන් ශ්‍රිතයක්, එයට කිසිදු පරාමිති යැවීමකින් තොරව භාවිත කළ හැකි ය.</p><p>C - පයිතන් ශ්‍රිතයකට පරාමිතීන්, අගයක් (value) හෝ යොමුවක් (reference) හෝ ලෙස යැවිය හැකි ය.</p>",
            options: ["B පමණි", "C පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 5,
            relatedNote: "note-9-9-0",
          },
          {
            id: "pq-2022-p1-43",
            questionNumber: 43,
            content: "<p>පාඨයක ඇති වචනයක් දිස්වෙන ආකාරය වෙනස් කිරීම සඳහා පහත කුමන HTML උසුලන භාවිත කළ හැකි ද?</p>",
            options: ["<i>, <em>, <li>, <br>", "<b>, <i>, <em>, <h1>", "<b>, <em>, <sup>, <li>", "<i>, <u>, <br>, <sup>", "<u>, <i>, <ol>, <b>"],
            correctAnswer: 2,
            relatedNote: "note-10-3-0",
          },
          {
            id: "pq-2022-p1-44",
            questionNumber: 44,
            content: `<p>පහත දැක්වෙන HTML කේත ඛණ්ඩයේ ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>&lt;dl&gt;\n  &lt;dt&gt; Vegetable &lt;/dt&gt;\n  &lt;dd&gt; Potato &lt;/dd&gt;\n  &lt;dt&gt; Fruit &lt;/dt&gt;\n  &lt;dd&gt; Orange &lt;/dd&gt;\n&lt;/dl&gt;</code></pre>`,
            options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
            correctAnswer: 4,
            relatedNote: "note-10-3-0",
          },
          {
            id: "pq-2022-p1-45",
            questionNumber: 45,
            content: "<p>HTML සහ CSS සම්බන්ධයෙන් පහත කවර ප්‍රකාශ/ය නිවැරදි ද?</p><p>A - HTML අංග (elements) තිරයක දිස් කළ යුතු ආකාරය CSS භාවිතයෙන් විස්තර කළ හැකි ය.</p><p>B - HTML පිටු කිහිපයක විලාසය (style) අර්ථදැක්වීමට බාහිර (external) CSS භාවිත කළ හැකි ය.</p><p>C - එක් HTML අංගයකට (element) විලාසයක් යෙදීමට පේළිගත (inline) CSS භාවිත කළ හැකි ය.</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 5,
            relatedNote: "note-10-5-0",
          },
          {
            id: "pq-2022-p1-46",
            questionNumber: 46,
            content: "<p>ජාතික අධ්‍යාපන ආයතනයේ වෙබ් අඩවියට අධිසම්බන්ධකයක් (hyperlink) නිර්මාණය කිරීමට යොදාගත හැකි HTML කේත පේළිය පහත කවරක් ද? (URL: http://nie.lk)</p>",
            options: ['<a src=http://nie.lk>National Institute of Education</a>', '<a href="http://nie.lk">National Institute of Education</a>', '<link href="http://nie.lk">National Institute of Education</link>', '<a>http://nie.lk</a>', '<a name="http://nie.lk">National Institute of Education</a>'],
            correctAnswer: 2,
            relatedNote: "note-10-4-0",
          },
          {
            id: "pq-2022-p1-47",
            questionNumber: 47,
            content: "<p>PHP හි අරාවක් (array) ගොඩනැගීමට පහත කවරක් භාවිත කළ හැකි ද?</p><p>A - $city[] = array(\"Colombo\");</p><p>B - $city[] = \"Colombo\";</p><p>C - $city = array(\"Colombo\");</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "B සහ C පමණි"],
            correctAnswer: 5,
            relatedNote: "note-10-7-0",
          },
          {
            id: "pq-2022-p1-48",
            questionNumber: 48,
            content: `<p>MySQLi ක්‍රියාපටිපාටි ක්‍රමය (procedural method) භාවිත කරමින් Employees ...</p><pre><code>&lt;?php\n...\n$sql = "CREATE DATABASE A ";\nif (mysqli_query( B , C )) {\n...</code></pre>`,
            options: ["$sql, $conn, $Employees", "$conn, $sql, Employees", "$Employees, $conn, $sql", "Employees, $conn, $sql", "Employees, $sql, $conn"],
            correctAnswer: 1,
            relatedNote: "note-10-7-0",
          },
          {
            id: "pq-2022-p1-49",
            questionNumber: 49,
            content: "<p>පහත කවර ප්‍රකාශ/ය නිවැරදි වේ ද?</p><p>A - දැනට පවතින ක්ෂුද්‍ර සකසනවල (microprocessors) සීමිත හැකියාවන් මඟහරවා ගැනීමට ක්වොන්ටම් පරිගණනය (quantum computing) විකල්පයක් විය හැකි ය.</p><p>B - සංකීර්ණ ගැටලු විසඳීම සඳහා නව පරිගණන ආකෘති ගොඩනැගීමට කුහුඹු ජනපදවල (ant colony) චර්යා වැනි ස්වාභාවික සංසිද්ධි භාවිත කළ හැකි ය.</p><p>C - විශේෂඥ පද්ධතියක (expert system) ඇති අනුමාන එන්ජිම (inference engine) තම තීරණ ගැනීම සඳහා දැනුම් පාදකයක (knowledge base) ඇති කරුණු (facts) භාවිත කරයි.</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 5,
            relatedNote: "note-13-3-0",
          },
          {
            id: "pq-2022-p1-50",
            questionNumber: 50,
            content: "<p>පහත සඳහන් කුමන ප්‍රකාශ/ය නිවැරදි ද?</p><p>A - e-වාණිජ්‍ය (e-commerce), ගැනුම්කරුවන් සහ විකුණුම්කරුවන් අතර භෞතික අන්තර්ක්‍රියා අවම කිරීමට දිරිමත් කරයි.</p><p>B - මාර්ගගත ගෙවීමක් අතරතුර ණය පත (credit card) හිමිකරුගේ ජංගම දූරකථනයට එක්වරක් පමණක් භාවිත කළ හැකි මුරපදයක් (One Time Password-OTP) යැවීමේ ප්‍රධාන අරමුණ වන්නේ කාඩ්පත හිමිකරු දැනට සිටින ස්ථානය හඳුනාගැනීමයි.</p><p>C - Bitcoin යනු ප්‍රමුඛ අතථ්‍ය (virtual) මුදල් ඒකකයකි.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "B සහ C පමණි"],
            correctAnswer: 4,
            relatedNote: "note-12-1-0",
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
              content: `<p>පහත සඳහන් HTML කේත ඛණ්ඩය වෙබ් අතරික්සුවක් (web browser) මගින් විදැහු (render) විට අපේක්ෂිත ප්‍රතිදානය අඳින්න.</p><pre><code>&lt;html&gt;\n&lt;body&gt;\n&lt;table border=1&gt;\n&lt;tr&gt; &lt;th&gt;Designation&lt;/th&gt; &lt;th&gt; Contact Telephone Numbers &lt;/th&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td rowspan=2&gt; Principal&lt;/td&gt; &lt;td&gt; 061-2223211 &lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td&gt; 067-5557772&lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td&gt; Vice Principal&lt;/td&gt; &lt;td&gt; 061-5557771 &lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td colspan=2&gt; Common Phone Number: 019-2233445&lt;/td&gt; &lt;/tr&gt;\n&lt;/table&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>`,
              totalMarks: 2,
              relatedNote: "note-10-3-0",
              markingScheme: [
                {id: "m-2022-p2-1a-r1", description: "Row 1 (Header)", marks: 0.5},
                {id: "m-2022-p2-1a-r2", description: "Row 2 (Principal)", marks: 0.5},
                {id: "m-2022-p2-1a-r3", description: "Row 3 (Vice Principal)", marks: 0.5},
                {id: "m-2022-p2-1a-r4", description: "Row 4 (Common Number)", marks: 0.5}
              ]
            },
            {
              id: "pq-2022-p2-1b",
              questionNumber: "1(b)",
              content: `<p>අභ්‍යන්තර (internal) CSS සමග සමූහ වරක (group selectors) යොදාගනිමින් පහත සඳහන් HTML කේතය නැවත ලියන්න.</p><pre><code>&lt;html&gt;\n&lt;head&gt; &lt;title&gt;Cascading Style Sheets&lt;/title&gt; &lt;/head&gt;\n&lt;body&gt;\n&lt;h1 style="color:blue;text-align:center"&gt; Introduction to Cascading Style Sheets&lt;/h1&gt;\n&lt;h2 style="color:blue"&gt; CSS can be applied to html documents in three different ways.&lt;/h2&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>`,
              totalMarks: 2,
              relatedNote: "note-10-5-0",
              markingScheme: [
                {id: "m-2022-p2-1b-A", description: "Grouping selector 'h1, h2 {color:blue;}'", marks: 0.5},
                {id: "m-2022-p2-1b-B", description: "Selector for h1 'h1 {text-align:center;}'", marks: 0.5},
                {id: "m-2022-p2-1b-C", description: "Correctly using <h1> tag", marks: 0.5},
                {id: "m-2022-p2-1b-D", description: "Correctly using <h2> tag", marks: 0.5},
                {id: "m-2022-p2-1b-note", description: "<style> tag inside <head>", marks: 0, notes: "Marks for A or B depend on being inside <style> and <head> tags."}
              ]
            },
            {
              id: "pq-2022-p2-1c",
              questionNumber: "1(c)",
              content: `<p>වෙබ් අතරික්සුවක් මගින් විදැහු (render) රූපය 1 හි දැක්වෙන HTML ආකෘති පත්‍රය (form) සලකන්න... අදාළ HTML කේතය (අසම්පූර්ණ) පහත දැක්වේ. රූපය 1 හි දැක්වෙන ප්‍රතිදානය ලබාගැනීමට හැකිවන පරිදි එහි ඇති හිස්තැන් සම්පූර්ණ කරන්න.</p><pre><code>&lt;html&gt;...\n&lt;form action="process.php" method="post"&gt;\n...\n&lt;/form&gt;...&lt;/html&gt;</code></pre>`,
              totalMarks: 4,
              relatedNote: "note-10-7-0",
               markingScheme: [
                { id: "m-2022-p2-1c-A", description: 'action="process.php" method="post"', marks: 0.5 },
                { id: "m-2022-p2-1c-B", description: '<input type="text" name="name">', marks: 0.5 },
                { id: "m-2022-p2-1c-C", description: "Three correct checkbox input tags", marks: 1 },
                { id: "m-2022-p2-1c-D", description: 'type="radio"', marks: 0.5 },
                { id: "m-2022-p2-1c-E", description: "attribute 'checked'", marks: 0.5 },
                { id: "m-2022-p2-1c-F", description: '<select name="Center">', marks: 0.5 },
                { id: "m-2022-p2-1c-G", description: "Three correct option tags", marks: 0.5 }
              ]
            },
            {
              id: "pq-2022-p2-1d",
              questionNumber: "1(d)",
              content: `<p>ඉහත (c) කොටසේ සඳහන් ආකෘති පත්‍රය යොමු (submit) කිරීමෙන් අනතුරුව process.php උපදේශාවලිය (script) ක්‍රියාත්මක කෙරේ. ... PHP කේත ඛණ්ඩය (process.php) සම්පූර්ණ කරන්න.</p><pre><code>&lt;?php\nif ($_SERVER["REQUEST_METHOD"] == "POST") {\n$name = $__________["__________"];\n...\n?&gt;</code></pre>`,
              totalMarks: 2,
              relatedNote: "note-10-7-0",
               markingScheme: [
                { id: "m-2022-p2-1d-A", description: '$name = $_POST["name"]; $medium = $_POST["language"]; $center = $_POST["Center"];', marks: 1 },
                { id: "m-2022-p2-1d-B", description: 'echo $name; echo "<br>"; echo $medium; echo "<br>"; echo $center; echo "<br>";', marks: 1 }
              ]
            },
            {
              id: "pq-2022-p2-2a",
              questionNumber: "2(a)",
              content: `<p>දී ඇති ලැයිස්තුවෙන් වඩාත් සුදුසු අයිතම තෝරා පහත ප්‍රකාශවල හිස්තැන් පුරවන්න...<br/>(i) සිසුන් කණ්ඩායම _______________ මඟ නොහැරියේ නම් ඔවුන් දැනට පවතින පුස්තකාල පද්ධතිය පිළිබඳව ආරම්භයේදීම දැනුවත්වනවා ඇත.</p>`,
              totalMarks: 3,
              relatedNote: "note-7-5-0",
              markingScheme: [
                  {id: "m-2022-p2-2a-i", description: "(i) මූලික විමර්ශනය", marks: 1},
                  {id: "m-2022-p2-2a-ii", description: "(ii) ආර්ථික ශක්‍යතාව", marks: 1},
                  {id: "m-2022-p2-2a-iii", description: "(iii) මෙහෙයුම් ශක්‍යතාව", marks: 1}
              ]
            },
            {
              id: "pq-2022-p2-2b",
              questionNumber: "2(b)",
              content: `<p>පහත දී ඇති ලේබල කරන ලද දත්ත ගැලීමේ සටහන (DFD) ගෘහ භාණ්ඩ සාප්පුවක මිලදී ගැනීමේ ක්‍රියාකාරකම් නිරූපණය කරයි...<br/>(i) P, R සහ S සඳහා වඩාත් සුදුසු අයිතම පහත දී ඇති ලැයිස්තුවෙන් තෝරා ලියන්න. ලැයිස්තුව: {වාර්තා ජනනය කිරීම, ඉන්වෙන්ටරිය, ...}</p>`,
              totalMarks: 5,
              relatedNote: "note-7-6-0",
               markingScheme: [
                  {id: "m-2022-p2-2b-i", description: "P: ගනුදෙනුකරු, Q: ගෙවීම් ලදුපතේ පිටපත, R: අයිතම විස්තර, S: වාර්තා ජනනය කිරීම", marks: 4},
                  {id: "m-2022-p2-2b-ii", description: "Processes - 4, External Entities - 2, Data Stores - 2", marks: 1}
              ]
            },
             {
              id: "pq-2022-p2-3a",
              questionNumber: "3(a)",
              content: "<p>වෘත්තයක වර්ගඵලය ගණනය කිරීමට සහ ප්‍රතිදානය කිරීම සඳහා වූ ඇල්ගොරිතමයක් වෙනුවෙන් ගැලීම් සටහනක් ඇඳීමට අවශ්‍ය වේ...</p>",
              totalMarks: 2,
              relatedNote: "note-9-3-0",
              markingScheme: [
                  {id: "m-2022-p2-3a-i", description: "Input radius", marks: 0.5},
                  {id: "m-2022-p2-3a-ii", description: "Decision: radius > 0?", marks: 0.5},
                  {id: "m-2022-p2-3a-iii", description: "Process: area = 3.14 * radius * radius", marks: 0.5},
                  {id: "m-2022-p2-3a-iv", description: "Output area", marks: 0.5}
              ]
            },
            {
              id: "pq-2022-p2-3b",
              questionNumber: "3(b)",
              content: `<p>පහත පයිතන් කේතයේ ප්‍රතිදානය කුමක් ද?</p><pre><code>S = "Advanced level"\nS1 = ""\nfor c in S:\n  if c in ("a", "e", "i", "o", "u"):\n    pass\n  else:\n    S1 = S1 + c\nprint(S1)</code></pre>`,
              totalMarks: 2,
              relatedNote: "note-9-8-0",
              markingScheme: [
                  {id: "m-2022-p2-3b-i", description: "Correct output: Advncd lvel", marks: 2}
              ]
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
              content: "<p>ආදාන P, Q හා R සහ ප්‍රතිදානය Z වන පහත රූපයේ දී ඇති තර්කන පරිපථය සලකන්න.<br/><img src='https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F331b1424-6338-4e31-8f5b-117282b82ce?alt=media&token=14b2d56a-1ca0-410a-85d8-c700e340e4f8' alt='Logic circuit for 5a' width='500'/><br/>(i) ඉහත පරිපථය සඳහා සම්පූර්ණ සත්‍යතා වගුව අඳින්න.<br/>(ii) ඉහත පරිපථයට අදාළ කානෝ සිතියම පහත ආකෘතිය පරිදි සම්පූර්ණ කරන්න.<br/>(iii) Z ප්‍රතිදානය සඳහා ගුණිතවල එකතුවෙහි (sum-of-products) වඩාත් සරලතම ප්‍රකාශය කානෝ සිතියම භාවිතයෙන් ව්‍යුත්පන්න කරන්න...</p>",
              totalMarks: 7,
              relatedNote: "note-4-2-0",
               markingScheme: [
                { id: "m-2022-p2-5a-i", description: "Correct Truth Table (8 rows)", marks: 3 },
                { id: "m-2022-p2-5a-ii", description: "Correct Karnaugh Map", marks: 2 },
                { id: "m-2022-p2-5a-iii", description: "Simplified SOP Expression: Z = P'Q + P'R + QR", marks: 2, notes: "1.5 for loops, 0.5 for final expression" }
              ]
            },
            {
              id: "pq-2022-p2-6a",
              questionNumber: "6(a)",
              content: "<p>දත්ත ගුප්ත කේතනය සම්බන්ධව පහත දී ඇති ඡේදයේ P සිට U දක්වා ලේබල කර ඇති හිස්තැන්වලට ආදේශ කළ හැකි වඩාත් සුදුසු පද ලියා දක්වන්න. සමමිතික යතුරු කේතනය (symmetric key encryption) සහ අසමමිතික යතුරු කේතනය (asymmetric key encryption) වශයෙන් නම් කරන ලද ගුප්ත කේතන ශිල්පීය ක්‍රම (encryption techniques) දෙකක් පවතී...</p>",
              totalMarks: 3,
              relatedNote: "note-6-11-0",
              markingScheme: [
                { id: "m-2022-p2-6a-P", description: "P: සමමිතික", marks: 0.5 },
                { id: "m-2022-p2-6a-Q", description: "Q: පොදු / එකම", marks: 0.5 },
                { id: "m-2022-p2-6a-R", description: "R: අසමමිතික", marks: 0.5 },
                { id: "m-2022-p2-6a-S", description: "S: පොදු", marks: 0.5 },
                { id: "m-2022-p2-6a-T", description: "T: පෞද්ගලික", marks: 0.5 },
                { id: "m-2022-p2-6a-U", description: "U: කේතික පෙළ", marks: 0.5 }
              ]
            },
            {
              id: "pq-2022-p2-6b",
              questionNumber: "6(b)",
              content: "<p>තම දෙපාර්තමේන්තු හතර අතර බෙදාහැරීම සඳහා ABC ආයතනය වෙත 192.248.154.0/25 IP ලිපින කාණ්ඩය ලැබී ඇති බව සලකන්න... (i) දී ඇති ලිපින කාණ්ඩයේ පළමු යොමුව (address) සහ අවසාන යොමුව ලියන්න.</p>",
              totalMarks: 7,
              relatedNote: "note-6-7-0",
              markingScheme: [
                {id: "m-2022-p2-6b-i", description: "First and Last address: 192.248.154.0 and 192.248.154.127", marks: 1},
                {id: "m-2022-p2-6b-ii", description: "Subnet mask: 255.255.255.128", marks: 1},
                {id: "m-2022-p2-6b-iii", description: "Required host bits: 2", marks: 1},
                {id: "m-2022-p2-6b-iv", description: "Correctly filled table for 4 subnets", marks: 4}
              ]
            },
             {
              id: "pq-2022-p2-7a",
              questionNumber: "7(a)",
              content: "<p>හරිතාගාරයක ඇති පැළයකට ජලය යෙදිය හැකි IoT ඇටවුමක් රූපය 1 හි දැක්වේ... (i) A, B සහ C ලෙස නම් කර ඇති IoT සංරචක, සන්දර්භයේ විස්තර කර ඇති සංරචක හා ගළපන්න.</p>",
              totalMarks: 7,
              relatedNote: "note-11-2-0",
              markingScheme: [
                {id: "m-2022-p2-7a-i", description: "A: Controller, B: Microcontroller/Arduino, C: Sensor", marks: 3},
                {id: "m-2022-p2-7a-ii", description: "X: M_L < 8, Y: Open tap, Z: Close tap", marks: 3},
                {id: "m-2022-p2-7a-iii", description: "LDR senses brightness/light intensity", marks: 1}
              ]
            },
            {
              id: "pq-2022-p2-8a-i",
              questionNumber: "8(a)(i)",
              content: `<p>ආදානය ලෙස 1002 ලබා දුන් විට පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>A = int(input("Enter a number:"))\nB = 0\nwhile(A > 0):\n  C = A % 10\n  B = B + C\n  A = A // 10\nprint(B)</code></pre>`,
              totalMarks: 4,
              relatedNote: "note-9-8-0",
              markingScheme: [
                  {id: "m-2022-p2-8a-i", description: "Output: 3", marks: 2},
                  {id: "m-2022-p2-8a-ii", description: "Modification: B = B * 10 + C", marks: 2}
              ]
            },
            {
              id: "pq-2022-p2-8b",
              questionNumber: "8(b)",
              content: "<p>ඔබගේ පන්තියේ සාදයක් පැවැත්වෙන බවත්, ... Party() නම් වූ Python ශ්‍රිතයක් ලියා දක්වන්න.</p>",
              totalMarks: 5,
              relatedNote: "note-9-9-0",
               markingScheme: [
                { id: "m-2022-p2-8b-def", description: "def Party(studentName, foodItem):", marks: 1 },
                { id: "m-2022-p2-8b-first", description: "Check first letter", marks: 1 },
                { id: "m-2022-p2-8b-last", description: "Check last letter", marks: 1 },
                { id: "m-2022-p2-8b-logic", description: "Correct logic", marks: 1 },
                { id: "m-2022-p2-8b-return", description: "Correct return/print statement", marks: 1 }
              ]
            },
            {
              id: "pq-2022-p2-8c",
              questionNumber: "8(c)",
              content: "<p>දෙන ලද ධන නිඛිලයක ක්‍රමාරෝපිතය (factorial) ගණනය කිරීමට ඇඳ ඇති පහත දැක්වෙන ගැලීම් සටහනේ A සිට H දක්වා ඇති ලේබල සඳහා වඩාත්ම ගැළපෙන ප්‍රකාශන ලියා දක්වන්න.</p>",
              totalMarks: 6,
              relatedNote: "note-9-3-0",
              markingScheme: [
                  {id: "m-2022-p2-8c-A", description: "A: Start / Begin", marks: 0.5},
                  {id: "m-2022-p2-8c-B", description: "B: Read / Input / Get n", marks: 0.5},
                  {id: "m-2022-p2-8c-C", description: "C: i=1, fac=1", marks: 1}
              ]
            },
             {
              id: "pq-2022-p2-9a",
              questionNumber: "9(a)",
              content: "<p>පහත සන්දර්භය සඳහා භූතාර්ථ සම්බන්ධතා (ER) සටහන අඳින්න. ශිෂ්‍යයෙක් විෂයන් සඳහා ලියාපදිංචි වීමට පහත සඳහන් දත්ත භාවිත කරයි...</p>",
              totalMarks: 8,
              relatedNote: "note-8-2-0",
              markingScheme: [
                {id: "m-2022-p2-9a-entities", description: "Correct entities", marks: 3},
                {id: "m-2022-p2-9a-relations", description: "Correct relationships and cardinality", marks: 3},
                {id: "m-2022-p2-9a-attributes", description: "Correct attributes (special attributes get 2 marks)", marks: 2}
              ]
            },
            {
              id: "pq-2022-p2-9b-i",
              questionNumber: "9(b)(i)",
              content: `<p>(i), (ii), (iii), (iv) සහ (v) යන කොටස්වලට පිළිතුරු ලබාදීමට පහත සඳහන් Employee (සේවක) සහ Assign_Project (ව්‍යාපෘති අනියුක්තයන්) යන ප්‍රමතකරණය නොවූ (denormalized) වගු භාවිත කරන්න.<br/>පහත SQL ප්‍රකාශයේ ප්‍රතිදානය ලියා දක්වන්න.<br/><pre><code>SELECT Employee.FullName, Employee.Salary FROM Employee, Assign_Project WHERE Assign_Project.EmployeeId = Employee.EmployeeId;</code></pre></p>`,
              totalMarks: 7,
              relatedNote: "note-8-6-0",
              markingScheme: [
                  {id: "m-2022-p2-9b-i", description: "Correct output for SQL query", marks: 1},
                  {id: "m-2022-p2-9b-ii", description: "Correct SQL query (SELECT/FROM + WHERE)", marks: 2},
                  {id: "m-2022-p2-9b-iii", description: "Normalization form of Assign_Project: 1NF", marks: 1},
                  {id: "m-2022-p2-9b-iv", description: "How to get to next normal form: Remove partial dependencies", marks: 1},
                  {id: "m-2022-p2-9b-v", description: "Example of update anomaly query", marks: 2}
              ]
            },
            {
              id: "pq-2022-p2-10a",
              questionNumber: "10(a)",
              content: "<p>පරිශීලකයෙක් පයිතන් නිබන්ධ අධ්‍යයනය සඳහා ඇයගේ තනි සකසනයකින් (single processor) යුත් පරිගණකයේ වෙබ් අතරික්සුවක් ආරම්භ කරයි... මෙහෙයුම් පද්ධතිය මගින් ‘O’ කාල සීමාවේදී, Pw සහ Pr ආශ්‍රිතව සිදුකරන වැදගත් කාර්ය මොනවා ද?</p>",
              totalMarks: 4,
              relatedNote: "note-5-3-0",
              markingScheme: [
                {id: "m-2022-p2-10a-pw", description: "Regarding Pw: Stop Pw / Store Pw's state in its PCB", marks: 2},
                {id: "m-2022-p2-10a-pr", description: "Regarding Pr: Start Pr / Assign a PCB for Pr", marks: 2}
              ]
            },
            {
              id: "pq-2022-p2-10c",
              questionNumber: "10(c)",
              content: "<p>0 සිට 64 K දක්වා වූ බිටු 16 ක දිගින් යුත් අථත්‍ය යොමු (virtual address) භාවිත කළ හැකි පරිගණකයක්... පිටු වගුව...</p>",
              totalMarks: 4,
              relatedNote: "note-5-4-0",
              markingScheme: [
                {id: "m-2022-p2-10c-yes", description: 'If answer is "Yes": 101 0000 0000 0011', marks: 4},
                {id: "m-2022-p2-10c-no", description: 'If answer is "No": OS selects a free frame and brings the required page from the hard disk', marks: 2}
              ]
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
              relatedNote: "note-2-4-0"
            },
            {
              id: "pq-2020-p1-2",
              questionNumber: 2,
              content: "<p>Which of the following hardware components will lose data when the power to a computer is switched off?</p><p>A - registers</p><p>B - cache memory</p><p>C - main memory</p><p>D - ROM</p><p>E - RAM</p><p>F - hard disk</p>",
              options: [ "A, B and C only", "A and C only", "A and B only", "A only", "All A, B, C, D, E, F" ],
              correctAnswer: 1,
              relatedNote: "note-2-4-0"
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
              relatedNote: "note-6-3-0"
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
              relatedNote: "note-2-4-0"
            },
            {
              id: "pq-2018-p1-13",
              questionNumber: 13,
              content: "<p>Consider the following computer memory types.</p><p>A - CMOS memory</p><p>B - cache memory</p><p>C - flash memory</p><p>D - hard disk</p><p>E - RAM</p><p>F - registers</p><p>Which of the above are volatile memory types?</p>",
              options: [ "A, C and D only", "A and D only", "A, E and F only", "B, E and F only", "All A, B, C" ],
              correctAnswer: 4,
              relatedNote: "note-2-4-0"
            },
            {
              id: "pq-2018-p1-39",
              questionNumber: 39,
              content: "<p>Consider the following data input devices:</p><p>A - On screen keyboard (virtual keyboard)</p><p>B - Bar code reader</p><p>C - Magnetic card reader</p><p>Which of the above devices can be used to input data more efficiently?</p>",
              options: [ "A only", "B only", "C only", "A and B only", "B and C only" ],
              correctAnswer: 5,
              relatedNote: "note-1-3-1"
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
              relatedNote: "note-2-3-0"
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
              relatedNote: "note-1-1-5"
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
              relatedNote: "note-1-1-2"
            }
          ]
        }
      }
    }
  ];
