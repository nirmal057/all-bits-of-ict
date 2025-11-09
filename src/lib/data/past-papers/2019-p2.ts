
import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
      id: "pq-2019-p2-1",
      questionNumber: "1",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2019-p2-1a",
          label: "(a)",
          content: "<p>(i) වෙබ් අතරික්සුවක් මගින් විදැහූ (render) විට පහත දැක්වෙන HTML කේත ඛණ්ඩයෙන් බලාපොරොත්තු වන ප්‍රතිදානය අඳින්න.</p>[CODE:html]<html>\n<body>\n<!--Effects of Social Networking -->\n<p>Social networking has <br> <u>advantages</u> and disadvantages </p>\n</body>\n</html>[/CODE]<p>(ii) වෙබ් අතරික්සුවක් මගින් විදැහු විට පහත දැක්වෙන HTML කේත ඛණ්ඩයෙන් බලාපොරොත්තු වන ප්‍රතිදානය අඳින්න.</p>[CODE:html]<html>\n<body>\n<table border=\"1\">\n<caption>Schedule</caption>\n<tr><th>Time</th><th>Event</th></tr>\n<tr><td>8 am</td><td>Drama</td></tr>\n<tr><td>10 am</td><td>News</td></tr>\n<tr><td colspan =2> Lunch</td></tr>\n</table>\n</body>\n</html>[/CODE]",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2019-p2-1b",
          label: "(b)",
          content: "<p>(i) වෙබ් පිටුවක් නිර්මාණය කිරීමේදී බාහිර විලාස පත් (external style sheets) භාවිත කිරීමේ වාසි දෙකක් ලියන්න.</p><p>(ii) පහත දැක්වෙන HTML මූලාංගයන්ට වගුවෙහි දී ඇති පරිදි විලාසයන් අවශ්‍ය යැයි සලකන්න.</p>[TABLE:CSS Properties|මූලාංගයේ නම|උප ලක්ෂණය|උප ලක්ෂණයේ අගය|p|color|red|p|font-family|Calibri|p|text-align|justify|h1|color|red|h1|font-family|Calibri|h2|color|red|h2|font-family|Calibri|h2|text-align|justify]<p>විලාස කාණ්ඩ (CSS group selector) සංකල්පය පමණක් යොදා ගනිමින් ඉහත අවශ්‍යතා සපුරාලීම සඳහා වඩාත්ම කාර්යක්ෂම ක්‍රමයට බාහිර විලාස පතක් ලියන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2019-p2-1c",
          label: "(c)",
          content: "<p>පහත දී ඇති PHP කේතයෙන් 'school_db' නම් MYSQL දත්ත සමුදායෙහි 'student' නම් වගුවෙහි 'name' සහ 'class' ක්ෂේත්‍රවලට දත්ත එකතු කිරීමට බලාපොරොත්තු වේ. 'school_db' වලට පිවිසීම (login) සඳහා වන පරිශීලක නම සහ මුර පදය පිළිවෙළින් 'admin' සහ 'A!2t*' වේ. හිස්තැන් පුරවා, PHP කේත ඛණ්ඩය සම්පූර්ණ කරන්න.</p>[CODE:php]<?php\n$conn = new mysqli('locathost', ............, ..............., ....................);\nif ($conn->connect_error) {\n  die(\"Connection failed: \" . $conn->connect_error);\n}\n\n$sql = \".................... into .................... (...................., ....................)\n  values ('Piyal', '12-B')\";\n\nif ($conn->query(....................) ==true) {\n  echo \"New record created successfully\";\n} else {\n  echo \"Error: \" . $sql . \"<br>\" . $conn->error;\n}\n\n$conn->close();\n?>[/CODE]",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: ""
        }
      ]
    },
    {
      id: "pq-2019-p2-2",
      questionNumber: "2",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2019-p2-2a",
          label: "(a)",
          content: "<p>වාණිජ්‍යයට සම්බන්ධ පහත (i) සිට (vi) දක්වා වන වාක්‍ය ඛණ්ඩ, පහත දී ඇති පද ලැයිස්තුවෙහි වඩාත්ම සුදුසු අයිතමය සමග ගළපන්න.</p><p><b>ලැයිස්තුව</b> = {දැන්වීම් ප්‍රචාරය ආදායම් ආකෘතියක් ලෙස (advertising as a revenue model), ණයපත් (credit cards), රාජ්‍ය e-ටෙන්ඩර් සේවාව (Government e-Tendering service), රජයෙන් පුරවැසියන්ට (G2C) සේවාව (Government to Citizen service), කණ්ඩායම් ලෙස මිල දී ගැනීම (group purchasing), හානිකර පුපුරන ද්‍රව්‍ය (harmful explosives), මාර්ගගත වෙළඳපොළ (online marketplace), ගෙවීම් ද්වාරය (payment gateway), පහසුවෙන් හානිවිය හැකි ද්‍රව්‍ය (perishable goods), සමාජ වාණිජ්‍යය (social commerce), ග්‍රාහකත්වය ආදායම් ආකෘතියක් ලෙස (subscription as a revenue model), සම්ප්‍රදායික වෙළඳපොළ (traditional marketplace)}</p><p><b>වාක්‍ය ඛණ්ඩ:</b></p><p>(i) මෙය මුදලට භාණ්ඩ සහ සේවාවන් හුවමාරු කෙරෙන ගැනුම්කරුවන් සහ වෙළෙන්දන් භෞතික ලෙස අන්තර් ක්‍රියාවේ යෙදෙන ස්ථානයකි.</p><p>(ii) මෙවැනි දෑ e-වාණිජ්‍ය පද්ධති ඔස්සේ විකිණීම හෝ මිල දී ගැනීම සාමාන්‍යයෙන් තහනම් ය.</p><p>(iii) ව්‍යාපාරික වෙබ් අඩවියකට පූර්ණ ප්‍රවේශය සඳහා පරිශීලකයන් විසින් නිතිපතා ගාස්තුවක් ගෙවනු ලැබේ.</p><p>(iv) මෙය මාර්ගගත භාණ්ඩ සහ සේවා මිල දී ගැනීම හා විකිණීම සඳහා සමාජ මාධ්‍ය භාවිත කෙරෙන e-වාණිජ්‍ය උපකුලකයකි.</p><p>(v) මෙය e-වාණිජ්‍ය යෙදුම සහ පසු (back-end) අන්තයෙහි මූල්‍ය සේවා ලබා දෙන අය අතර තොරතුරු හුවමාරු කිරීම මගින් ආරක්ෂාකාරී ලෙස ගෙවීම් කිරීමේ ගනුදෙනුවලට පහසුකම් සපයයි.</p><p>(vi) අදාළ රජයේ කාර්යාලය මගින් ලබා දෙන මාර්ගගත වාහන ආදායම් බලපත්‍ර සේවාව භාවිතයෙන් වාහන ආදායම් බලපත්‍රය අලුත් කිරීම.</p><p><b>සටහන :</b> වාක්‍ය ඛණ්ඩයෙහි අංකය ඉදිරියෙන් ගැළපෙන අයිතමය පමණක් ලියන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2019-p2-2b",
          label: "(b)",
          content: "<p>පහත දැක්වෙන පයිතන් ක්‍රමලේඛය සලකන්න.</p>[CODE:python]x = 0\nn = int (input())\nwhile (n>0):\n  if n>x:\n    x = n\n  n = int (input())\nprint (x)[/CODE]<p>(i) ආදානය 4 6 3 2 8 -1 වන්නේ නම් ක්‍රමලේඛයෙහි ප්‍රතිදානය ලියා දක්වන්න.</p><p>(ii) මෙම ක්‍රමලේඛයෙහි අරමුණ කුමක් ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        }
      ]
    },
    {
      id: "pq-2019-p2-3",
      questionNumber: "3",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2019-p2-3a",
          label: "(a)",
          content: "<p>මෘදුකාංග සංවර්ධන සමාගමක කාර්ය මණ්ඩලය (Staff) විසින් කරනු ලබන ව්‍යාපෘතිවලට (Project) අදාළ තොරතුරු දැක්වෙන පහත භූතාර්ථ සම්බන්ධතා සටහන (Entity Relationship Diagram) සලකන්න.</p>[DIAGRAM:2019-p2-q3a]<p>devnote: An ER Diagram is shown. The 'Staff' entity has attributes StaffID (key), Name, DateOfBirth, Designation, Address. The 'Company' entity has attributes CompanyRegNo (key), Name, Address. The 'Project' entity has attributes ProjectID (key), ProjectName, Leader, StartDate, Duration. 'Staff' and 'Company' are linked by 'Employs' (N to 1). 'Staff' and 'Project' are linked by 'Work for' (N to M). 'Company' and 'Project' are linked by 'Conduct' (1 to N). There is an empty box labeled X connected to the 'Conduct' relationship.</p><p>(i) එක් එක් කාර්ය මණ්ඩල සාමාජිකයා (staff member) එක් එක් ව්‍යාපෘතියෙහි (Project) සේවයෙහි යෙදෙන (work) පැය ගණන (NoOfHours) සටහන් කරනු ලැබේ. නිවැරදි සංකේතය සහ ලේඛලය සමග NoOfHours උපලැකිය ER සටහනෙහි අදාළ ස්ථානයෙහි අඳින්න.</p><p>(ii) භාරගන්නා වූ සෑම ව්‍යාපෘතියක් සඳහාම ව්‍යාපෘතියෙහි කාල වකවානුවට කාර්ය මණ්ඩලය වෙනුවෙන් තාවකාලික ස්ථානයක් (Location) කුලියට ගනු ලැබේ. සෑම ස්ථානයක් සඳහාම අයිතිකරුගේ නම (Owner Name), දුරකථන අංකය (PhoneNo), ලිපිනය (Address), කුලිය (Rent), කුලියට ගත් දිනය (RentedDate) සහ කුලියට ගත් කාල පරිච්ඡේදය (RentedPeriod) සටහන් කරනු ලැබේ. එක් ව්‍යාපෘතියක් සඳහා එක් ස්ථානයක් පවතී. කුලියට ගත් එක් ස්ථානයක් එක් ව්‍යාපෘතියක් සඳහා පමණක් භාවිත කෙරේ. කිසියම් ව්‍යාපෘතියක් නිම වූ විට, එම ව්‍යාපෘතිය සඳහා කුලියට ගත් ස්ථානය නිදහස් කර, අයිතිකරු වෙත භාරදෙනු ලැබේ.</p><p>Location නම් භූතාර්ථය අදාළ උපලැකි සහිතව රූපසටහනෙහි X නම් ප්‍රදේශය තුළ ඇඳ, පවතින ER සටහන සමග ගණනීයතාව දක්වමින් සම්බන්ධ කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge"
        },
        {
          id: "pq-2019-p2-3b",
          label: "(b)",
          content: "<p>පහත දැක්වෙන එක් එක් වගන්තියෙහි හිස්තැන පිරවීමට වඩාත්ම සුදුසු අයිතමය දී ඇති ලැයිස්තුවෙන් තෝරා ලියන්න. (වරහන් තුළ ඇති ඉංග්‍රීසි තේරුම ලිවීම අවශ්‍ය නොවේ.)</p><p><b>ලැයිස්තුව</b> = {ALOHA, යෙදුම් ස්ථරය (Application Layer), CIDR, DHCP, වසම් නාම පද්ධතිය (Domain Name System), ජාල ස්ථරය (Network Layer), පොද හුවමාරුව (Packet Switching), සමතා බිටුව (Parity Bit), සමතා බයිටය (Parity Byte), නියෝජන සේවාදායකය (Proxy Server)}</p><p>(i) ............................... දෙන ලද URL හා වෙබ් ලිපිනවලට අනුරූප IP ලිපින ලබා දෙයි.</p><p>(ii) ගොනු හුවමාරු නියමාවලිය (FTP), සරල තැපැල් හුවමාරු නියමාවලිය (SMTP), සහ Telnet සේවාව ............................... හි ක්‍රියාත්මක වේ.</p><p>(iii) ............................... මගින්, යම් උපක්‍රමයකට, එය ජාලයකට සම්බන්ධ වන සැම අවස්ථාවකදී ම වෙනස් IP ලිපිනයක් ලැබීමට ඉඩ ඇත.</p><p>(iv) ............................... තිබෙන IP ලිපින අවකාශය, කාර්යක්ෂමව කළමනාකරණය කිරීමට ඉවහල් වේ.</p><p>(v) දත්ත සම්ප්‍රේෂණයේදී දෝෂ අනාවරණය කිරීම සඳහා ද්විමය අනුලක්ෂණ පෙළක (binary string) ඇති මුළු 1-බිටු ගණන ඔත්තේ හෝ ඉරට්ටේ බව නිශ්චය කර ගැනීමට එම අනුලක්ෂණ පෙළට ............................... ක් එකතු කරනු ලැබේ.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        }
      ]
    },
    {
      id: "pq-2019-p2-4",
      questionNumber: "4",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2019-p2-4a",
          label: "(a)",
          content: "<p>මෙහෙයුම් පද්ධතියක් එක් එක් ක්‍රියාවලියට (process) අදාළ වැදගත් තොරතුරු පවත්වා ගෙන යෑමට ක්‍රියායන පාලන ඛණ්ඩ (Process Control Blocks [PCB]) භාවිත කරයි. පහත විස්තරය කියවා අසා ඇති ප්‍රශ්නවලට පිළිතුරු සපයන්න.</p><p>රාණි විසින් තනි සකසනයක් (single processor) සහිත පරිගණකයක ගණනය කිරීම් යෙදුමක් (computational application) ආරම්භ කරනු ලබයි. අදාළ ගණනය කිරීම් සිදුවන අතරතුර ඇය තොරතුරක් සොයා ගැනීම සඳහා වෙබ් අතරික්සුවක් ද අරඹයි.</p><p>“ගණනය කිරීමේ ක්‍රියායනය → වෙබ් අතරික්සු ක්‍රියායනය” යන සන්දර්භ ස්විචනය (context switch) සිදුවූ විට ගණනය කිරීමේ ක්‍රියායනයේ පහත දැක්වෙන PCB ක්ෂේත්‍රවල අඩංගු වන්නේ මොනවාදැයි ලියා දක්වන්න.</p><p>(i) ක්‍රමලේඛ ගණකය (Program counter)</p><p>(ii) ක්‍රියායන අවස්ථාව (Process state)[සූදානම් (Ready), ධාවනය වන (Running) හෝ අවහිර කරනු ලැබූ (Blocked)?]</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        },
        {
          id: "pq-2019-p2-4b",
          label: "(b)",
          content: "<p>(i) යාබද ගොනු අවකාශ විභාජනය (contiguous file space allocation) යන්නෙන් අදහස් වන්නේ කුමක් ද?</p><p>(ii) යාබද ගොනු අවකාශ විභාජනයෙහි එක් දුර්වලතාවයක් ලියා දක්වන්න.</p><p>(iii) එහෙත් ගොනු කිහිපයක් CD ROM හි ගබඩා කිරීමට යාබද විභාජනය යෝග්‍ය වේ. ඒ ඇයි?</p><p>(iv) සබැඳි ගොනු අවකාශ විභාජනයේ දී (linked file space allocation), ගොනුවේ සාමාන්‍ය දත්ත අයිතමවලට අමතරව එක් ගොනු කට්ටියක (file block) තිබෙන වෙනත් තොරතුරක් ලියා දක්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2019-p2-4c",
          label: "(c)",
          content: "<p>විශාලත්වය 32 KB වූ ක්‍රමලේඛයක්, 32 KB භෞතික මතකයක් (physical memory) ඇති පරිගණකයක ධාවනය වීම සලකන්න. පද්ධතියේ පිටු විශාලත්වය (page size) 4 KB වේ. එක්තරා අවස්ථාවකදී ක්‍රියායනයේ පිටු වගුව (page table) පහත පරිදි වේ.</p><p><b>සැ.යු:</b></p><ul><li>පිටු වගුවේ එක් එක් පේළියට අදාළ තෝරාගත් ක්ෂේත්‍ර කිහිපයක් පමණක් දක්වා ඇත.</li><li>රාමු අංකය ද්විමය ලෙස දක්වා ඇත.</li><li>0 පිටුවේ අතථ්‍ය යොමු (virtual addresses) 0 සිට 4095 දක්වා වන අතර, 1 පිටුවේ අතථ්‍ය යොමු 4096 සිට 8191 තෙක් ආදි වශයෙන් වේ.</li><li>ඇත/නැත බිටුව එම පේළියේ වලංගු බව දක්වයි. බිටුව 1 නම් ඇතුළත් කරන ලද දෑ වලංගු වන අතර භාවිතයට ගත හැක. බිටුව 0 නම් අදාළ අතථ්‍ය පිටුව භෞතික මතකයේ නැත.</li></ul>[TABLE:Page Table|පිටු අංකය|රාමු අංකය|ඇත/නැත|0|110|1|1|001|1|2|010|1|3|100|1|4|011|1|5|000|0|6|000|0|7|101|1]<p>(i) මෙම ක්‍රමලේඛයට අතථ්‍ය යොමු (virtual address) 8200 වන යොමුවට පිවිසීමට (access) අවශ්‍ය යැයි සිතන්න. එය කුමන භෞතික යොමුවකට (physical address) පරිණාමනය (transform) වේ ද?</p><p>(ii) ක්‍රමලේඛ විශාලත්වයන්ට සාපේක්ෂව භෞතික මතක (physical memory) විශාලත්වයන් සැසඳීමේ දී, පිටු වගු (page tables) භාවිතය නිසා ලැබෙන එක් වාසියක් ලියා දක්වන්න.</p><p>(iii) ක්‍රියාවලියකට අයත් යම් පිටුවක් භෞතික මතකයේ නොතිබීමට ඇති එක් හේතුවක් ලියා දක්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge"
        }
      ]
    }
];

