
import type { Paper, StructuredQuestion } from "../../types";

export const paper2022_p2: Paper = {
    id: "past-paper-2022-p2",
    title: "A/L ICT Paper II - 2022",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2022,
    subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
    subjectCode: 20,
    time: {
        sinhala: "පැය තුනයි",
        tamil: "மூன்று மணித்தியாலம்",
        english: "Three hours"
    },
    content: {
      title: "Paper II",
      partA: {
        title: "Part A - ව්‍යුහගත රචනා",
        instructions: "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න.",
        questions: [
            {
                id: "pq-2022-p2-1a",
                questionNumber: "1(a)",
                content: `<p>(i) වෙබ් අතරික්සුවක (browser) පෙන්වන, දී ඇති HTML කේතයේ ප්‍රතිදානය පහත කොටුවේ අඳින්න.</p><pre><code>&lt;html&gt;\n&lt;body&gt;\n&lt;table border=1&gt;\n&lt;tr&gt; &lt;th&gt;Designation&lt;/th&gt; &lt;th&gt; Contact Telephone Numbers &lt;/th&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td rowspan=2&gt; Principal&lt;/td&gt; &lt;td&gt; 061-2223211 &lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td&gt; 067-5557772&lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td&gt; Vice Principal&lt;/td&gt; &lt;td&gt; 061-5557771 &lt;/td&gt; &lt;/tr&gt;\n&lt;tr&gt; &lt;td colspan=2&gt; Common Phone Number: 019-2233445&lt;/td&gt; &lt;/tr&gt;\n&lt;/table&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>`,
                totalMarks: 2,
                relatedNoteId: "note-10-3-0",
                markingScheme: [
                      {id: "m-2022-p2-1a-r1", description: "Correct Row 1 (Header with bold text)", marks: 0.5},
                      {id: "m-2022-p2-1a-r2", description: "Correct Row 2 (Principal with rowspan)", marks: 0.5},
                      {id: "m-2022-p2-1a-r3", description: "Correct Row 3 (Vice Principal)", marks: 0.5},
                      {id: "m-2022-p2-1a-r4", description: "Correct Row 4 (Common Number with colspan)", marks: 0.5}
                    ]
                  },
                  {
                    id: "pq-2022-p2-1b",
                    questionNumber: "1(b)",
                    content: `<p>අභ්‍යන්තර (internal) CSS සමග සමූහ වරක (group selectors) යොදාගනිමින් පහත සඳහන් HTML කේතය නැවත ලියන්න.</p><pre><code>&lt;html&gt;\n&lt;head&gt; &lt;title&gt;Cascading Style Sheets&lt;/title&gt; &lt;/head&gt;\n&lt;body&gt;\n&lt;h1 style="color:blue;text-align:center"&gt; Introduction to Cascading Style Sheets&lt;/h1&gt;\n&lt;h2 style="color:blue"&gt; CSS can be applied to html documents in three different ways.&lt;/h2&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>`,
                    totalMarks: 2,
                    relatedNoteId: "note-10-5-0",
                    markingScheme: [
                      {id: "m-2022-p2-1b-A", description: "Grouping selector 'h1, h2 {color:blue;}'", marks: 0.5, dependency: "<style> and <head> tags"},
                      {id: "m-2022-p2-1b-B", description: "Selector for h1 'h1 {text-align:center;}'", marks: 0.5, dependency: "<style> and <head> tags"},
                      {id: "m-2022-p2-1b-C", description: "Correctly using <h1> tag", marks: 0.5, dependency: "<body> tag"},
                      {id: "m-2022-p2-1b-D", description: "Correctly using <h2> tag", marks: 0.5, dependency: "<body> tag"}
                    ]
                  },
                  {
                    id: "pq-2022-p2-1c",
                    questionNumber: "1(c)",
                    content: `<p>වෙබ් අතරික්සුවක් මගින් විදැහු (render) රූපය 1 හි දැක්වෙන HTML ආකෘති පත්‍රය (form) සලකන්න... අදාළ HTML කේතය (අසම්පූර්ණ) පහත දැක්වේ. රූපය 1 හි දැක්වෙන ප්‍රතිදානය ලබාගැනීමට හැකිවන පරිදි එහි ඇති හිස්තැන් සම්පූර්ණ කරන්න.</p><pre><code>&lt;html&gt;...\n&lt;form action="process.php" method="post"&gt;\n...\n&lt;/form&gt;...&lt;/html&gt;</code></pre>`,
                    totalMarks: 4,
                    relatedNoteId: "note-10-7-0",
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
                    relatedNoteId: "note-10-7-0",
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
                    relatedNoteId: "note-7-5-0",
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
                    relatedNoteId: "note-7-6-0",
                     markingScheme: [
                        {id: "m-2022-p2-2b-i-P", description: "P: ගනුදෙනුකරු", marks: 1},
                        {id: "m-2022-p2-2b-i-Q", description: "Q: ගෙවීම් ලදුපතේ පිටපත / ගෙවීම් ලදුපත", marks: 1},
                        {id: "m-2022-p2-2b-i-R", description: "R: අයිතම විස්තර / ඉන්වෙන්ටරිය", marks: 1},
                        {id: "m-2022-p2-2b-i-S", description: "S: වාර්තා ජනනය කිරීම / වාර්තා ජනනය", marks: 1},
                        {id: "m-2022-p2-2b-ii", description: "Counts: Processes - 4, External Entities - 2, Data Stores - 2", marks: 1}
                    ]
                  },
                   {
                    id: "pq-2022-p2-3a",
                    questionNumber: "3(a)",
                    content: "<p>වෘත්තයක වර්ගඵලය ගණනය කිරීමට සහ ප්‍රතිදානය කිරීම සඳහා වූ ඇල්ගොරිතමයක් වෙනුවෙන් ගැලීම් සටහනක් ඇඳීමට අවශ්‍ය වේ...</p>",
                    totalMarks: 2,
                    relatedNoteId: "note-9-3-0",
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
                    relatedNoteId: "note-9-8-7",
                    markingScheme: [
                        {id: "m-2022-p2-3b-i", description: 'Correct output: "Advncd lvel"', marks: 2, notes: "Deduct 0.5 if output is shown with quotes."}
                    ]
                  }
        ]
      },
      partB: {
        title: "Part B - රචනා",
        instructions: "ඕනෑම ප්‍රශ්න හතරකට පමණක් පිළිතුරු සපයන්න.",
        questions: [
            {
                id: "pq-2022-p2-5a",
                questionNumber: "5(a)",
                content: "<p>ආදාන P, Q හා R සහ ප්‍රතිදානය Z වන පහත රූපයේ දී ඇති තර්කන පරිපථය සලකන්න.<br/><img src='https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F331b1424-6338-4e31-8f5b-117282b82ce?alt=media&token=14b2d56a-1ca0-410a-85d8-c700e340e4f8' alt='Logic circuit for 5a' width='500'/><br/>(i) ඉහත පරිපථය සඳහා සම්පූර්ණ සත්‍යතා වගුව අඳින්න.<br/>(ii) ඉහත පරිපථයට අදාළ කානෝ සිතියම පහත ආකෘතිය පරිදි සම්පූර්ණ කරන්න.<br/>(iii) Z ප්‍රතිදානය සඳහා ගුණිතවල එකතුවෙහි (sum-of-products) වඩාත් සරලතම ප්‍රකාශය කානෝ සිතියම භාවිතයෙන් ව්‍යුත්පන්න කරන්න...</p>",
                totalMarks: 7,
                relatedNoteId: "note-4-2-0",
                 markingScheme: [
                  { id: "m-2022-p2-5a-i", description: "Correct Truth Table (8 rows)", marks: 3, notes: "2.5 marks for 6 or 7 correct rows." },
                  { id: "m-2022-p2-5a-ii", description: "Correct Karnaugh Map", marks: 2, notes: "0.25 for each correct cell" },
                  { id: "m-2022-p2-5a-iii", description: "Simplified SOP Expression: Z = P'Q + P'R + QR", marks: 2, notes: "1.5 for correct loops in K-map, 0.5 for final expression." }
                ]
              },
              {
                id: "pq-2022-p2-6a",
                questionNumber: "6(a)",
                content: "<p>දත්ත ගුප්ත කේතනය සම්බන්ධව පහත දී ඇති ඡේදයේ P සිට U දක්වා ලේබල කර ඇති හිස්තැන්වලට ආදේශ කළ හැකි වඩාත් සුදුසු පද ලියා දක්වන්න. සමමිතික යතුරු කේතනය (symmetric key encryption) සහ අසමමිතික යතුරු කේතනය (asymmetric key encryption) වශයෙන් නම් කරන ලද ගුප්ත කේතන ශිල්පීය ක්‍රම (encryption techniques) දෙකක් පවතී...</p>",
                totalMarks: 3,
                relatedNoteId: "note-6-11-0",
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
                relatedNoteId: "note-6-7-0",
                markingScheme: [
                  {id: "m-2022-p2-6b-i", description: "First and Last address: 192.248.154.0 and 192.248.154.127", marks: 1},
                  {id: "m-2022-p2-6b-ii", description: "Subnet mask: 255.255.255.128", marks: 1},
                  {id: "m-2022-p2-6b-iii", description: "Required host bits: 2", marks: 1},
                  {id: "m-2022-p2-6b-iv", description: "Correctly filled table for 4 subnets", marks: 4, notes: "1 mark for each correct row (S001-S004)"}
                ]
              },
               {
                id: "pq-2022-p2-7a",
                questionNumber: "7(a)",
                content: "<p>හරිතාගාරයක ඇති පැළයකට ජලය යෙදිය හැකි IoT ඇටවුමක් රූපය 1 හි දැක්වේ... (i) A, B සහ C ලෙස නම් කර ඇති IoT සංරචක, සන්දර්භයේ විස්තර කර ඇති සංරචක හා ගළපන්න.</p>",
                totalMarks: 7,
                relatedNoteId: "note-11-2-0",
                markingScheme: [
                  {id: "m-2022-p2-7a-i-A", description: "A: පාලකය / Controller", marks: 1},
                  {id: "m-2022-p2-7a-i-B", description: "B: ක්ෂුද්‍ර පාලකය / ආඩියුනෝ පුවරුව", marks: 1},
                  {id: "m-2022-p2-7a-i-C", description: "C: සංවේදකය / Sensor", marks: 1},
                  {id: "m-2022-p2-7a-ii-X", description: "X: M_L < 8", marks: 1},
                  {id: "m-2022-p2-7a-ii-Y", description: "Y: කරාමය විවෘත කරන්න", marks: 1},
                  {id: "m-2022-p2-7a-ii-Z", description: "Z: කරාමය වසන්න", marks: 1},
                  {id: "m-2022-p2-7a-iii", description: "LDR senses brightness/light intensity", marks: 1}
                ]
              },
              {
                id: "pq-2022-p2-8a-i",
                questionNumber: "8(a)(i)",
                content: `<p>ආදානය ලෙස 1002 ලබා දුන් විට පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>A = int(input("Enter a number:"))\nB = 0\nwhile(A > 0):\n  C = A % 10\n  B = B + C\n  A = A // 10\nprint(B)</code></pre>`,
                totalMarks: 4,
                relatedNoteId: "note-9-8-7",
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
                relatedNoteId: "note-9-9-0",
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
                content: "<p>දෙන ලද ධන නිඛිලයක ක්‍රමාරෝපිතය (factorial) ගණනය කිරීමට ඇඳ ඇති පහත දැක්වෙන ගැලීම් සටහනේ A සිට H දක්වා ඇති ලේබල සඳහා වඩාත් ගැළපෙන ප්‍රකාශන ලියා දක්වන්න.</p>",
                totalMarks: 6,
                relatedNoteId: "note-9-3-0",
                markingScheme: [
                    {id: "m-2022-p2-8c-A", description: "A: Start / Begin", marks: 0.5},
                    {id: "m-2022-p2-8c-B", description: "B: Read / Input / Get n", marks: 0.5},
                    {id: "m-2022-p2-8c-C", description: "C: i=1, fac=1", marks: 1},
                    {id: "m-2022-p2-8c-D", description: "D: i <= n", marks: 1},
                    {id: "m-2022-p2-8c-E", description: "E: fac = fac * i", marks: 1},
                    {id: "m-2022-p2-8c-F", description: "F: i = i + 1", marks: 1},
                    {id: "m-2022-p2-8c-G", description: "G: Print / Output fac", marks: 0.5},
                    {id: "m-2022-p2-8c-H", description: "H: Stop / End", marks: 0.5}
                ]
              },
               {
                id: "pq-2022-p2-9a",
                questionNumber: "9(a)",
                content: "<p>පහත සන්දර්භය සඳහා භූතාර්ථ සම්බන්ධතා (ER) සටහන අඳින්න. ශිෂ්‍යයෙක් විෂයන් සඳහා ලියාපදිංචි වීමට පහත සඳහන් දත්ත භාවිත කරයි...</p>",
                totalMarks: 8,
                relatedNoteId: "note-8-2-0",
                markingScheme: [
                  {id: "m-2022-p2-9a-entities", description: "Correct entities (Student, Subject, Enrollment)", marks: 3},
                  {id: "m-2022-p2-9a-relations", description: "Correct relationships and cardinality (Student-Enrollment: 1-M, Subject-Enrollment: 1-M)", marks: 3},
                  {id: "m-2022-p2-9a-attributes", description: "Correct attributes for each entity (special attributes like primary/composite keys get more marks)", marks: 2}
                ]
              },
              {
                id: "pq-2022-p2-9b-i",
                questionNumber: "9(b)(i)",
                content: `<p>(i), (ii), (iii), (iv) සහ (v) යන කොටස්වලට පිළිතුරු ලබාදීමට පහත සඳහන් Employee (සේවක) සහ Assign_Project (ව්‍යාපෘති අනියුක්තයන්) යන ප්‍රමතකරණය නොවූ (denormalized) වගු භාවිත කරන්න.<br/>පහත SQL ප්‍රකාශයේ ප්‍රතිදානය ලියා දක්වන්න.<br/><pre><code>SELECT Employee.FullName, Employee.Salary FROM Employee, Assign_Project WHERE Assign_Project.EmployeeId = Employee.EmployeeId;</code></pre></p>`,
                totalMarks: 7,
                relatedNoteId: "note-8-6-0",
                markingScheme: [
                    {id: "m-2022-p2-9b-i", description: "Correct output for SQL query (listing names and salaries)", marks: 1},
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
                relatedNoteId: "note-5-3-0",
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
                relatedNoteId: "note-5-4-0",
                markingScheme: [
                  {id: "m-2022-p2-10c-yes", description: 'If answer is "Yes": 101 0000 0000 0011', marks: 4},
                  {id: "m-2022-p2-10c-no", description: 'If answer is "No": OS selects a free frame and brings the required page from the hard disk', marks: 2}
                ]
              }
        ]
      }
    }
  };

    