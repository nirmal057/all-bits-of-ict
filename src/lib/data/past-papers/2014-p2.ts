
import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
      id: "al-2014-p2-1",
      questionNumber: "1",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "al-2014-p2-1a",
          label: "(a)",
          content: "<p>වෙබ් අතරික්සුවක (web browser) පෙන්වන, දී ඇති HTML කේතයේ ප්‍රතිදානය පහත කොටුවේ අඳින්න.</p>[CODE:html]<html>\n<body>\n<table border=1>\n<tr> <th>Designation</th> <th> Contact Telephone Numbers </th> </tr>\n<tr> <td rowspan=2> Principal</td> <td> 061-2223211 </td> </tr>\n<tr> <td> 067-5557772</td> </tr>\n<tr> <td> Vice Principal</td> <td> 061-5557771 </td> </tr>\n<tr> <td colspan=2> Common Phone Number: 019-2233445</td> </tr>\n</table>\n</body>\n</html>[/CODE]<p>(ii) ඉහත (i) හි HTML කේතයේ, වගුවේ මායිම් (borders) නොපෙන්වීමට අවශ්‍ය වෙනස්කම ලියන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-1b",
          label: "(b)",
          content: "<p>වෙබ් අතරික්සුවක් මගින් පහත දක්වා ඇති HTML කේත ඛණ්ඩ විදැහු (render) කරන ආකාරය ලියා දක්වන්න.<br/>(i) <code>&lt;abc&gt;Greetings!&lt;/abc&gt;</code><br/>(ii) <code>&lt;/u&gt;Greetings!&lt;u&gt;</code></p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-1c",
          label: "(c)",
          content: "<p>වෙබ් අතරික්සුවක් මගින් විදැහු කරන ලද පහත පෙන්වා ඇති ආවේක්ෂණ කොටු (check boxes) සහිත ප්‍රතිදානය සලකා බලන්න:<br/><b>Programming Languages Used:</b><br/>C☐ Java☐ Python☐<br/><br/>ඉහත දක්වා ඇති ප්‍රතිදානය විදැහු කිරීම සඳහා පහත දක්වා ඇති HTML කේත ඛණ්ඩය සම්පූර්ණ කරන්න.<br/><code>&lt;form method = \"get\" action = \"\"&gt;<br/><br/><br/>&lt;/form&gt;</code></p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: ""
        }
      ]
    },
    {
      id: "al-2014-p2-2",
      questionNumber: "2",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "al-2014-p2-2a",
          label: "(a)",
          content: "<p>0001₂ හි සෘණ අගය 1111₂ බව පෙන්වන්න. මෙම සංඛ්‍යා දෙකම දෙකෙහි අනුපූරක ආකාරයෙන් ඇති බව සලකන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-2b",
          label: "(b)",
          content: "<p>ABC සමාගම eABC.com වෙබ් අඩවිය මගින් DVD හා ටැබ්ලට් PC විකුණනු ලැබේ. ‌පහත ‌වගුවේ පළමු තීරු දෙකෙන් පෙන්වා ඇති පරිදි මෙම සමාගම එහි ගනුදෙනු ව්‍යාපාරික ප්‍රරූපවලට (types) වර්ගීකරණය කර ඇත.<br/>[TABLE:2014-p2-q2b]<br/>[devnote] A table with 4 columns: 'ව්‍යාපාරික ප්‍රරූපය', 'ගනුදෙනුව', 'එකඟද? ඔව්/නැත', 'හේතුව'. The first two rows have data: (C2C, පාරිභෝගිකයාට DVD විකිණීම) and (B2C, පාරිභෝගිකයාට ටැබ්ලට් PC විකිණීම). The last two columns are empty for the user to fill. [/devnote]<br/>මෙම වර්ගීකරණයට ඔබ එකඟ වන්නේ ද? (ඔව්/නැත) ඔබගේ එක් එක් පිළිතුර සනාථ කිරීම සඳහා එක් හේතුවක් බැගින් ලබා දෙන්න. ඔබගේ පිළිතුර ඉහත වගුවේ ලියන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-2c",
          label: "(c)",
          content: "<p>ABC සමාගමට ඔවුන්ගේ පාරිභෝගිකයන් eABC.com නම් වූ ‌වෙබ් අඩවිය හරහා නිරන්තරයෙන් අතරික්සන (browse) අයිතම නිරීක්ෂණය කර සංදර්ශනය කිරීම සඳහා නව මෘදුකාංග නියෝජිත සේවාවක් හඳුන්වා දීමට අවශ්‍ය ව ඇත. පහත පෙන්වා ඇති රූපසටහන මගින් පාරිභෝගිකයා, සමාගමේ වෙබ් අඩවිය හා මෘදුකාංග නියෝජිත අතර අන්තර්ක්‍රියාව පෙන්වනු ලැබේ.<br/>[DIAGRAM:2014-p2-q2c]<br/>[devnote] A diagram showing three entities: 'A', 'B', 'C' with arrows between them. Below is a matching exercise: A, B, C on the left and 'මෘදුකාංග නියෝජිත', 'සමාගමෙහි වෙබ් අඩවිය', 'පාරිභෝගිකයා' on the right. [/devnote]<br/>ඉහත සංසිද්ධිය නිරූපණය කිරීම සඳහා පහත දක්වා ඇති වගු දෙකෙහි පේළි යා කිරීමට ඉරි අඳින්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        }
      ]
    },
    {
      id: "al-2014-p2-3",
      questionNumber: "3",
      content: "සම්බන්ධක දත්ත සමුදායකට අයත් පහත දැක්වෙන වගු දෙක ඔබට දී ඇතැයි සලකන්න.<br/>[TABLE:2014-p2-q3]<br/>[devnote] Two tables are shown. `house` (houseID, name) and `student` (studentID, name, grade, houseID). Sample data is provided. [/devnote]",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "al-2014-p2-3a",
          label: "(a)",
          content: "<p>පහත පෙන්වා ඇති භූතාර්ථ සම්බන්ධක ප්‍රස්තාරය (ER diagram) පරිවර්තනය කිරීමෙන් ඉහත වගු තනා ඇත.<br/>[DIAGRAM:2014-p2-q3a]<br/>[devnote] An ER diagram is shown with entities `house` and `student` and a relationship `has`. Attributes are represented by ovals labeled houseID, A, studentID, D, E. The relationship is labeled B, C. [/devnote]<br/>භූතාර්ථ සම්බන්ධක රූපයේ A, B, C, D හා E සඳහා සුදුසු ලේඛල හෝ අවශ්‍ය තොරතුරු යොදා පහත දැක්වෙන හිස්තැන් පුරවන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-3b",
          label: "(b)",
          content: "<p>student හා house යන වගු දෙක අතර සම්බන්ධතාවය එක-එක, එක-බහු හෝ බහු-බහු දැයි ප්‍රකාශ කරන්න. ඉහත වගුවල ඇති සුදුසු දත්ත භාවිත කර ඔබේ පිළිතුර තහවුරු කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-3c",
          label: "(c)",
          content: "<p>ඉහත (c) හි යෝජනා කරන ලද වගු මත පදනම් ව පහත දක්වා ඇති ව්‍යුහගත විමසුම් භාෂා (SQL) වගන්තිවල ප්‍රතිදානයන් පවතින්නේ නම් ලියා දක්වන්න. නොඑසේ නම් දෝෂය ප්‍රකාශ කරන්න.<br/>(i) <code>select * from student where houseID = 'HS3'</code><br/>(ii) <code>select studentID, houseID, name from student, house</code></p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        }
      ]
    },
    {
      id: "al-2014-p2-4",
      questionNumber: "4",
      content: "",
      questionType: "structured",
      totalMarks: 0,
      subParts: [
        {
          id: "al-2014-p2-4a",
          label: "(a)",
          content: "<p>පරිගණක පද්ධතියක මතකය බයිට යොමුගත අතර (byte addressable) එයට ඇත්තේ 4GB උපරිම භාවිත කළ හැකි මතක ප්‍රමාණයකි. එහි යොමු බසයේ (address bus) අවම පළල බිටුවලින් කොපමණ ද? ඔබේ ගණනය කිරීම් සියල්ල ම පැහැදිලි ව පෙන්වන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-4b",
          label: "(b)",
          content: "<p>මෙහෙයුම් පද්ධති සම්බන්ධයෙන් පහත සඳහන් වගන්තිය සලකා බලන්න:<br/>“ක්‍රියායනය යන්න ක්‍රමලේඛයක් සඳහා වූ තවත් නමකි.” (process is another name for a program)<br/>මෙම වගන්තිය හා ඔබ එකඟ වන්නේ ද? (ඔව්/නැත) එක් හේතුවක් ලබාදෙන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-4c",
          label: "(c)",
          content: "<p>මෙහෙයුම් පද්ධතියක් තුළ පහත පෙන්වා ඇති ක්‍රියායන තත්ව සංක්‍රාන්ති රූපසටහන සලකා බලන්න:<br/>[DIAGRAM:2014-p2-q4c]<br/>[devnote] A process state transition diagram is shown with states like New, Ready (B), Running (A), Terminated (C), Waiting (D), and swapped states. Transitions like admit, dispatch, timeout, I/O wait, suspend, activate are shown. [/devnote]<br/>A, B, C හා D ලේබල් සඳහා වඩාත් යෝග්‍ය පද යොදා පහත පෙන්වා ඇති වගුවේ හිස්තැන් පුරවන්න<br/>[TABLE:2014-p2-q4c-table]<br/>[devnote] A table with two columns: 'ලේබලය' and 'පදය'. Rows for A, B, C, D. The 'පදය' column is empty. [/devnote]",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: ""
        }
      ]
    }
  ];

