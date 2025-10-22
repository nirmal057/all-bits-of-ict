import type { Paper } from "../../types";

export const paper2020: Paper = {
    id: "past-paper-2020",
    title: "2020 A/L ICT Paper",
    year: 2020,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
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
            options: [ "A, B and C only", "A and C only", "A and B only", "A only", "All A, B, C, D, E, F" ],
            correctAnswer: 1,
            relatedNoteId: "note-2-4-0"
          },
          {
            id: "pq-2020-p1-26",
            questionNumber: 26,
            content: "<p>‘ALdb’ ලෙස හැඳින්වෙන දත්ත සමුදාය (database) මකාදැමීම (delete) සඳහා නිවැරදි SQL ප්‍රකාශය කුමක් ද?</p>",
            options: ["delete ALdb;", "delete database ALdb;", "drop ALdb;", "drop database ALdb;", "remove database ALdb;"],
            correctAnswer: 4,
            relatedNoteId: "note-8-6-0"
          },
          {
            id: "pq-2020-p1-27",
            questionNumber: 27,
            content: "<p>දෙවන ප්‍රමතකරණයෙහි (2NF) ඇති සම්බන්ධතාවයක් පිළිබඳව පහත කවර වගන්ති/ය සත්‍ය වේ ද?</p><p>A - එයට සංයුක්ත යතුරක් තිබිය හැක.</p><p>B - එය පළමු ප්‍රමතකරණයෙහි (1NF) ද පැවතිය යුතු ය.</p><p>C - යතුරු නොවන (non-key) සියලු උපලැකි (attributes) ප්‍රාථමික යතුර මත මුළුමනින්ම කාර්යබද්ධව පරායත්ත වේ.</p>",
            options: ["B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 5,
            relatedNoteId: "note-8-7-0"
          },
          {
            id: "pq-2020-p1-28",
            questionNumber: 28,
            content: "<p>තාර්කික දත්ත සමුදාය ක්‍රමානුරූප (logical database schema) පිළිබඳව පහත කවර වගන්ති සත්‍ය වේ ද?</p><p>A - එය දත්ත සමුදායක් සඳහා වන සැලසුමක පිටපතකි (blueprint).</p><p>B - එහි දත්ත සහ තොරතුරු අන්තර්ගත වේ.</p><p>C - එය දත්ත කෙරෙහි යෙදෙන්නා වූ සියලු සංරෝධක (constraints) විධිමත්ව දක්වයි.</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 3,
            relatedNoteId: "note-8-3-0"
          },
          {
            id: "pq-2020-p1-29",
            questionNumber: 29,
            content: "<p>පහත දැක්වෙන SQL ප්‍රකාශය සලකන්න.</p><pre><code>Alter table subject add primary key (Subject_Id);</code></pre><p>මෙම SQL ප්‍රකාශය සම්බන්ධව පහත සඳහන් කුමක් සාවද්‍ය වේ ද?</p>",
            options: ["එය subject නම් වන වගුවට ප්‍රාථමික යතුරු සංරෝධකයක් එකතු කරයි.", "subject නමින් වන වගුව මේ වන විට පැවතිය යුතු ය.", "Subject_Id නම් ක්ෂේත්‍රය අභිශුන්‍ය (null) නොවිය යුතු ය.", "එය Subject_Id නම් වූ ප්‍රාථමික යතුරක් සහිත subject නම් වූ වගුවක් නිර්මාණය කරයි.", "subject වගුවෙහි Subject_Id නම් ක්ෂේත්‍රයෙහි ඇති අගයන් පුණර්කරණය (repeat) විය නොහැක."],
            correctAnswer: 4,
            relatedNoteId: "note-8-6-0"
          },
          {
            id: "pq-2020-p1-30",
            questionNumber: 30,
            content: "<p>ඉහත සංසිද්ධිය සඳහා වන වඩාත් ම සුදුසු භූතාර්ථ සම්බන්ධතා (ER) නිරූපණය පහත ඒවායින් කවරක් ද?</p>",
            options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
            correctAnswer: 1,
            relatedNoteId: "note-8-2-0"
          },
          {
            id: "pq-2020-p1-31",
            questionNumber: 31,
            content: "<p>ඉහත භූතාර්ථ සම්බන්ධතා (entity relationships), සම්බන්ධතා ක්‍රමානුරූපයකට (relational schema) අනුරූපණය කිරීමේ දී (mapping), ආරම්භක (initial) වශයෙන් වගු කොපමණ සංඛ්‍යාවක් ව්‍යුත්පන්න කළ හැකි ද?</p>",
            options: ["1", "2", "3", "4", "5"],
            correctAnswer: 3,
            relatedNoteId: "note-8-4-0"
          },
          {
            id: "pq-2020-p1-32",
            questionNumber: 32,
            content: "<p>ඇල්ගොරිතමය නිවැරදිව ක්‍රියාත්මක වීම සඳහා P නම් හිස්තැනට කුමක් ඇතුළත් කළ යුතු ද?</p>",
            options: ["n = n-1", "n = n+1", "count = count + 1", "count = count + i", "count = count + n"],
            correctAnswer: 3,
            relatedNoteId: "note-9-3-0"
          },
          {
            id: "pq-2020-p1-33",
            questionNumber: 33,
            content: "<p>ඇල්ගොරිතමය නිවැරදිව ක්‍රියාත්මක වීම සඳහා Q නම් හිස්තැනට කුමක් ඇතුළත් කළ යුතු ද?</p>",
            options: ["i < n ද?", "i = n ද?", "count < n ද?", "count < K ද?", "n > 0 ද?"],
            correctAnswer: 4,
            relatedNoteId: "note-9-3-0"
          },
          {
            id: "pq-2020-p1-34",
            questionNumber: 34,
            content: "<p>පහත I, II සහ III මගින් දැක්වෙන පයිතන් ක්‍රමලේඛ සලකන්න...</p><p>ඉහත කුමන ක්‍රමලේඛය/ක්‍රමලේඛ මගින් දී ඇති ඇල්ගොරිතමය ක්‍රියාත්මක වන්නේද?</p>",
            options: ["I මගින් පමණි", "II මගින් පමණි", "I සහ II මගින් පමණි", "I සහ III මගින් පමණි", "I, II සහ III සියල්ලම මගින්"],
            correctAnswer: 3,
            relatedNoteId: "note-9-3-0"
          },
          {
            id: "pq-2020-p1-35",
            questionNumber: 35,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයෙහි ආදානය 17 වූ විට ප්‍රතිදානය කුමක් ද?</p><pre><code>n = float(input())\\nm = (n // (n % 5)) ** 3\\nprint(m)</code></pre>",
            options: ["24.0", "25.5", "512.0", "614.125", "දෝෂ පණිවුඩයක්"],
            correctAnswer: 3,
            relatedNoteId: "note-9-7-0"
          },
          {
            id: "pq-2020-p1-36",
            questionNumber: 36,
            content: "<p>යම් පයිතන් ක්‍රමලේඛයක S යනු තන්තුවක් (string) ද, L යනු ලැයිස්තුවක් (list) ද, T යනු උපලැකියනයක් (tuple) ද වේ. ඒ එක එකෙහි දිග (length) 10 කි.<br/>පහත පයිතන් ප්‍රකාශ සලකන්න.<br/>I S = '2'<br/>II L = '2'<br/>III T = '2'<br/>ඉහත ප්‍රකාශ තුනෙන් කවරක් දෝෂයක් ජනනය (generate) කරනු ලබයි ද?</p>",
            options: ["I පමණි", "II පමණි", "I සහ II පමණි", "I සහ III පමණි", "I, II සහ III සියල්ලම"],
            correctAnswer: 4,
            relatedNoteId: "note-9-10-0"
          },
          {
            id: "pq-2020-p1-37",
            questionNumber: 37,
            content: "<p>පහත දැක්වෙන පයිතන් කේත ඛණ්ඩයෙහි ප්‍රතිදානය කුමක් ද?</p><pre><code>S = \"corona virus pandemic\"\\nV = \"aeiou\"\\ncount = 0\\nfor i in range(len(S)):\\n  if (S[i] in V):\\n    count = count + 1\\nprint(count)</code></pre>",
            options: ["0", "5", "8", "19", "21"],
            correctAnswer: 3,
            relatedNoteId: "note-9-8-6"
          },
          {
            id: "pq-2020-p1-38",
            questionNumber: 38,
            content: "<p>පහත දැක්වෙන පයිතන් කේතය ක්‍රියාත්මක කළ විට ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>x = 1\\ndef myfunc(p, q):\\n  global x\\n  p, q = q, p\\n  x = x + p\\nmyfunc(x,3)\\nprint(x)</code></pre>",
            options: ["1", "2", "3", "4", "දෝෂ පණිවුඩයක්"],
            correctAnswer: 4,
            relatedNoteId: "note-9-9-0"
          },
          {
            id: "pq-2020-p1-39",
            questionNumber: 39,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයේ ආදානය 100 විට, ප්‍රතිදානය කුමක්ද?</p><pre><code>n = int(input())\\nif (n > 0):\\n  m = \"Z\"\\n  if (n > 10):\\n    if (n > 100):\\n      m = \"A\"\\n    elif (n < 50):\\n      m = \"B\"\\n    else:\\n      m = \"C\"\\n  else:\\n    m = \"D\"\\nprint(m)</code></pre>",
            options: ["A", "B", "C", "D", "Z"],
            correctAnswer: 3,
            relatedNoteId: "note-9-8-4"
          },
          {
            id: "pq-2020-p1-40",
            questionNumber: 40,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක්ද?</p><pre><code>x = 1\\ny = 100\\nwhile (x < 100):\\n  y = y - x\\n  x = x + 1\\n  if (x + y) < 90:\\n    break\\nprint(y)</code></pre>",
            options: ["100", "85", "79", "72", "7"],
            correctAnswer: 4,
            relatedNoteId: "note-9-8-5"
          },
          {
            id: "pq-2020-p1-41",
            questionNumber: 41,
            content: "<p>පහත දැක්වෙන පයිතන් ක්‍රමලේඛය සලකන්න.</p><pre><code>f1 = open(\"inFile.txt\", \"r\")\\nf2 = open(\"outFile.txt\", \"w\")\\ncheckString = \"No\"\\nfor line in f1:\\n  if (checkString not in line):\\n    f2.write(line)\\nf1.close()\\nf2.close()</code></pre><p>ඉහත ක්‍රමලේඛය සම්බන්ධයෙන් පහත කවර ප්‍රකාශ සත්‍ය වේ ද?</p><p>A - ආදාන ගොනුවේ (inFile.txt) අන්තර්ගතය, වරකට එක පේළිය බැගින්, ලූපයක් තුළ පරීක්ෂාවකට බඳුන් වේ (processed).</p><p>B - එක ගොනුවක මුළු අන්තර්ගතය, තවත් ගොනුවක ලියැවේ.</p><p>C - ගොනු දෙකෙන් එක ගොනුවක් හෝ නොමැති විට, ක්‍රමලේඛය එහි මුල් පේළි දෙක ක්‍රියාත්මක කිරීමේදී නතර වී ඉවත්වීම (stop and exit) සිදු වේ.</p>",
            options: ["A පමණි", "B පමණි", "A සහ B පමණි", "A සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 4,
            relatedNoteId: "note-9-11-0"
          },
          {
            id: "pq-2020-p1-42",
            questionNumber: 42,
            content: "<p>පහත කවර HTML උසුලන, නිර්වචන ලැයිස්තුවක් (definition list) අර්ථ දැක්වීමට භාවිත වේ ද?</p>",
            options: ["<dl>, <dd>, <li>", "<dl>, <dt>, <dd>", "<dl>, <td>, <dd>", "<dl>, <th>, <dd>", "<dl>, <th>, <td>"],
            correctAnswer: 2,
            relatedNoteId: "note-10-4-0"
          },
          {
            id: "pq-2020-p1-43",
            questionNumber: 43,
            content: "<p>පෝරමයක fieldset කාණ්ඩයක මාතෘකාව (caption) දැක්වීම සඳහා පහත කවර HTML උසුලනය භාවිත වේ ද?</p>",
            options: ["<caption>", "<head>", "<label>", "<legend>", "<title>"],
            correctAnswer: 4,
            relatedNoteId: "note-10-3-0"
          },
          {
            id: "pq-2020-p1-44",
            questionNumber: 44,
            content: "<p>පහත PHP කේත කොටසෙන් බලාපොරොත්තු වන ප්‍රතිදානය කුමක් ද?</p><pre><code><?php\\n$one = \"Welcome\";\\n$two = \"2020\";\\necho $one.$two ;\\n?></code></pre>",
            options: ["Welcome.2020", "Welcome2020", "Welcome 2020", "Welcome;2020;", "Welcome.2020;"],
            correctAnswer: 2,
            relatedNoteId: "note-10-7-0"
          },
          {
            id: "pq-2020-p1-45",
            questionNumber: 45,
            content: "<p>වෙබ් පිටුවක බාගත කිරීමේ වේගයට (downloading speed) පහත කවරක් අවම ලෙස බලපායි ද?</p>",
            options: ["වෙබ් අතරික්සුවේ (browser) හැකියාව (capability)", "වෙබ් පිටුවේ ඇති අධිසම්බන්ධක (hyperlinks) ගණන", "වෙබ් පිටුවේ ඇති අනුරූප (image) ගණන සහ ඒවායේ විශාලත්ව", "වෙබ් පිටුව ගබඩා කර ඇති සේවාදායක පරිගණකයේ සැකසීම් බලය", "වෙබ් පිටුව වෙත පිවිසීමට භාවිත කරන අන්තර්ජාල සම්බන්ධතාවයේ කලාප පළල"],
            correctAnswer: 2,
            relatedNoteId: "note-10-7-0"
          },
          {
            id: "pq-2020-p1-46",
            questionNumber: 46,
            content: "<p>පහත කේතය සම්බන්ධයෙන්, දී ඇති කවර වගන්තියක් සත්‍ය වේ ද?</p><pre><code><style>\\n.title {\\n  text-align: center;\\n  color: blue;\\n}\\n</style></code></pre>",
            options: ["ඉන් අභ්‍යන්තර විලාසයක් (internal style) අර්ථ දැක්වෙන අතර එය CSS ‘class’ සංකල්පය භාවිත කරයි.", "ඉන් අභ්‍යන්තර විලාසයක් අර්ථ දැක්වෙන අතර එය CSS ‘group’ සංකල්පය භාවිත කරයි.", "ඉන් පේළිගත විලාසයක් (inline style) අර්ථ දැක්වෙන අතර එය CSS ‘group’ සංකල්පය භාවිත කරයි.", "කේතය තුළ දැක්වෙන විලාස, එක් අවයව (element) ප්‍රවර්ගයකට පමණක් භාවිත කළ හැකි ය.", "එය CSS ‘Id’ සංකල්පයට උදාහරණයක් වන අතර Id නාමය ‘title’ වේ."],
            correctAnswer: 1,
            relatedNoteId: "note-10-5-0"
          },
          {
            id: "pq-2020-p1-47",
            questionNumber: 47,
            content: "<p>පහත HTML කේත පේළිය සලකන්න:<br><code>&lt;a href=\"#PartA\"&gt; Go to Part A &lt;/a&gt;</code><br>ඉහත කේත පේළියේ ප්‍රතිඵලය පහත වගුවේ කුමන පේළියෙන් විස්තර කෙරේ ද?</p>",
            options: ["#PartA - Go to Part A ලෙස නම් කළ නව වෙබ් පිටුවකට", "#PartA - Go to Part A Id ලෙස නම් කළ එම වෙබ් පිටුවේම වෙනත් කොටසකට", "Go to Part A - #PartA ලෙස නම් කළ නව වෙබ් පිටුවකට", "Go to Part A - #PartA Id ලෙස නම් කළ එම වෙබ් පිටුවේම තවත් කොටසකට", "Go to Part A - Part A Id ලෙස නම් කළ එම වෙබ් පිටුවේම තවත් කොටසකට"],
            correctAnswer: 5,
            relatedNoteId: "note-10-4-0"
          },
          {
            id: "pq-2020-p1-48",
            questionNumber: 48,
            content: "<p>e-වාණිජ්‍යය සම්බන්ධයෙන් පහත කවර වගන්තියක් සත්‍ය වේ ද?</p><p>A - කිසියම් භාණ්ඩයක් විවිධ e-වාණිජ්‍යය අඩවිවල විවිධ මිල ගණන්වලට තිබිය හැකි ය.</p><p>B - භාණ්ඩ භාරගන්නා අවස්ථාවෙහි මුදල් ගෙවීමට ඉඩ දීමෙන්, පාරිභෝගිකයන්ට e-වාණිජ්‍යය අඩවිය හරහා තමන් මිලදීගත් භාණ්ඩවල තත්ත්වය පරීක්ෂා කළ හැකි ය.</p><p>C - සඳහන් වන මිලට අමතරව ප්‍රවාහන හා සේවා ගාස්තු ලෙස අමතර මිලක් ඇතුළත් කළ හැකි ය.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 4,
            relatedNoteId: "note-12-1-0"
          },
          {
            id: "pq-2020-p1-49",
            questionNumber: 49,
            content: "<p>පහත දෑ සලකන්න.</p><p>A - අහසෙහි වළාකුළු ඇතිවීම</p><p>B - ජීවීන්ගේ පරිණාමය</p><p>C - මිනිස් මොළයේ නියුරෝන ක්‍රියාකාරිත්වය</p><p>ජෛව ප්‍රේරිත පරිගණනය (bio-inspired computing) සඳහා ඉහත කවරක් භාවිත කළ හැකි ද?</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "B සහ C පමණි"],
            correctAnswer: 5,
            relatedNoteId: "note-13-3-0"
          },
          {
            id: "pq-2020-p1-50",
            questionNumber: 50,
            content: "<p>ක්වොන්ටම් පරිගණනය (quantum computing) සම්බන්ධයෙන් පහත කවරක් නිවැරදි වේ ද?</p><p>A - ක්වොන්ටම් පරිගණනයේ දී, ක්වොන්ටම් භෞතික විද්‍යාවේ මූලධර්ම යෙදවේ.</p><p>B - ක්වොන්ටම් පරිගණනයේ තොරතුරු ඒකකය ලෙස ක්වොන්ටම් බිටු (qubits) භාවිත වේ.</p><p>C - ක්වොන්ටම් පරිගණක මනුෂ්‍ය පරිශීලකයන්ට අහිතකර විකිරණ පිට කරයි.</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "A, B සහ C සියල්ලම"],
            correctAnswer: 4,
            relatedNoteId: "note-13-3-0"
          }
      ]
    }
  };