const partB: StructuredQuestion[] = [
    {
        id: "pq-2019-p2-b-1",
        questionNumber: "1",
        content: "<p>බහුතර ශ්‍රිතය (majority function) ලෙස හැඳින්වෙන බුලියානු ශ්‍රිතය ද්විමය ආදාන n ලබාගෙන, ආදානයෙන් බහුතරයක් (අඩු තරමින් අඩක්වත්) 1 වේ නම්, 1 ප්‍රතිදානය කරයි, නැතහොත් 0 ප්‍රතිදානය කරයි.</p><p>ආදාන A, B හා C ද ප්‍රතිදානය Z ද වන n = 3 අවස්ථාව එනම් ආදාන 3 හි බහුතර ශ්‍රිතය සලකමු.</p>",
        questionType: "essay",
        totalMarks: 0,
        subParts: [
          {
            id: "pq-2019-p2-b-1a",
            label: "(a)",
            content: "<p>ආදාන 3 හි බහුතර ශ්‍රිතය සඳහා සත්‍යතා වගුව ඉදිරිපත් කරන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "medium",
            relatedNoteId: ""
          },
          {
            id: "pq-2019-p2-b-1b",
            label: "(b)",
            content: "<p>ආදාන 3 හි බහුතර ශ්‍රිතයෙහි Z ප්‍රතිදානය සඳහා සුළු කරන ලද බුලියානු ප්‍රකාශනයක්, කානෝ සිතියම් (karnaugh maps) භාවිත කරමින් ව්‍යුත්පන්න කරන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "medium",
            relatedNoteId: ""
          },
          {
            id: "pq-2019-p2-b-1c",
            label: "(c)",
            content: "<p>ආදාන 3 හි බහුතර ශ්‍රිතය සඳහා NAND ද්වාර පමණක් භාවිත කරමින් තර්කන පරිපථයක් ගොඩනගන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "medium",
            relatedNoteId: ""
          }
        ]
    },
    {
        id: "pq-2019-p2-b-2",
        questionNumber: "2",
        content: "<p>පහත දැක්වෙන සංසිද්ධිය සලකන්න:</p><p>XYZ සමාගමට නිෂ්පාදන, ගිණුම්, අලෙවි, පරිපාලන, නඩත්තු සහ තොරතුරු තාක්ෂණ සේවා නමින් දෙපාර්තමේන්තු හයක් ඇත. එක් එක් දෙපාර්තමේන්තුවෙහි ඇති පරිගණක සංඛ්‍යාව පහත වගුවෙහි පෙන්වා ඇත.</p>[TABLE:School Resources|ගොඩනැගිල්ල|සම්පත්|Admin|පරිගණක 5 යි, මුද්‍රක 1 යි.|Lab|පරිගණක 40 යි, මුද්‍රක 1 යි.|Lib|පරිගණක 10 යි, මුද්‍රක 1 යි.]<p>පහත අවශ්‍යතා සපුරා ගැනීම සඳහා පාසල් පරිගණක ජාලයක් නිර්මාණය කළ යුතුව ඇත.</p><ul><li>මුද්‍රකය හවුලේ භාවිත කිරීමට, එක් එක් ගොඩනැගිල්ල සඳහා ස්ථානීය ප්‍රදේශ ජාලයක් (LAN) බැගින් අවශ්‍ය වේ.</li><li>සෑම පරිගණකයකටම, Admin ගොඩනැගිල්ලෙහි එක් පරිගණකයක ධාවනය වන පාසල් තොරතුරු පද්ධතියට ද (SIS), Lib ගොඩනැගිල්ලෙහි එක් පරිගණකයක ධාවනය වන පුස්තකාල තොරතුරු පද්ධතියට ද (LIS) ප්‍රවේශවීම සඳහා ඉහත ජාල තුන එකිනෙක ජාලගත කිරීමට ද අවශ්‍ය ය.</li><li>සෑම පරිගණකයකටම කාර්යක්ෂම අන්තර්ජාල සම්බන්ධතාවයක් ලබා දීමට ද අවශ්‍ය ය. මේ සඳහා පාසල අන්තර්ජාල සේවා සැපයුම්කරුවකුගේ (ISP) සේවාවකට දායක වී ඇති අතර, එම සැපයුම්කරු අන්තර්ජාල සම්බන්ධතාවය Lab ගොඩනැගිල්ලට ලබාදීමට නියමිත ය. Lab ගොඩනැගිල්ල අනෙකුත් ගොඩනැගිලි දෙකෙන් ආසන්න වශයෙන් 500m ක් දුරස්ථව පවතී. Lab ගොඩනැගිල්ලෙහි එක් පරිගණකයක් DNS සේවාදායකය ලෙස භාවිත කිරීමට යෝජිත ය. එම ගොඩනැගිල්ලේ තවත් පරිගණකයක් නියෝජන සේවාදායකය (proxy server) ලෙස භාවිත කිරීමට යෝජිත ය.</li><li>සම්පූර්ණ ජාලයම ගිනි පවුරකින් (firewall) ආරක්ෂා කිරීමට ද යෝජිත ය.</li></ul>",
        questionType: "essay",
        totalMarks: 0,
        subParts: [
          {
            id: "pq-2019-p2-b-2a",
            label: "(a)",
            content: "<p>විදුහල්පතිට පාසල සඳහා 192.248.16.0/24 IP ලිපින කාණ්ඩය ලැබී ඇත. ගොඩනැගිලි තුන සඳහා මෙම ලිපින කාණ්ඩය මගින් වෙනම උපජාල (subnet) තුනක් නිර්මාණය කිරීමෙන් අනතුරුව පරිගණකවලට IP ලිපින පැවරීමට අදහස් කෙරේ.</p><p>එවැනි උපජාලනය කිරීමක් සිදුකර ඇතැයි උපකල්පනය කර, එක් එක් ගොඩනැගිල්ල සඳහා අදාළ ජාල ලිපිනය (network address), උපජාල ආවරණය (subnet mask) හා පවරන ලද IP ලිපින පරාසය පහත දැක්වෙන වගු ආකෘතිය පිටපත් කර එහි ලියා දක්වන්න.</p>[TABLE:Subnetting|ගොඩනැගිල්ල|ජාල ලිපිනය|උපජාල ආවරණය|IP ලිපින පරාසය|Admin||||Lab||||Lib|||]",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "large"
          },
          {
            id: "pq-2019-p2-b-2b",
            label: "(b)",
            content: "<p>මෙම පාසල් පරිගණක ජාලය සඳහා සම්පූර්ණයෙන්ම සම්බන්ධිත (all-to-all) ජාල සම්බන්ධතා ස්ථලකයක් යෝග්‍ය නොවීමට එක් හේතුවක් ලියා දක්වන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "small"
          },
          {
            id: "pq-2019-p2-b-2c",
            label: "(c)",
            content: "<p>පාසල් පරිගණක ජාලය පිහිටුවීමේ වගකීම දරන Lab පරිපාලක විසින් ස්විච (switches) හා මාර්ගකාරකයක් (router) ඉල්ලා ඇත.</p><p>ජාල සම්බන්ධතා ස්ථලකය (network connection topology) හා උපක්‍රම (devices) පැහැදිලිව දක්වමින්, පාසලේ අවශ්‍යතා ඉටුකර ගැනීම සඳහා Lab පරිපාලක විසින් ගොඩනගාගත හැකි පාසල් පරිගණක ජාලයයෙහි තර්කන සැකැස්ම නිරූපණය කිරීමට ජාල රූපසටහනක් අඳින්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "large"
          },
          {
            id: "pq-2019-p2-b-2d",
            label: "(d)",
            content: "<p>පාසල් පරිගණක ජාලයේ ප්‍රවාහන නියමාවලිය (transport protocol) සඳහා UDP වෙනුවට TCP භාවිතය වඩා යෝග්‍යවීමට එක් හේතුවක් දෙන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "small"
          }
        ]
      },
      {
        id: "pq-2019-p2-b-3",
        questionNumber: "3",
        questionType: "essay",
        totalMarks: 0,
        content: "<p>ABC Books පුද්ගලික සමාගම, පාවිච්චි කරන ලද පොත් මිල දී ගැනීම හා විකිණීම සඳහා විශේෂත්වයක් දරයි. වර්තමානයේදී ව්‍යාපාරික මෙහෙයුම් මුළුමනින්ම අත්‍යුරු ක්‍රමයට (පියෝ බ්‍රික් - pure brick) සිදු වේ.</p>",
        subParts: [
          {
            id: "pq-2019-p2-b-3a",
            label: "(a)",
            content: "<p>(i) ABC Books පුද්ගලික සමාගම වෙබ් අඩවියක් ආරම්භ කර සිය පාරිභෝගිකයන්ට මාර්ගගතව පොත් මිල දී ගැනීමට ඉඩ සලසයි. මෙම සංසිද්ධියට යෙදෙන්නා වූ ආදායම් ආකෘතිය (ආදායම් ලබන ක්‍රමය) කුමක් ද?</p><p>(ii) පියෝ බ්‍රික් (pure brick) වර්ගයේ සිට බ්‍රික් සහ ක්ලික් ව්‍යාපාර ආකෘතිය කරා යාමේදී ABC Books ව්‍යාපාරයට අනන්‍ය වූ වඩාත්ම සැලකිය යුතු අභියෝගය කුමක් ද? ඔබේ පිළිතුර පැහැදිලි කරන්න. <b>ඉඟිය:</b> මාර්ගගතව අලුත් පොත් විකිණීම සමග සසඳන්න.</p><p>(iii) ABC Books පුද්ගලික සමාගම තම වෙබ් අඩවිය, පාවිච්චි කරන ලද පොත් සඳහා e-වාණිජ්‍ය වෙළඳපොළක් දක්වා දීර්ඝ කිරීමට යෝජිත ය. මෙම වෙළඳපොළ B2C, B2B සහ C2C ව්‍යාපාර වර්ගවලට උපකාර වන අතර වෙනත් ව්‍යාපාරවලට සහභාගීවීමට ද ඉඩ සලසයි. යෝජිත වෙළඳපොළෙහි B2C, B2B සහ C2C යන එක් එක් ව්‍යාපාර වර්ගයෙහි ගනුදෙනු කවුරුන් අතර සිදුවන්නේ දැයි කෙටියෙන් පැහැදිලි කරන්න.</p><p>(iv) ABC Books පුද්ගලික සමාගමට ඔවුන්ගේ යෝජිත e-වාණිජ්‍ය වෙළඳපොළ තුළ අනුගමනය කළ හැකි ඉහත (i) හි ඔබ විසින් සඳහන් කරන ලද ආදායම් ආකෘතිය හැර වෙනත් සුදුසු ආදායම් ආකෘතියක් හදුනාගෙන ලියා දක්වන්න.</p><p>(v) මෙම e-වාණිජ්‍ය වෙළඳපොළ තුළ ගෙවීම් සිදු කළ හැකි ආකාරයක් හඳුනාගෙන ලියා දක්වන්න.</p><p>(vi) යෝජිත e-වාණිජ්‍ය වෙළඳපොළෙහි දත්ත, පොත් ප්‍රකාශන සමාගම්වලට තම ව්‍යාපාර සඳහා භාවිත කළ හැකි වන්නේ කෙසේදැයි කෙටියෙන් පැහැදිලි කරන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "xlarge"
          },
          {
            id: "pq-2019-p2-b-3b",
            label: "(b)",
            content: "<p>සංකීර්ණ පද්ධති අන්තර් ක්‍රියා ක්‍රියාත්මක කිරීමේදී බහු ඒජන්ත (multi-agent) පද්ධති ප්‍රයෝජනවත් විය හැකි ය. දත්ත කේන්ද්‍රයක (data-center) සේවාදායක කාමරයට (server room) ප්‍රවේශවීම බහු ඒජන්ත පද්ධතියක් මගින් කළමනාකරණය කිරීමේ සරල ආකාරයක් පහත රූපසටහනෙන් දැක්වේ.</p>[DIAGRAM:2019-p2-q3b]<p>devnote: A diagram of a multi-agent system controlling access to a server room. A 'Systems Engineer' is outside. The 'Server Room Door' has a 'Keypad'. Interaction 'A' is from the Keypad to 'Agent 1'. Interaction 'B' is from the door to 'Agent 1'. 'Agent 1' has interaction 'C' with a 'Database'. 'Agent 1' also has interaction 'P' with 'Agent 2'. A CCTV camera is shown with interaction 'R' pointing to 'Agent 2'. 'Agent 2' has interaction 'Q' with the 'Database'.</p><p><b>භාවිතයේ කෙටි සංසිද්ධිය පහත දැක්වේ.</b></p><p>සියලු ම බලයලත් පද්ධති ඉංජිනේරුවරුන් (system engineer) ප්‍රවේශය සීමිත සේවාදායක කාමරයට ඇතුළුවීම සහ තම ප්‍රවේශ කේතය වන සංඛ්‍යා හයකින් සමන්විත අංකය ඇතුළත් කළ යුතු ය.</p><p>සේවාදායක කාමරය වෙත ප්‍රවේශවීමට අවසර ලැබුණු පසු එහාමෙහා චලනය කළ හැකි CCTV කැමරා මගින් සේවාදායකය අවට ප්‍රදේශය වීඩියෝ කිරීම ආරම්භ කෙරේ.</p><p>CCTV ආදානයෙහි සකසන ලද දත්ත, දත්ත සමුදායෙහි (database) සුරකිනු ලැබේ. අන්තර් ක්‍රියාවන් A, B, C, P, Q සහ R ඊතල මගින් පෙන්වා ඇත.</p><p>(i) මෙම පිහිටුමෙහි පරිශීලක සමග අන්තර් ක්‍රියා නොමැති (ස්වීය ස්වයංකරණය self-autonomous) ඒජන්ත හඳුනාගන්න.</p><p>(ii) සංවේදනය-පරිගණනය-පාලනය (Sense-Compute-Control) යනු ඒජන්ත පාදක කරගත් පද්ධති ක්‍රියාත්මක කිරීමේදී බහුලව භාවිත වන පියවර තුනක සැලසුම් විලාසයකි. A, B සහ C අන්තර් ක්‍රියාවලින් සංවේදනය, පරිගණනය හා පාලනය යන එක් එක් පියවර නිරූපණය කිරීමට වඩාත්ම සුදුසු අන්තර් ක්‍රියා ඊතල වෙන වෙන ම හඳුනාගෙන ලියා දක්වන්න.</p><p>(iii) C සහ R යන අන්තර් ක්‍රියා ඇඳුම් (links) දිශා දෙකකට පෙන්වා ඇත. C සහ R අන්තර් ක්‍රියා දෙක සඳහා ද්විපථ ඈඳුම් (duplex links) වලට හේතු වෙන වෙන ම පැහැදිලි කරන්න.</p><p>(iv) A අන්තර් ක්‍රියාව පරිශීලකගෙන් ඒජන්තට අන්තර් ක්‍රියාවක් ලෙස දැකිය හැකි ය. ඒජන්තගෙන් ඒජන්තට අන්තර් ක්‍රියාවක් හඳුනාගෙන එම අන්තර් ක්‍රියාවෙහි මෙහෙයුම් භාවිත වන ආකාරය පැහැදිලි කරන්න.</p><p>(v) CCTV ආදාන, දත්ත සමුදාය වෙත සෘජුවම යැවීම වෙනුවට 2 වන ඒජන්ත මගින් යැවීමට එක් හේතුවක් දෙන්න.</p>",
            marks: 0,
            requiresAnswerBox: true,
            answerBoxSize: "xlarge"
          }
        ]
      }
];
export const paper2019_p2: Paper = {
  id: "past-paper-2019-p2",
  title: "A/L ICT Paper II - 2019",
  examName: {
    sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
    tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
    english: "General Certificate of Education (Adv. Level) Examination"
  },
  year: 2019,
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
      title: "A කොටස - ව්‍යුහගත රචනා",
      instructions: "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න.",
      questions: partA
    },
    partB: {
      title: "B කොටස - රචනා",
      instructions: "ඕනෑම ප්‍රශ්න හතරකට පමණක් පිළිතුරු සපයන්න.",
      questions: partB
    }
  }
};
