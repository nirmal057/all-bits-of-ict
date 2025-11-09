
import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
      id: "pq-2015-p2-A1",
      questionNumber: "1",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-A1a",
          label: "(a)",
          content: "<p>(i) වෙබ් අතරික්සුවක (browser) පෙන්වන, දී ඇති HTML කේතයේ ප්‍රතිදානය පහත කොටුවේ අඳින්න.</p>[CODE:html]<html>\n<body>\n<table border=1>\n<tr> <th>Designation</th> <th> Contact Telephone Numbers </th> </tr>\n<tr> <td rowspan=2> Principal</td> <td> 061-2223211 </td> </tr>\n<tr> <td> 067-5557772</td> </tr>\n<tr> <td> Vice Principal</td> <td> 061-5557771 </td> </tr>\n<tr> <td colspan=2> Common Phone Number: 019-2233445</td> </tr>\n</table>\n</body>\n</html>[/CODE]<p>(ii) ඉහත (i) හි HTML කේතයේ, වගුවේ මායිම් (borders) නොපෙන්වීමට අවශ්‍ය වෙනස්කම ලියන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2015-p2-A1b",
          label: "(b)",
          content: "<p>වෙබ් අතරික්සුවක් මගින් පහත දක්වා ඇති HTML කේත ඛණ්ඩ විදැහු (render) කරන ආකාරය ලියා දක්වන්න.<br/>(i) `&lt;abc&gt;Greetings!&lt;/abc&gt;`<br/>(ii) `&lt;/u&gt;Greetings!&lt;u&gt;`</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        },
        {
          id: "pq-2015-p2-A1c",
          label: "(c)",
          content: "<p>පහත දක්වා ඇති නීති, කාරක රීතිවලට අනුකූලව නිවැරදි ද නැතහොත් වැරදි ද යන්න දක්වන්න. යම් නීතියක් වැරදි නම් එහි නිවැරදි ආකාරය ද ලියා දක්වන්න.</p><p>(i) p {color: red}</p><p>p {font-type: Arial;}</p><p>(ii) body{color: red;}<br/>{background-color: yellow;}</p><p>(iii) h1, h3{color: blue;}</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        }
      ]
    },
    {
      id: "pq-2015-p2-A2",
      questionNumber: "2",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-A2a",
          label: "(a)",
          content: "<p>(i) ඉහත උපක්‍රමයෙහි 10₁₀ නිරූපණය (representation) කරන ආකාරය දක්වන්න.</p><p>(ii) ඉහත උපක්‍රමයෙහි -25₁₀ නිරූපණය කරන ආකාරය දක්වන්න.</p><p>(iii) ඉහත (i) හා (ii) හි ඔබ විසින් ලබා දෙන ලද නිරූපණ භාවිතයෙන් ඉහත උපක්‍රමය මගින් 10₁₀ - 25₁₀ ගණනය කරන අයුරු පහදා දෙන්න.</p><p>(iv) ඉහත (iii) කොටසින් ලබාගත් ප්‍රතිඵලය මුද්‍රණය කර ගැනීම සඳහා දශමය ආකාරයට පරිවර්තනය කර ගැනීමට අවශ්‍ය පියවර ලියා දක්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge"
        },
        {
          id: "pq-2015-p2-A2b",
          label: "(b)",
          content: "<p>බැංකුවක් තම ගනුදෙනුකරුවන්ට ඉතිරි කිරීම් හා ජංගම ගිණුම් පවත්වා ගැනීම, ස්වයංක්‍රීය ටෙලර් යන්ත්‍ර (ATM) සේවා, ණය ලබා දීම්, දේපල කල්බදු ගැනීම්, විදේශ මුදල් හුවමාරුව වැනි සේවා ලබාදේ. බැංකුව විසින් තම ගනුදෙනුකරුවන්ට ඔවුන්ගේ ගිණුම් පාලනය කර ගැනීමේ බලතල වැඩි වශයෙන් ලබා දීම සඳහා අන්තර්ජාල බැංකු සේවා හඳුන්වා දීමට තීරණය කර ඇත. මෙමගින් ගනුදෙනුකරුවන්ට තම ගිණුම්වල ශේෂය තහවුරු කර ගැනීම, බිල්පත් ගෙවීම්, වෙනත් ගිණුම් සඳහා අරමුදල් හුවමාරුව හා බැංකුව සමග සන්නිවේදනය යන පහසුකම් මාර්ගගතව ලබා ගැනීමට අවශ්‍ය පහසුකම් සැපයේ.</p><p>(i) බැංකු ගනුදෙනුකරුවන් අන්තර්ජාල බැංකු සේවා භාවිත කිරීමට පසුබට විය හැකි හේතු දෙකක් ලියන්න.</p><p>(ii) මෙම යෝජිත අන්තර්ජාල බැංකු සේවා සැපයීම B2C නම් ව්‍යාපාරික වර්ගයක් බව ඔබ පිළිගන්නේ ද? ඔබේ පිළිතුර සනාථ කරන්න.</p><p>(iii) සිය ගනුදෙනුකරුවන්ගෙන් ලැබෙන ණය ඉල්ලුම්පත්වලින් සැලකිය යුතු සංඛ්‍යාවක් මූලික විමර්ශනයේ දී ම ප්‍රතික්ෂේප වන බව බැංකුවට පෙනීගොස් ඇත. එම නිසා විශේෂඥ පද්ධතියක් (Expert system) මත පදනම්වූ ණය පෙර සැකසුම් මෙවලමක් ගනුදෙනුකරුවන්ට ලබා දීමෙන් බැංකු සේවකයින්ගේ කාලය ඉතිරි කර ගන්නා අතර ම ගනුදෙනුකරුවන්ගේ කලකිරීම් අවම කර ගත හැකි බව ද කළමනාකාරිත්වය සිතයි. මෙම අදහසට ඔබ එකඟ වන්නේ ද? ඔබේ පිළිතුර සනාථ කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge"
        }
      ]
    },
    {
      id: "pq-2015-p2-A3",
      questionNumber: "3",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-A3a",
          label: "(a)",
          content: "<p>“ශක්තිය මැවිය හැකි හෝ විනාශ කළ හැකි දෙයක් නොවේ. එය එක් ආකාරයක සිට තවත් ආකාරයකට මාරු කිරීම පමණක් කළ හැකි වේ.’” යැයි ඇල්බට් අයින්ස්ටයින් විසින් ගෙන හැර දක්වා ඇත.</p><p>(i) ශක්තිය එක් ආකාරයක සිට තවත් ආකාරයකට වෙනස් වීමේ ක්‍රියාවලිය සංවෘත පද්ධතියක් වන්නේ දැයි ලියා දක්වන්න.</p><p>(ii) ඉහත (a) (i) හි ලබා දුන් ඔබේ පිළිතුර සනාථ කිරීම සඳහා එක් කරුණක් ගෙන හැර දක්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        },
        {
          id: "pq-2015-p2-A3b",
          label: "(b)",
          content: "<p>b (i) හා b (ii) ප්‍රශ්නවලට පිළිතුරු සැපයීම සඳහා පහත දක්වා ඇති දත්ත අර්ථ දැක්වීමේ භාෂා (DDL) වගන්තිය සලකා බලන්න:</p><code>CREATE TABLE unit (\\n  instituteCode varchar(10) NOT NULL,\\n  unitCode varchar(10) NOT NULL,\\n  unitTitle varchar(50) DEFAULT NULL,\\n  PRIMARY KEY (instituteCode, unitCode),\\n  FOREIGN KEY (instituteCode) REFERENCES institute(instituteCode)\\n)</code><p>(i) මෙහි සඳහන් වගුවේ ප්‍රාථමික යතුර කුමක් ද?</p><p>(ii) ඉහත DDL හි භාවිත කර ඇති ඒකාබද්ධ සංරෝධක (integrity constraints) මොනවා ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        },
        {
          id: "pq-2015-p2-A3c",
          label: "(c)",
          content: "<p>පහත වගුව සලකා බලන්න:</p><p>[DIAGRAM:A table is shown with 4 columns: index, name, address, class. It contains 3 rows of student data.]</p><table><thead><tr><th>index</th><th>name</th><th>address</th><th>class</th></tr></thead><tbody><tr><td>1022</td><td>S.M.G.D. Dayasiri</td><td>No. 15, Peradeniya Road, Kandy</td><td>8 B</td></tr><tr><td>566</td><td>G.M.D. Priyangani</td><td>No. 147/7, Katugasthota Road, Kandy</td><td>11 C</td></tr><tr><td>923</td><td>F.D.C. Jayasingha</td><td>\"Sadasiri\", Colombo Road, Mawanella</td><td>10 B</td></tr></tbody></table><p>(i) ඉහත වගුවේ ගණනීයතාව (cardinality) කුමක් ද?</p><p>(ii) ඉහත වගුවේ තත්ත්වය (degree) කුමක් ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "small"
        }
      ]
    },
    {
      id: "pq-2015-p2-A4",
      questionNumber: "4",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-A4a",
          label: "(a)",
          content: "<p>පරිගණක පද්ධතියක මතකය බයිට යොමුගත අතර (byte addressable) එයට ඇත්තේ 4GB උපරිම භාවිත කළ හැකි මතක ප්‍රමාණයකි. එහි යොමු බසයේ (address bus) අවම පළල බිටුවලින් කොපමණ ද? ඔබේ ගණනය කිරීම් සියල්ල ම පැහැදිලි ව පෙන්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2015-p2-A4b",
          label: "(b)",
          content: "<p>මෙහෙයුම් පද්ධතියක් තුළ ක්‍රමලේඛයක් (program) හා ක්‍රියාවලියක් (process) අතර සම්බන්ධතාවය (relationship) කුමක් ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        },
        {
          id: "pq-2015-p2-A4c",
          label: "(c)",
          content: "<p>මෙහෙයුම් පද්ධතියක, සත් ක්‍රියාවලි තත්ත්ව ආකෘතියේ (seven state process model) \"ප්‍රතිහරණය කළ සහ රැඳී සිටින (swapped out and waiting)\" සහ \"ප්‍රතිහරණය කළ සහ අවහිර කළ (swapped out and blocked)\" යන තත්ත්ව පැවතීමේ අවශ්‍යතාව කුමක් ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        }
      ]
    }
  ];
  
