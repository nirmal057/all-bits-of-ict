
import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
        id: "pq-2018-p2-1",
        questionNumber: "1",
        content: "",
        questionType: "structured",
        totalMarks: 0,
        subParts: [
            {
                id: "pq-2018-p2-1a-i",
                label: "(a) (i)",
                content: "<p>ප්‍රගමන රටා පත්‍රිකා [Cascading Style Sheets (CSS)] භාවිත කිරිමේ ප්‍රයෝජන දෙකක් සඳහන් කරන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "medium",
                relatedNoteId: "note-10-5-0"
            },
            {
                id: "pq-2018-p2-1a-ii",
                label: "(ii)",
                content: "<p>පහත දැක්වෙන HTML කේත ඛණ්ඩය වෙබ් අතරික්සුවක් මගින් විදහා දක්වන විට ලැඛෙන ප්‍රතිදානය ලියා දක්වන්න.</p><code><html>\\n<body>\\n<u> Important Sites </u>\\n<ul>\\n<li><a href=\"www.nie.lk/index.html\"> National Institute of Education </a></li>\\n<li><a href=\"www.doenets.lk/exam/index.html\"> Department of Examinations </a></li>\\n</ul>\\n</body>\\n</html></code>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-10-4-0"
            },
            {
                id: "pq-2018-p2-1a-iii",
                label: "(iii)",
                content: "<p>පහත දැක්වෙන HTML කේත ඛණ්ඩය වෙබ් අතරික්සුවක් මගින් විදහා දක්වන විට ලැඛෙන ප්‍රතිදානය ලියා දක්වන්න.</p><code><html>\\n<body>\\n<p>\\n<center> Department of Examinations <br> Pelawatta\\n<br> Battaramulla </center></p><hr>\\n</body>\\n</html></code>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-10-3-0"
            },
            {
                id: "pq-2018-p2-1b",
                label: "(b)",
                content: "<p>පහත දැක්වෙන HTML කේත ඛණ්ඩය සලකන්න:</p><code><body>\\n<h1> Introduction to Web Technologies </h1>\\n<h3> HTML </h3>\\n<p> HTML is the standard markup language for creating web pages </p>\\n</body></code><p>ඉහත කේත ඛණ්ඩයෙහි ඇති h1 සහ p මූලාංග සඳහා, පහත වගුවේ සඳහන් රටා යෙදීමට අවශ්‍ය අභ්‍යන්තර රටා (internal styles) ලියා දක්වන්න.</p>[DIAGRAM: A table showing CSS properties and values for h1 and p tags. h1: color blue, text-align center, font-family Arial. p: background-color Yellow, font-size 12px.]",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-10-5-0"
            },
            {
                id: "pq-2018-p2-1c",
                label: "(c)",
                content: "<p>වෙබ් අතිරික්සුවක් මගින් විදහා දක්වන පහත දැක්වෙන HTML පෝරමය සලකන්න.</p><p>මෙහි දැක්වෙන්නේ සිසුන් ලියාපදිංචි කිරීම සඳහා භාවිත වන ලියාපදිංචි කිරීමේ ආකෘති පත්‍රයකි. සිසුවාගේ නම, පාඨ ආදානයක් ලෙස ඇතුළත් කර, ගැහැනු පිරිමි බව තෝරා, දිස්ත්‍රික්කය තෝරා ඉන් පසුව Submit බොත්තම එබීම අවශ්‍ය වේ.</p><p>ආකෘති පත්‍රය ප්‍රදර්ශනය කිරීම සඳහා පහත දැක්වෙන කේත ඛණ්ඩයෙහි ඇති හිස්තැන් පුරවන්න.</p>[DIAGRAM: An image of a student registration web form with fields for Student Name (text input), Gender (radio buttons for Male/Female), and Selected District (a dropdown with Colombo, Jaffna, Matara). There is a Submit button at the end.]<br/><code><html>\\n<body>\\n<h3>Student Registration </h3>\\n<... action=\"register.php\" method=\"post\">\\n<div>\\nStudent Name <input ... = \"name\">\\n</div>\\n<br>\\n<div>\\nGender\\n<input ... =\"gtype\" ... =\"male\" checked> Male\\n<input ... = \"gtype\" ... =\"female\">\\nFemale\\n</div>\\n<br>\\n<div>\\nSelected District :\\n<... .= \"city\">\\n<option ... =\"Colombo\">...</option>\\n<option ... =\"Jaffna\">...</option>\\n<option ... =\"Matara\">...</option>\\n</...>\n</div>\\n<br>\\n<input ... name=\"submit\" ... =\"Submit\">\\n</...>\n</body>\\n</html>\\n</code>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "xlarge",
                relatedNoteId: "note-10-3-0"
            }
        ]
    },
    {
        id: "pq-2018-p2-2",
        questionNumber: "2",
        content: "",
        questionType: "structured",
        totalMarks: 0,
        subParts: [
            {
                id: "pq-2018-p2-2a",
                label: "(a)",
                content: "<p>පහත දැක්වෙන (i) - (viii) තෙක්, e-වාණිජ්‍යයට සම්බන්ධ එක් එක් ප්‍රකාශ ඛණ්ඩය සමග දී ඇති පද ලැයිස්තුවෙහි වඩාත් ම සුදුසු පදය ගළපන්න.</p><p><b>ලැයිස්තුව</b> = {බ්‍රික් සහ ක්ලික් (brick-and-click), අන්තර්ගතය ලබා දෙන්නා (content provider), e-වාණජ්‍යය (e-commerce), කාණ්ඩ ලෙස මිලදී ගැනීම (group purchasing), තොරතුරු තැරැව්කරු (information broker), මාර්ගගත වෙළෙඳපොළ (online marketplace), පියෝ බ්‍රික් (pure-brick), පියෝ ක්ලික් (pure-click), ප්‍රති වෙන්දේසිය (reverse auction), අතථ්‍ය ප්‍රජාව (virtual community), අතථ්‍ය වෙළෙඳ ප්‍රදර්ශනාගාරය (virtual storefront)}</p><p><b>ප්‍රකාශ ඛණ්ඩ:</b></p><p>(i) වෙබ් අඩවිය හරහා තෙවන පාර්ශ්වයක ව්‍යාපාරවලට (වෙනත් ව්‍යාපාර) භාණ්ඩ සහ සේවා විකිණීමට අවස්ථාව ලබා දී අලෙවියෙහි ප්‍රතිශතයක් ගාස්තුව ලෙස අයකර ගැනීම</p><p>(ii) මාර්ගගතව ලබා ගත හැකි නිතර අලුත් කෙරෙනු ලබන ප්‍රවෘත්ති, බ්ලොග් (blogs), වීඩියෝ වැනි දෑ සැපයිම</p><p>(iii) පොදු රුචිකත්වය සහ අදහස් හුවමාරු කර ගැනීමට අන්තර්ජාලය ඔස්සේ ඉඩ සැලසීම</p><p>(iv) පාරිභෝගික ඇණවුම් භාරගෙන සැකසීම, ව්‍යාපාර මෙහෙයවන්නාගේ වෙබ් ද්වාරය (web portal) හරහා සිදු කෙරෙන අතර, මුදල් ගෙවීමෙන් පසු භාණ්ඩ භාර දීම සිල්ලර වෙළෙඳුන් හා තොග වෙළදුන් මගින් සිදු කිරීම</p><p>(v) මාර්ගගත සාප්පුවක් මෙන්ම භෞතික සාප්පුවක් ද පැවතීම</p><p>(vi) ඕනෑම කෙනෙකුට ලබා ගත හැකි, අන්තර්ජාලයේ ඇති පාරිභෝගිකයන්ට අදාළ දත්ත එක්රැස් කොට විශ්ලේෂණය කර සාරාංශ ගත කිරීමෙන් පසු එම තොරතුරු අනෙකුත් පාර්ශ්වවලට අලෙවි කිරීමේ ව්‍යාපාරයකි</p><p>(vii) ගැනුම්කරුවන්ට භාණ්ඩ හා සේවා අලෙවි කිරීම සඳහා විකුණුම්කරුවන් එකිනෙකා අන්තර්ජාලය භාවිතයෙන් තරග කිරීම හා ඔවුන් එකිනෙකා අතර අඩු ලංසු තැබීම නිසා මිල ගණන් සාමාන්‍යයෙන් අඩු වීම</p><p>(viii) සාමාජිකයන්ගේ සාමුහික මිලදී ගැනීමේ ශක්තිය පදනම් කරගෙන අන්තර්ජාලයේ සිටින වෙළෙඳුන්ගෙන් වට්ටම් ලබා ගැනීම</p><p><b>සටහන:</b> ප්‍රකාශ ඛණ්ඩයෙහි අංකය ඉදිරියෙන් ගැළපෙන පදය පමණක් ලියන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "xlarge",
                relatedNoteId: "note-12-1-0"
            },
            {
                id: "pq-2018-p2-2b",
                label: "(b)",
                content: "<p>(i) 12₁₀ සංඛ්‍යාවෙහි දෙකෙහි අනුපූරකය (two's complement) බිටු 8ක් භාවිතයෙන් නිරූපණය වන ආකාරය ලියා දක්වන්න.</p><p>(ii) – 68₁₀ සංඛ්‍යාවෙහි දෙකෙහි අනුපූරකය බිටු 8ක් භාවිතයෙන් නිරූපණය වන ආකාරය ලියා දක්වන්න.</p><p>(iii) ඉහත (i) හා (ii) හි නිරූපණය භාවිතයෙන් – 68₁₀ + 12₁₀ ගණනය කරන්න.</p><p>(iv) පරිගණකයක අභ්‍යන්තර මෙහෙයුම් සඳහා දත්ත, දෙකෙහි අනුපූරකය ලෙස නිරූපණය කිරීමෙන් ලැඛෙන එක් වාසියක් සඳහන් කරන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "xlarge",
                relatedNoteId: "note-3-1-3"
            }
        ]
    },
    {
        id: "pq-2018-p2-3",
        questionNumber: "3",
        content: "",
        questionType: "structured",
        totalMarks: 0,
        subParts: [
            {
                id: "pq-2018-p2-3a",
                label: "(a)",
                content: "<p>පහත දක්වා ඇති භූතාර්ථ සම්බන්ධතා (ER) සටහන සලකන්න.</p>[DIAGRAM: An ER diagram with three entities: COMPANY (strong), STAFF (strong), and DEPENDANT (weak). COMPANY has attributes CompanyRegNo, Name, Address. STAFF has attributes StaffID, DateOfBirth, Name, Address, and Phone (a multi-valued attribute). DEPENDANT has attributes Relationship, Gender, Name, DateOfBirth. Relationships are: COMPANY 'Work' STAFF (1 to M), STAFF 'DEPENDANT_OF' DEPENDANT (1 to N).]<p>(i) අනෙකුත් උපලක්ෂණ (attributes) සමග සැසඳීමේ දී ‘Phone’ උපලක්ෂණය, වෙනස් සංකේතයකින් දක්වා ඇත්තේ ඇයි දැයි කෙටියෙන් පැහැදිලි කරන්න.</p><p>(ii) COMPANY සමග සැසඳීමේ දී DEPENDANT භූතාර්ථය (entity) වෙනස් සංකේතයකින් දක්වා ඇත්තේ ඇයි දැයි කෙටියෙන් පැහැදිලි කරන්න.</p><p>(iii) ඉහත දැක්වෙන භූතාර්ථ සම්බන්ධතා සටහන භාවිත කර පහත සම්බන්ධතා වගු ගොඩනගනු ලැබේ. එක් එක් වගුවෙහි ක්ෂේත්‍ර නාම දක්වා නොමැත.<br>COMPANY ( P .....)<br>STAFF ( Q .....)<br>STAFF_PHONE ( R .....)<br>DEPENDANT ( S .....)<br>එක් එක් වගුවෙහි දක්වා නොමැති ක්ෂේත්‍ර නාම හඳුනාගෙන P සිට S ඉදිරියෙහි ලියා දක්වන්න.</p><p>(iv) කාර්යමණ්ඩලයෙහි (STAFF) සියල්ලන්ගේම නම් සහ ලිපින ප්‍රදර්ශනය කිරීම සඳහා SQL ප්‍රකාශයක් ලියන්න.</p><p>(v) StaffID = 'E001124' වන කාර්යමණ්ඩල සාමාජිකයාගේ යැපෙන්නන් (DEPENDANT) ගේ නම් ප්‍රදර්ශනය කිරීම සඳහා SQL ප්‍රකාශයක් ලියන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "xlarge",
                relatedNoteId: "note-8-2-0"
            },
            {
                id: "pq-2018-p2-3b",
                label: "(b)",
                content: "<p>(i) පහත දැක්වෙන දත්ත ගැලීම් සටහනෙහි (DFD) ඇති මූලික දෝෂයක් හඳුනාගෙන පැහැදිලි කරන්න.</p>[DIAGRAM: A Data Flow Diagram showing two processes. Process 1.0 'compute net pay' takes 'gross pay' as input and produces 'net pay'. Process 2.0 'process pay cheque' takes 'net pay' as input and produces 'pay cheque' which goes to the 'employee' external entity. Data stores 'allowances and deductions' and 'salary' have arrows pointing out but not into any process.]<p>(ii) මෘදුකාංග ඒජන්නවරුන්ට සම්බන්ධ පහත දැක්වෙන එක් එක් ප්‍රකාශය සත්‍ය ද අසත්‍ය ද යන වග ලියා දක්වන්න.<br> (1) මෘදුකාංග ඒජන්තවරයකුට (software agent) තම අරමුණු කරා යාමේ දී අවම අධීක්ෂණය යටතේ හෝ සෘජු අධීක්ෂණයකින් තොරව හෝ කාර්ය සිදු කළ හැක.<br>(2) පරිශීලකයකුගේ සෘජු අධීක්ෂණයකින් තොරව මෘදුකාංග යෙදුම්වලට ඒජන්තවරයකු සමග අන්තර්ක්‍රියාවේ යෙදිය හැක.<br>(3) පරිශීලකයකුට ඒජන්තවරුන්ගෙන් සෘජුවම යම් ගැටලුවකට පිළිතුරු ලබා ගත හැක.<br>(4) බහු-ඒජන්ත පද්ධතියක් යනු එක් එක් භූතාර්ථයෙහි තනි හැකියා අභිබවා යන ගැටළුවලට පිළිතුරු ලබා ගැනීම සඳහා එක්ව කටයුතු කරනු ලබන ඒජන්තවරු ලෙස හැඳින්වෙන ගැටළු විසඳීමේ භූතාර්ථ ජාලයකි.<br>(5) බහු-ඒජන්ත පද්ධතියකදී, පද්ධතියෙහි අරමුණු ඉටු කර ගැනීම සඳහා තනි ඒජන්තවරු එකිනෙකා තරග කිරීම හෝ සහයෝගීව කටයුතු කිරීම හෝ සිදු වේ.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "xlarge",
                relatedNoteId: "note-7-6-0"
            }
        ]
    },
    {
        id: "pq-2018-p2-4",
        questionNumber: "4",
        content: "",
        questionType: "structured",
        totalMarks: 0,
        subParts: [
            {
                id: "pq-2018-p2-4a",
                label: "(a)",
                content: "<p>පරිගණක පද්ධතියක අමුර්ථ ස්තර (abstract layers) එකිනෙකට සම්බන්ධ වන ආකාරය පෙන්වන පහත දැක්වෙන රූපසටහන සලකන්න.</p>[DIAGRAM: A layered architecture diagram. Top layer has 'User 1', 'User 2', 'User 3'...'User n'. Below that is a layer labeled A. Below A are 'Assembler', 'Word Processor', 'Database System'. This entire group points down to a layer labeled B. Layer B points to a layer labeled C. Layer C points to the bottom layer labeled D.]<p>A, B, C සහ D යන ලේඛලවලට අදාළ නිවැරදි පද පහත ලැයිස්තුවෙන් තෝරා ලියන්න.</p><p><b>ලැයිස්තුව :</b> {සම්පාදකය (compiler), පරිගණක දෘඪාංග, ජීවාංග, මෙහෙයුම් පද්ධතිය, පද්ධති/යෙදුම් ක්‍රමලේඛ}</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-5-1-0"
            },
            {
                id: "pq-2018-p2-4b",
                label: "(b)",
                content: "<p>පරිගණකයක් පණගැන්වූ විට (switched on) සිදුවන මෙහෙයුම් විස්තර කිරීමට පහත ප්‍රකාශවලින් හතරක් නිවැරදිව පෙළ ගස්වන්න.</p><p>(සැ.යු.: පහත ප්‍රකාශ අතුරෙන් දෙකක් අවශ්‍ය නොවේ.)</p><p>A – මූලික ආදාන ප්‍රතිදාන පද්ධතිය (BIOS) විසින් මෙහෙයුම් පද්ධතියේ ගොනු ප්‍රධාන මතකයට පිටපත් කිරීමෙන් පසු මෙහෙයුම් පද්ධතිය ක්‍රියාත්මක වීම ඇරඹේ.</p><p>B – මූලික ආදාන ප්‍රතිදාන පද්ධතිය CMOS චිපයෙන්, මෙහෙයුම් පද්ධතිය සොයා ගත හැකි ස්ථානය ලබා ගනියි.</p><p>C - සම්පාදකය (compiler) වැඩ අරඹයි.</p><p>D – මතකයේ ඇති දෑ දෘඪ ඩිස්කයට ප්‍රතිහරණය (swap) වේ.</p><p>E – මෙහෙයුම් පද්ධතිය විසින් උපාංග ක්‍රියාකරවීමට අවශ්‍ය උපක්‍රම ධාවක (device drivers) ප්‍රවේශනය (load) කරනු ලබන අතර ඉන්පසු පරිශීලකයාට පරිගණකයට පිවිසිය හැකි පිරුම් අතුරු මුහුණත (login interface) ලබාදේ.</p><p>F – හෝරා ස්පන්ද (clock ticks) කිහිපයකින් ක්‍රියාරම්භක වූ මධ්‍ය සැකසුම් ඒකකය (CPU), මූලික ආදාන ප්‍රතිදාන පද්ධතියෙහි (BIOS) බල ගැන්වුම් ස්වයං පරික්ෂා (Power On Self Test) ඇතුළත් ආරම්භක ක්‍රමලේඛයෙහි උපදෙස් ක්‍රියාත්මක කරයි.</p><p>මෙහෙයුම සිදුවන අනුපිළිවෙළ වන්නේ: (අදාළ අකුරුවලින් කොටු පුරවන්න.)</p>[DIAGRAM: Four empty boxes in a row connected by arrows, for the user to fill in the sequence.]",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-2-4-2"
            },
            {
                id: "pq-2018-p2-4c",
                label: "(c)",
                content: "<p>බහුකාර්ය මෙහෙයුම් පද්ධතියක් (multi-tasking operating system) සහිත පරිගණකයක ධාවනය වන්නාවූ ක්‍රියාවලියකට (process) සිදු විය හැකි අවස්ථා සංක්‍රාන්ති (state transitions) පහත රූප සටහනෙහි පෙන්වා ඇත.</p>[DIAGRAM: A process state transition diagram. States are New, Ready, Running, Waiting, Terminated. Transitions are shown with arrows. Admitted (New to Ready), Exit (Running to Terminated), and labeled transitions A (Ready to Running), B (Running to Ready), C (Running to Waiting), D (Waiting to Ready).]<p>(i) A, B, C සහ D ලේබලවලින් දක්වන සංක්‍රාන්ති ක්‍රියාරම්භක (transition triggers) දී ඇති ලැයිස්තුවෙන් තෝරා ලියන්න.</p><p><b>ලැයිස්තුව</b> = {අතුරු බිඳුම (interrupt), ආදාන/ප්‍රතිදාන හා සිද්ධි (event) නිම කිරීම, ආදාන/ප්‍රතිදාන සඳහා හෝ සිද්ධියක් සඳහා හෝ බලා සිටීම, නියමකාරනිය මගින් තෝරා යැවීම (scheduler dispatch)}</p><p>(ii) ඉහත ක්‍රියාවලියට අදාළව පහත සංක්‍රාන්ති ක්‍රියාරම්භකයට තුඩු දිය හැකි එක් හේතුවක් දෙන්න.</p><p><b>අතුරු බිඳුම:</b></p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-5-3-1"
            },
            {
                id: "pq-2018-p2-4d",
                label: "(d)",
                content: "<p>(i) එක්තරා පරිගණකයක භෞතික මතකයේ (physical memory) මුළු ධාරිතාව 4GB වේ. එම මතකයේ රාමුවක (frame) විශාලත්වය 4KB වේ. භෞතික මතකයේ ඇති මුළු රාමු සංඛ්‍යාව ගණනය කර දක්වන්න.</p><p>(ii) මෙහෙයුම් පද්ධතිය, පරිගණකයේ ධාවනය වන එක් එක් ක්‍රියාවලියක් (process) සඳහා පිටු වගුව (page table) නම් වූ දත්ත ව්‍යුහයක් (data structure) භාවිත කරයි. එම දත්ත ව්‍යුහය භාවිත වන්නේ කුමක් සඳහා ද?</p><p>(iii) භෞතික මතකයේ ධාරිතාව සලකන විට, ඉහත පරිගණකයේ අතථ්‍යරූපී මතක (virtual memory) තාක්ෂණය භාවිත කිරීමෙන් ලැඛෙන වාසිය කුමක් ද?</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-5-4-0"
            }
        ]
    }
];

