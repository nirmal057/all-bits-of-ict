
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
          content: "<p>වෙබ් යෙදුමක් මගින් පාඨ පණිවුඩ (text messages) යැවීම සඳහා සංවර්ධනය කරන ලද, පහත රූපයෙන් පෙන්වා ඇති වෙබ් පෝරමය (web form) සලකා බලන්න:</p><p>[DIAGRAM:A web form titled 'Send Text Message' is shown. It has a paragraph 'Fill in all the fields and click Send Message'. Below this are two input fields: a text box for 'Phone No.:' and a larger text area for 'Message:'. At the bottom is a button labeled 'Send your message'.]</p><p>පහත දක්වා ඇති අර්ධ HTML කේත ඛණ්ඩය (partial code) ඉහත වෙබ් පෝරමය ජනනය කිරීම සඳහා සකසා ඇත. ඉහත පෝරමය විදැහු කිරීමට එම කේත ඛණ්ඩය සම්පූර්ණ කරන්න.</p><code>&lt;h2&gt;Send Text Message&lt;/h2&gt;\\n&lt;p&gt;Fill in all the fields and click Send Message&lt;/p&gt;\\n&lt;form action=\\"\\" method=\\"POST\\"&gt;\\n  &lt;div class = \\"a\\"&gt;\\n    &lt;div class = \\"l\\"&gt; Phone No.: &lt;/div&gt;\\n    &lt;div class = \\"r\\"&gt;&lt;input type=................... name=\\"phone\\" size=\\"20\\"&gt;&lt;/div&gt;\\n  &lt;/div&gt;\\n  &lt;div class = \\"a\\"&gt;\\n    &lt;div class = \\"l\\"&gt;Message:&lt;/div&gt;\\n    &lt;div class = \\"r\\"&gt;&lt;................... name=\\"message\\" rows=\\"7\\" cols=\\"30\\"&gt;\\n    &lt;/...................&gt;&lt;/div&gt;\\n  &lt;/div&gt;\\n  &lt;div class = \\"a\\"&gt;\\n    &lt;div class = \\"r\\"&gt;&lt;input type=\\"submit\\" value=...................&gt;&lt;/div&gt;\\n  &lt;/div&gt;\\n&lt;/form&gt;</code>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-10-3-0"
        },
        {
          id: "pq-2015-p2-A1b",
          label: "(b)",
          content: "<p>පාසලක ඡායාරූපයක් අඩංගු වෙබ් පිටුවක් විදැහු කිරීම සඳහා නිවැරදි කාරක රීති භාවිත කරමින් සුනිෂ්පන්න (well formed) HTML කේතයක් සංවර්ධනය කර ඇත. එහෙත් වෙබ් අතරික්සුව (web browser) මගින් පාසලේ පිංතූරය විදැහු නොවන අතර alt උපලක්ෂණය සඳහා පාඨ (text) ලෙස ලබා දී තිබූ “School” පමණක් ප්‍රදර්ශනය විය. මෙම චර්යාව පැවතීම සඳහා හේතු දෙකක් දක්වන්න.</p><p>(i) ....................................</p><p>(ii) ....................................</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-10-3-0"
        },
        {
          id: "pq-2015-p2-A1c",
          label: "(c)",
          content: "<p>පහත දක්වා ඇති නීති, කාරක රීතිවලට අනුකූලව නිවැරදි ද නැතහොත් වැරදි ද යන්න දක්වන්න. යම් නීතියක් වැරදි නම් එහි නිවැරදි ආකාරය ද ලියා දක්වන්න.</p><p>(i) p {color: red}</p><p>p {font-type: Arial;}</p><p>(ii) body{color: red;}<br/>{background-color: yellow;}</p><p>(iii) h1, h3{color: blue;}</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-10-5-0"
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
          content: "<p>එක්තරා සංඛ්‍යාංක උපක්‍රමයක (digital device) නිඛිල නිරූපණය කරනු ලබන්නේ බිටු 8 හි දෙකෙහි අනුපූරක ආකාරයට යැයි උපකල්පනය කරන්න. කෙසේ වෙතත් ආගණනයන්හි ප්‍රතිඵල දශමය ආකාරයෙන් මුද්‍රණය කරනු ලැබේ.</p><p>(i) ඉහත උපක්‍රමයෙහි 10₁₀ නිරූපණය (representation) කරන ආකාරය දක්වන්න.</p><p>(ii) ඉහත උපක්‍රමයෙහි -25₁₀ නිරූපණය කරන ආකාරය දක්වන්න.</p><p>(iii) ඉහත (i) හා (ii) හි ඔබ විසින් ලබා දෙන ලද නිරූපණ භාවිතයෙන් ඉහත උපක්‍රමය මගින් 10₁₀ - 25₁₀ ගණනය කරන අයුරු පහදා දෙන්න.</p><p>(iv) ඉහත (iii) කොටසින් ලබාගත් ප්‍රතිඵලය මුද්‍රණය කර ගැනීම සඳහා දශමය ආකාරයට පරිවර්තනය කර ගැනීමට අවශ්‍ය පියවර ලියා දක්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge",
          relatedNoteId: "note-3-1-3"
        },
        {
          id: "pq-2015-p2-A2b",
          label: "(b)",
          content: "<p>බැංකුවක් තම ගනුදෙනුකරුවන්ට ඉතිරි කිරීම් හා ජංගම ගිණුම් පවත්වා ගැනීම, ස්වයංක්‍රීය ටෙලර් යන්ත්‍ර (ATM) සේවා, ණය ලබා දීම්, දේපල කල්බදු ගැනීම්, විදේශ මුදල් හුවමාරුව වැනි සේවා ලබාදේ. බැංකුව විසින් තම ගනුදෙනුකරුවන්ට ඔවුන්ගේ ගිණුම් පාලනය කර ගැනීමේ බලතල වැඩි වශයෙන් ලබා දීම සඳහා අන්තර්ජාල බැංකු සේවා හඳුන්වා දීමට තීරණය කර ඇත. මෙමගින් ගනුදෙනුකරුවන්ට තම ගිණුම්වල ශේෂය තහවුරු කර ගැනීම, බිල්පත් ගෙවීම්, වෙනත් ගිණුම් සඳහා අරමුදල් හුවමාරුව හා බැංකුව සමග සන්නිවේදනය යන පහසුකම් මාර්ගගතව ලබා ගැනීමට අවශ්‍ය පහසුකම් සැපයේ.</p><p>(i) බැංකු ගනුදෙනුකරුවන් අන්තර්ජාල බැංකු සේවා භාවිත කිරීමට පසුබට විය හැකි හේතු දෙකක් ලියන්න.</p><p>(ii) මෙම යෝජිත අන්තර්ජාල බැංකු සේවා සැපයීම B2C නම් ව්‍යාපාරික වර්ගයක් බව ඔබ පිළිගන්නේ ද? ඔබේ පිළිතුර සනාථ කරන්න.</p><p>(iii) සිය ගනුදෙනුකරුවන්ගෙන් ලැබෙන ණය ඉල්ලුම්පත්වලින් සැලකිය යුතු සංඛ්‍යාවක් මූලික විමර්ශනයේ දී ම ප්‍රතික්ෂේප වන බව බැංකුවට පෙනීගොස් ඇත. එම නිසා විශේෂඥ පද්ධතියක් (Expert system) මත පදනම්වූ ණය පෙර සැකසුම් මෙවලමක් ගනුදෙනුකරුවන්ට ලබා දීමෙන් බැංකු සේවකයින්ගේ කාලය ඉතිරි කර ගන්නා අතර ම ගනුදෙනුකරුවන්ගේ කලකිරීම් අවම කර ගත හැකි බව ද කළමනාකාරිත්වය සිතයි. මෙම අදහසට ඔබ එකඟ වන්නේ ද? ඔබේ පිළිතුර සනාථ කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge",
          relatedNoteId: "note-12-1-0"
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
          answerBoxSize: "medium",
          relatedNoteId: "note-7-1-0"
        },
        {
          id: "pq-2015-p2-A3b",
          label: "(b)",
          content: "<p>b (i) හා b (ii) ප්‍රශ්නවලට පිළිතුරු සැපයීම සඳහා පහත දක්වා ඇති දත්ත අර්ථ දැක්වීමේ භාෂා (DDL) වගන්තිය සලකා බලන්න:</p><code>CREATE TABLE unit (\\n  instituteCode varchar(10) NOT NULL,\\n  unitCode varchar(10) NOT NULL,\\n  unitTitle varchar(50) DEFAULT NULL,\\n  PRIMARY KEY (instituteCode, unitCode),\\n  FOREIGN KEY (instituteCode) REFERENCES institute(instituteCode)\\n)</code><p>(i) මෙහි සඳහන් වගුවේ ප්‍රාථමික යතුර කුමක් ද?</p><p>(ii) ඉහත DDL හි භාවිත කර ඇති ඒකාබද්ධ සංරෝධක (integrity constraints) මොනවා ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-8-6-0"
        },
        {
          id: "pq-2015-p2-A3c",
          label: "(c)",
          content: "<p>පහත වගුව සලකා බලන්න:</p><p>[DIAGRAM:A table is shown with 4 columns: index, name, address, class. It contains 3 rows of student data.]</p><table><thead><tr><th>index</th><th>name</th><th>address</th><th>class</th></tr></thead><tbody><tr><td>1022</td><td>S.M.G.D. Dayasiri</td><td>No. 15, Peradeniya Road, Kandy</td><td>8 B</td></tr><tr><td>566</td><td>G.M.D. Priyangani</td><td>No. 147/7, Katugasthota Road, Kandy</td><td>11 C</td></tr><tr><td>923</td><td>F.D.C. Jayasingha</td><td>\"Sadasiri\", Colombo Road, Mawanella</td><td>10 B</td></tr></tbody></table><p>(i) ඉහත වගුවේ ගණනීයතාව (cardinality) කුමක් ද?</p><p>(ii) ඉහත වගුවේ තත්ත්වය (degree) කුමක් ද?</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "small",
          relatedNoteId: "note-8-2-0"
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
          content: "<p>බිටු 32 හි පරිගණකයක බයිට යොමුගත කළ හැකි (byte addressable) ප්‍රධාන මතකයක් ඇත. මෙම පරිගණකය, එහි මතකයේ ඇති ඕනෑම බයිටයකට ප්‍රවේශ වීම සඳහා බිටු 32 හි යොමු භාවිත කරයි. මෙම පද්ධතියේ ප්‍රධාන මතකය ගිගා බයිට 8 ක මතකයකින් ප්‍රතිස්ථාපනය කළ පසුවත් යම් ක්‍රියාවලියක් සඳහා භාවිත කළ හැක්කේ උපරිම වශයෙන් ගිගා බයිට 4 ක මතකයක් බව නිරීක්ෂණය කරන ලදී. මෙසේ සිදු වන්නේ ඇයි දැයි සියලු ගණනය කිරීම් සමගින් පහදා දෙන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-2-2-3"
        },
        {
          id: "pq-2015-p2-A4b",
          label: "(b)",
          content: "<p>ක්‍රියාවලි නියමකරණය (process scheduling) සඳහා එක්තරා මෙහෙයුම් පද්ධතියක් අවස්ථා හතේ ක්‍රියාවලි සංක්‍රාන්ති ආකෘතිය (seven state process transition model) භාවිත කරයි. දෙන ලද ක්‍රියාවලියක් ධාවන (Running) තත්ත්වයේ දැනට පවතී. මෙම ක්‍රියාවලියට ඊළඟට පත්විය හැකි නිවැරදි තත්ත්වය හා සංක්‍රාන්තිය සඳහා වන කොන්දේසිය යොදා පහත දැක්වෙන වගුව සම්පූර්ණ කරන්න.</p><table><thead><tr><th>වර්තමාන තත්වය</th><th>ඊළඟට පත්විය හැකි තත්වය</th><th>සංක්‍රාන්තිය සඳහා වන කොන්දේසිය</th></tr></thead><tbody><tr><td>ධාවන</td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr></tbody></table>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-5-3-1"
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
      relatedNoteId: "note-4-3-0",
      subParts: [
        {
          id: "pq-2015-p2-B1a",
          label: "(a)",
          content: "<p>දී ඇති සත්‍යතා වගුවක් සඳහා බූලියානු ප්‍රකාශනයක් ව්‍යුත්පන්න කරන අයුරු පැහැදිලි කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-4-2-1"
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
    },
    {
      id: "pq-2015-p2-B2",
      questionNumber: "2",
      content: "",
      questionType: "essay",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-B2a",
          label: "(a)",
          content: "<p>125.214.169.218 යන IP ලිපිනය www.doenets.lk සේවාදායකය (server) සඳහා පවරා ඇත. ping 125.214.169.218 විධානය A නම් යන්ත්‍රයක සිට නිකුත් කළ විට 20ms වට චාරිකා කාලයක් (round trip time (RTT)) වාර්තා විය. කෙසේ වෙතත් මද වෙලාවකට පසු ping www.doenets.lk විධානය A නම් යන්ත්‍රයේ සිට ම ලබා දුන් විට දෝෂයක් ඇති බව වාර්තා විය.</p><p>(i) ඉහත සංසිද්ධිය විස්තර කිරීමට සේවාදායකය, A යන්ත්‍රය හා අවශ්‍ය වන අනෙකුත් උපකරණ ඇතුළත් ව ජාල සටහනක් අඳින්න.</p><p>(ii) ඉහත චර්යාව පැවැතීම සඳහා හේතු දෙකක් හඳුනාගෙන මේවා ඉහත (a) (i) කොටස සඳහා අඳින ලද ජාල සටහන භාවිත කරමින් පැහැදිලි කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-6-9-0"
        },
        {
          id: "pq-2015-p2-B2b",
          label: "(b)",
          content: "<p>කිසියම් සංවිධානයකට වෙන් කරන ලද එක් පොදු (public) ලිපිනයක් පමණක් පවතින අතර එය 192.248.17.1 වේ. මෙම සංවිධානය සතු පරිගණක 100 කින් සමන්විත වූ ස්ථානීය පෙදෙස් ජාලයක (LAN) ඇති පරිගණක මගින් වෙබ් අතරික්සීමට (web browsing) ඉඩ ලබාදීමට මෙම සංවිධානය තීරණය කර තිබේ. තව ද මෙම සංවිධානය එහි අන්තර්ජාල සම්බන්ධතාවයේ භාවිතාව ප්‍රශස්ත මට්ටමකට ගෙන ඒමට අදහස් කර ඇත්තේ හැකිතාක් දුරට සම්බන්ධතාව (link) මත පවතින තදබදය අඩු කිරීමෙනි. ඉහත අවශ්‍යතා තෘප්ත කිරීම පිණිස ජාල සටහනක් අඳින්න. ඔබ විසින් ගන්නා ලද ප්‍රධාන තීරණ පැහැදිලි කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-6-12-0"
        }
      ]
    },
    {
      id: "pq-2015-p2-B3",
      questionNumber: "3",
      content: "<p>තොරතුරු තාක්ෂණය පිලිබඳ ජාතික සරසවිය, පිළිගත් විශ්වවිද්‍යාලයකි. මෙම ආයතනය මගින් ප්‍රථම හා පශ්චාත් උපාධි වැඩසටහන්, ඩිප්ලෝමා, තොරතුරු තාක්ෂණය සහ ව්‍යාපාර කළමනාකරණය පිළිබඳ කෙටි පාඨමාලා පවත්වනු ලබයි. ශිෂ්‍ය කේන්ද්‍රීය අන්තර් ක්‍රියාකාරී ඉගෙනුම් පරිසරයක් ලබාදෙන ලෙස සැලසුම් කරන ලද නවින පරිගණක විද්‍යාගාර සහ නවීන පන්තිකාමර ඉහත පාඨමාලා පැවැත්වීම සඳහා යොදා ගනු ලබයි. ඈත පළාත්වලින් ලැබෙන විමසීමේ ප්‍රමාණය වැඩිවීම මගින් මෙම ආයතනයේ නාමය, රටපුරා ජනප්‍රිය වී ඇති බව මෙම විශ්වවිද්‍යාලයේ කළමනාකාරිත්වය වටහා ගෙන ඇත. තවදුරටත් මෑතක දී කරන ලද අධ්‍යයනයකින් හෙළිදරව් වී ඇත්තේ කාර්යබහුල කාර්ය සටහනකට (busy work schedule) අනුව වැඩ කරන අධ්‍යාපනයට වැය කළ හැකි කාලය සීමාසහිත වූ වෘත්තිකයන් අතර ද ඩිප්ලෝමා හා කෙටි පාඨමාලා ඉතා ජනප්‍රිය බව ය. එම නිසා නව අගයන් එකතු කරන ලද සේවා සැපසීම සහ නව වෙළෙඳපොළ ඇඳා ගැනීම යන අරමුණු සහිත ව දුරස්ථ අධ්‍යාපන වැඩසටහන් යෝජනා කර ඇත.</p>",
      questionType: "essay",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-B3a",
          label: "(a)",
          content: "<p>ඉහත දුරස්ථ අධ්‍යාපන වැඩසටහන ක්‍රියාත්මක කිරීම සඳහා තොරතුරු හා සන්නිවේදන තාක්ෂණය මත පදනම් වූ පද්ධතියක් යෝජනා කරන්න. සරල සටහනක් මගින් එහි ප්‍රධාන කොටස් විස්තර කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-1-6-0"
        },
        {
          id: "pq-2015-p2-B3b",
          label: "(b)",
          content: "<p>යෝජිත පද්ධතියේ වාසි තුනක් පැහැදිලි කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-1-7-1"
        },
        {
          id: "pq-2015-p2-B3c",
          label: "(c)",
          content: "<p>යෝජිත පද්ධතියේ අභියෝග තුනක් සාකච්ඡා කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-1-7-2"
        },
        {
          id: "pq-2015-p2-B3d",
          label: "(d)",
          content: "<p>ඉහත දක්වා ඇති සමහර අභියෝග නියෝජිත තාක්ෂණය පාදක වූ ක්‍රමෝපාය මගින් ජයගත හැකි බව විශ්වවිද්‍යාලීය කළමනාකාරිත්වය සිතයි. මෙම වගන්තිය සමග ඔබ එකඟ වන්නේ ද? ඔබේ පිළිතුර සනාථ කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-13-2-0"
        }
      ]
    },
    {
      id: "pq-2015-p2-B4",
      questionNumber: "4",
      content: "",
      questionType: "essay",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2015-p2-B4a",
          label: "(a)",
          content: "<p>පහත සඳහන් ක්‍රමලේඛනය ක්‍රියාත්මක වන විට පයිතන් අර්ථවින්‍යාසකයක් (interpreter) මගින් කරනු ලබන කාර්යය පැහැදිලි කරන්න. විචල්‍ය (variables) සඳහා පවරනු ලැබූ ප්‍රරූප (types) හා ප්‍රරූප පරිවර්තනයන් ඔබේ පැහැදිලි කිරීම තුළ අඩංගු විය යුතු ය.</p>[CODE:python]a = 4\\nb = 4.7\\nc = a + b[/CODE]",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-9-7-0"
        },
        {
          id: "pq-2015-p2-B4b",
          label: "(b)",
          content: "<p>පහත සඳහන් ක්‍රමලේඛනයේ ඇති වගන්ති ක්‍රියාත්මක කිරීමේ දී කුමක් සිදුවේ දැයි විස්තර කරන්න.</p>[CODE:python]total = 0.0\\nx = float(input(\"Enter a number:\"))\\nwhile x > 0:\\n  total = total + x\\n  x = float(input(\"Enter a number:\"))\\nprint(total)[/CODE]",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-9-8-5"
        },
        {
          id: "pq-2015-p2-B4c",
          label: "(c)",
          content: "<p>දෙන ලද නිඛිල (integers) සංඛ්‍යා දහයක උපරිම අගය සොයා එය ප්‍රදර්ශනය කිරීම සඳහා පයිතන් ක්‍රමලේඛනයක් ලිවීමට ඔඛෙන් ඉල්ලීමක් කරනු ලැබේ. ක්‍රමලේඛනය මගින් වරකට එක බැගින් නිඛිලයන් කියවිය යුතු වේ.</p><p>(i) ඉහත ගැටළුව විසඳීම සඳහා ඇල්ගොරිතමයක් ගැලීම් සටහනක් ඇසුරෙන් යෝජනා කරන්න.</p><p>(ii) ඉහත c (i) මගින් යෝජනා කරනු ලැබූ ඔබගේ ගැලීම් සටහන ස්ථාපිත කිරීම සඳහා පයිතන් ක්‍රමලේඛනයක් ලියන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge",
          relatedNoteId: "note-9-3-1"
        }
      ]
    },
    {
      id: "pq-2015-p2-B5",
      questionNumber: "5",
      content: "<p>“DR Chemists” නම් ඔසුසල රෝගීන් සඳහා ඛෙහෙත් විකුණනු ලැබේ. ඛෙහෙත් මිල දී ගැනීම සඳහා රෝගියකු විසින් ඛෙහෙත් තුන්ඩුවක් ඔසුසලේ සිටින ඖෂධවේදියෙකුට ඉදිරිපත් කළ යුතු වේ. වෛද්‍යවරයකු විසින් නිර්දේශ කරන ලද ඛෙහෙත් එකක් හෝ වැඩි ගණනක් තූන්ඩුවක පවතී. වෛද්‍යවරයකුට එක් රෝගියකු සඳහා එක් බෙහෙත් තුන්ඩුවකට වඩා වැඩි තුන්ඩු සංඛ්‍යාවක් ලබා දිය හැකි වන නමුත් එක් බෙහෙත් තුන්ඩුවක් එක් වෛද්‍යවරයකු විසින් පමණක් නිකුත් කළ යුතු ය. එක් බෙහෙත් තුන්ඩුවක් සඳහා බිල ඖෂධවේදියා විසින් සකස් කරන අතර එය රෝගියා වෙත ලබා දේ. සියලු බෙහෙත් තුන්ඩු ඔසු සලේ සිටින ඖෂධවේදීන් පස්දෙනකු (05) මගින් හසුරුවනු ලබයි.</p><p>ඕනෑම ඖෂධවේදියකු එක් බෙහෙත් තුන්ඩුවකට වඩා හසුරුවන ලබන අතර එක් බෙහෙත් තුන්ඩුවක් හැසිර විය යුත්තේ එක් ඖෂධවේදියකු මගින් පමණකි. බෙහෙත් තුන්ඩුවක මුල් කොටසෙහි රෝගියාගේ විස්තර ලෙස නම, වයස, ලිපිනය සහ දුරකථන අංකය සඳහන් වේ. බෙහෙත් තුන්ඩුවේ මැද කොටස සමන්විත වන්නේ ඛෙහෙත් වර්ග එකක් හෝ වැඩි සංඛ්‍යාවක නම්, ලබා දිය යුතු ඛෙහෙත් ප්‍රමාණ සහ මාත්‍රාවයි. අවසන් කොටසේ සඳහන් වන්නේ ආරෝග්‍ය ශාලාවෙහි නම, ලිපිනය, දුරකථන අංකය සහ වෛද්‍යවරයාගේ නමයි.</p><p>ඔසුසලේ අයිතිකරුට පහත ලැයිස්තුවේ සඳහන් වාර්තා පිළියෙල කිරීම සඳහා අවශ්‍ය තොරතුරු තබා ගැනීමට අවශ්‍ය ව ඇත.</p><ol><li>එක් එක් ඖෂධවේදියා විසින් හසුරුවනු ලබන ඛෙහෙත් තුන්ඩු සංඛ්‍යාව</li><li>එක් එක් වෛද්‍යවරයා විසින් නිකුත් කරන ලද බෙහෙත් තුන්ඩු සංඛ්‍යාව</li><li>වෛද්‍යවරුන්, ඔවුන්ගේ ආරෝග්‍ය ශාලා හා ඔවුන් නිර්දේශ කරන ලද ඛෙහෙත්වල තොරතුරු</li><li>ඔසුසලේ දෛනික මුදල් එකතුව</li></ol><p>ඉහත වාර්තා පිළියෙල කිරීම සඳහා අවශ්‍ය වන දත්ත ආකෘතිකරණය කිරීම සඳහා ER රූප සටහනක් අඳින්න. ඔබගේ උපකල්පන ඇත්නම් පැහැදිලි ව සඳහන් කරන්න.</p>",
      questionType: "essay",
      totalMarks: 0,
      subParts: [],
      relatedNoteId: "note-8-2-0"
    },
    {
      id: "pq-2015-p2-B6",
      questionNumber: "6",
      content: "<p>පහත විස්තර කෙරෙන පුස්තකාල පද්ධතියේ දළ විශ්ලේෂණයක් පෙන්වීමට සන්දර්භ රූප සටහනක් (context diagram) අඳින්න. ඔබගේ රූප සටහනේ පවතින බාහිර භූතාර්ථ (external entities) සහ දත්ත ගැලීම් (data flows) පැහැදිලිව පෙන්වන්න. ඔබ විසින් ගන්නා ලද පිළිගත හැකි උපකල්පන වෙතොත් ප්‍රකාශ කරන්න.</p><p>ජාතික තොරතුරු තාක්ෂණ පුස්තකාලය (NITL) එහි පරිශීලකයන්ට මාර්ගගතව (online) “පුස්තකාල තොරතුරු සැකසීමේ පද්ධතිය (LIPS)” මගින් විද්‍යුත් පොත් (e-books) ලබා දෙයි.</p><p>LIPS හි සාමාජිකයකු වීමට පුද්ගලයකු අයදුම්පතක් NITL වෙත ඉදිරිපත් කළ යුතු වේ. NITL මගින් මෙම අයදුම්පත ඇගයීමට ලක්කරනු ලබන අතර එය අනුමත වුවහොත් LIPS වෙත ඇතුළත් කරනු ලැබේ. අයදුම්පත ඇතුළත් කිරීමෙන් අනතුරුව LIPS මගින් NITL වෙත ක්‍රියාත්මක වීමේ කේතයක් (activation code) නිකුත් කරනු ලබන අතර NITL එය අදාළ පුද්ගලයා වෙත ලබාදෙයි. මෙම කේතය ලද පසු ඕනෑම පුද්ගලයකු LIPS හි සාමාජිකයකු බවට පත්වේ. මෙම ක්‍රියාත්මක වීමේ කේතය LIPS වෙත ඇතුළත් කිරීමෙන් සාමාජිකයකුට තමාගේ පරිශීලක නාමය (username) සහ මුර පදය (password) ලබා ගත හැකි වේ. ඉන් පසු මෙම පරිශීලක නාමය හා මුර පදය LIPS වෙත ලබා දීමෙන් සාමාජිකයකුට විද්‍යුත් පොත් (e-books) සඳහා ප්‍රවේශ විය හැකි ය.</p>",
      questionType: "essay",
      totalMarks: 0,
      subParts: [],
      relatedNoteId: "note-7-6-0"
    }
  ]
}
}
}