const partB: StructuredQuestion[] = [
    {
      id: "pq-2015-p2-B1",
      questionNumber: "1",
      content: "",
      questionType: "essay",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-B1a",
          label: "(a)",
          content: "<p>දී ඇති සත්‍යතා වගුවක් සඳහා බූලියානු ප්‍රකාශනයක් ව්‍යුත්පන්න කරන අයුරු පැහැදිලි කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        },
        {
          id: "pq-2015-p2-B1b",
          label: "(b)",
          content: "<p>ගෘහස්ථ විදුලි රැහැන් ඇදීමේ දී පඩිපෙළක සවි කරනු ලබන විදුලි පහනක් ක්‍රියාත්මක කිරීම සඳහා පහත දැක්වෙන පරිපථය යොදා ගන්නා ලදී.</p><p>[DIAGRAM:A circuit diagram for a two-way switch. An AC power source 'P' is connected to two switches, S1 and S2. Both switches can connect to one of two terminals, X or Y. The light bulb 'L' is connected between the Y terminal of S1 and the X terminal of S2. The circuit is arranged such that the bulb lights up when both switches are in the same position (both X or both Y).]</p><p>ඉහත පරිපථයේ දැක්වෙන ලෙසට L විදුලි පහන ක්‍රියාත්මක කිරීම සඳහා පඩිපෙළෙහි පහළ සහ ඉහළ S1 සහ S2 ස්විච දෙකක් ස්ථාපිත කර ඇත. පඩිපෙළ පහළ දී S1 ස්විචය මගින් දල්වන ලද විදුලි පහන පඩිපෙළ ඉහළ දී S2 ස්විචය මගින් නිවා දැමීමට ද පඩිපෙළ ඉහළ දී S2 ස්විචය මගින් දල්වන ලද විදුලි පහන පඩිපෙළ පහළ දී S1 ස්විචය මගින් නිවා දැමීමට ද හැකි වේ. තව ද යම් ස්විචයක් මගින් දල්වන ලද L විදුලි පහන එම ස්විචය මගින් ම නිවා දැමීමට ද හැකි වේ. ඉහත පරිපථයේ ස්විචයක් X ස්ථානයට සහ Y ස්ථානයට සම්බන්ධ වී ඇති අවස්ථා සත්‍යතා අගයන් 1 සහ 0 මගින් පිළිවෙළින් නිරූපණය වන බව ද, L විදුලි පහන දැල්වී සහ නිවී ඇති අවස්ථා සත්‍යතා අගයන් 1 සහ 0 මගින් පිළිවෙළින් නිරූපණය වන බව ද උපකල්පනය කරන්න.</p><p>(i) ඉහත පරිපථයේ ක්‍රියාකාරිත්වය නිරූපණය කිරීම සඳහා සත්‍යතා වගුවක් ගොඩනගන්න.</p><p>(ii) ඉහත (i) කොටසේ දී ඔබ ලබාගත් සත්‍යතා වගුව නිරූපණය කිරීම සඳහා බූලියානු ප්‍රකාශනයක් ව්‍යුත්පන්න කරන්න.</p><p>(iii) ඉහත (ii) දී ලබා ගත් බූලියානු ප්‍රකාශනයේ කාර්යයට සමතුල්‍ය වන තාර්කික ද්වාරය කුමක් ද?</p><p>(iv) ඉහත (ii) කොටසේ දී ලබා ගත් බූලියානු ප්‍රකාශනය සඳහා NOT, AND සහ OR ද්වාර පමණක් භාවිත කරමින් තාර්කික පරිපථයක් ගොඩනගන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge"
        }
      ]
    }
  ];

export const paper2015_p2: Paper = {
    id: "past-paper-2015-p2",
    title: "A/L ICT Paper II - 2015",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2015,
    issuer: {
      sinhala: "ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව",
      tamil: "இலங்கைப் பரீட்சைத் திணைக்களம்",
      english: "Department of Examinations, Sri Lanka"
    },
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
        instructions: "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න. ඔබේ පිළිතුරු, ප්‍රශ්න පත්‍රයේ ඉඩ සලසා ඇති තැන්වල ලිවිය යුතු ය. දී ඇති ඉඩ ප්‍රමාණය පිළිතුරු ලිවීමට ප්‍රමාණවත් බව ද දීර්ඝ පිළිතුරු බලාපොරොත්තු නොවන බව ද සලකන්න.",
        questions: partA
      },
      partB: {
        title: "B කොටස - රචනා",
        instructions: "ඕනෑම ප්‍රශ්න හතරකට පමණක් පිළිතුරු සපයන්න.",
        questions: partB
      }
    }
  };