const partB: StructuredQuestion[] = [
    {
        id: "pq-2018-p2-5",
        questionNumber: "5",
        content: "<p>A, B සහ C නම් ආදාන තුනක් සහ Z නම් එක් ප්‍රතිදානයක් සහිත සංඛ්‍යාංක පද්ධතියක් සඳහා තර්කන පරිපථයක් ස්ථාපනය කිරීමට අවශ්‍ය යැයි සිතන්න. එහි හැසිරීම පහත පරිදි වේ.</p><p>ආදානය C=1 නම් Z ප්‍රතිදානය A හි අගය ගනී.</p><p>ආදානය C=0 නම් Z ප්‍රතිදානය B හි අගය ගනී.</p>",
        questionType: "essay",
        totalMarks: 0,
        subParts: [
            {
                id: "pq-2018-p2-5a",
                label: "(a)",
                content: "<p>Z ප්‍රතිදානය සඳහා සත්‍යතා වගුව ලබා ගන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "medium",
                relatedNoteId: "note-4-3-0"
            },
            {
                id: "pq-2018-p2-5b",
                label: "(b)",
                content: "<p>Z සඳහා ගුණිතයන්ගේ එකතුව (sum of products) හෝ එකතුවල ගුණිතය (product of sums) හෝ ආකාරයට බූලියානු ප්‍රකාශනයක් ලියන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "medium",
                relatedNoteId: "note-4-2-1"
            },
            {
                id: "pq-2018-p2-5c",
                label: "(c)",
                content: "<p>ඉහත (b) හි Z සඳහා ඔබ ලබා ගත් බූලියනු ප්‍රකාශනය සුළු කරන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "medium",
                relatedNoteId: "note-4-2-1"
            },
            {
                id: "pq-2018-p2-5d",
                label: "(d)",
                content: "<p>ඉහත (c) හි සුළු කරන ලද ප්‍රකාශනය භාවිත කර පද්ධතිය සඳහා ආදාන දෙකක් සහිත NAND ද්වාර පමණක් හෝ ආදාන දෙකක් සහිත NOR ද්වාර පමණක් හෝ භාවිත කර තර්කන පරිපථයක් ගොඩනගන්න.</p>",
                marks: 0,
                requiresAnswerBox: true,
                answerBoxSize: "large",
                relatedNoteId: "note-4-1-0"
            }
        ]
    }
];

export const paper2018_p2: Paper = {
  id: "al-ict-paper-2018-p2",
  title: "A/L ICT Paper II - 2018",
  examName: {
    sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
    tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
    english: "General Certificate of Education (Adv. Level) Examination",
  },
  year: 2018,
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

    