const partB: StructuredQuestion[] = [
    {
      id: "al-2014-p2-b1",
      questionNumber: "1",
      content: "සංවේදක තුනක් භාවිත කර බලහත්කාරයෙන් ඇතුළුවීම් හඳුනා ගැනීම සඳහා සංඥා පද්ධතියක් සැලසුම් කර ඇත. මෙම සංවේදක චලන ‌සංවේදකයක්, වීදුරු බිඳුම් සංවේදකයක් හා අන්ධකාර සංවේදකයක් වේ. සංවේදකයක් එස්කෝ සක්‍රීය (තාර්කික අගය 1 ලබා දීම) හෝ අක්‍රීය (තාර්කික අගය 0 ලබාදීම) හෝ වේ.<br/>මෙම පද්ධතිය බලහත්කාර ඇතුළු වීමක් (Break-in) ස්වයංක්‍රීයව හඳුනාගෙන සංඥා පද්ධතිය ක්‍රියාත්මක (තාර්කික අගය 1 ලබාදීම) කරනුයේ, එක ම අවස්ථාවේ දී සංවේදක තුනම සක්‍රීය වන්නේ නම් හෝ අන්ධකාර සංවේදකය හා ඉතිරි සංවේදක දෙකෙන් ඕනෑම සංවේදකයක් සක්‍රීය වන්නේ නම් පමණකි.",
      questionType: "essay",
      totalMarks: 0,
      subParts: [
        {
          id: "al-2014-p2-b1a",
          label: "(a)",
          content: "<p>ඉහත සංඥා පද්ධතියේ කාර්යබද්ධතාවය නිරූපණය කිරීමට සත්‍යතා වගුවක් ගොඩනගන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-b1b",
          label: "(b)",
          content: "<p>(i) ඉහත (a) කොටසේ ලබාගත් සත්‍යතා වගුව නිරූපණය කිරීම සඳහා බූලියානු ප්‍රකාශනයක් ලබා දෙන්න.<br/>(ii) ඉහත b (i) කොටසෙන්ද ලබාගත් බූලියානු ප්‍රකාශනය බූලියානු වීජ ‌ගණිතය භාවිත කර සරල ‌කොට දක්වන්න. මෙම සරල කිරීම සඳහා භාවිත කළ ගණනය කිරීම් හා බූලියානු වීජ ගණිත නීති පැහැදිලි ව ලියා දක්වන්න.<br/>(iii) ඉහත b (ii) කොටසෙන් ලබාගත් සරල කළ බූලියානු ප්‍රකාශනය සඳහා තාර්කික පරිපථයක් ගොඩනගන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "xlarge",
          relatedNoteId: ""
        },
        {
          id: "al-2014-p2-b1c",
          label: "(c)",
          content: "<p>මෙම සංඥා පද්ධතිය සක්‍රීය වීම් සම්බන්ධව පසුගිය සිදුවීම් විශ්ලේෂණය කිරීමේ දී අනාවරණය වන්නේ බලහත්කාරයෙන් ඇතුළුවීමේ උත්සාහයන් සිදු වී ඇත්තේ අන්ධකාර අවස්ථාවල දී පමණක් බව ය. ඔබ ඉහත ප්‍රකාශය හා එකඟ වන්නේ ද? ඔබේ පිළිතුර තහවුරු කරන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: ""
        }
      ]
    }
  ];

export const paper2014_p2: Paper = {
  id: "al-2014-ict-p2",
  title: "A/L ICT Paper II - 2014",
  examName: {
    sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
    tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
    english: "General Certificate of Education (Adv. Level) Examination"
  },
  year: 2014,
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
      instructions: "සියලුම ප්‍රශ්නවලට පිළිතුරු මෙම පත්‍රයේම සපයන්න. ඔබේ පිළිතුරු, ප්‍රශ්න පත්‍රයේ ඉඩ සලසා ඇති තැන්වල ලිවිය යුතු ය. දී ඇති ඉඩ ප්‍රමාණය පිළිතුරු ලිවීමට ප්‍රමාණවත් බව ද දීර්ඝ පිළිතුරු බලාපොරොත්තු නොවන බව ද සලකන්න.",
      questions: partA
    },
    partB: {
      title: "B කොටස - රචනා",
      instructions: "මෙම කොටස ප්‍රශ්න හයකින් සමන්විත වේ. මින් ප්‍රශ්න හතරකට පමණක් පිළිතුරු සපයන්න. මේ සඳහා සපයනු ලබන කඩදාසි පාවිච්චි කරන්න.",
      questions: partB
    }
  }
};
