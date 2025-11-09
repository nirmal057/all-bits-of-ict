
import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
      id: "pq-2016-p2-A1",
      questionNumber: "1",
      content: "",
      totalMarks: 0,
      questionType: "structured",
      subParts: [
        {
          id: "pq-2016-p2-A1a",
          label: "(a)",
          content: "<p>(i) වෙබ් අතරික්සුවක (browser) පෙන්වන, දී ඇති HTML කේතයේ ප්‍රතිදානය පහත කොටුවේ අඳින්න.</p>[CODE:html]<html>\n<body>\n<table border=1>\n<tr> <th>Designation</th> <th> Contact Telephone Numbers </th> </tr>\n<tr> <td rowspan=2> Principal</td> <td> 061-2223211 </td> </tr>\n<tr> <td> 067-5557772</td> </tr>\n<tr> <td> Vice Principal</td> <td> 061-5557771 </td> </tr>\n<tr> <td colspan=2> Common Phone Number: 019-2233445</td> </tr>\n</table>\n</body>\n</html>[/CODE]<p>(ii) ඉහත (i) හි HTML කේතයේ, වගුවේ මායිම් (borders) නොපෙන්වීමට අවශ්‍ය වෙනස්කම ලියන්න.</p>",
          marks: 2,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-10-3-0"
        },
        {
          id: "pq-2016-p2-A1b",
          label: "(b)",
          content: "<p>වෙබ් අතරික්සුවක් මගින් පහත දක්වා ඇති HTML කේත ඛණ්ඩ විදැහු (render) කරන ආකාරය ලියා දක්වන්න.<br/>(i) `&lt;abc&gt;Greetings!&lt;/abc&gt;`<br/>(ii) `&lt;/u&gt;Greetings!&lt;u&gt;`</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium",
          relatedNoteId: "note-10-3-0"
        },
        {
          id: "pq-2016-p2-A1c",
          label: "(c)",
          content: `<p>පහත දක්වා ඇති නීති, කාරක රීතිවලට අනුකූලව නිවැරදි ද නැතහොත් වැරදි ද යන්න දක්වන්න. යම් නීතියක් වැරදි නම් එහි නිවැරදි ආකාරය ද ලියා දක්වන්න.</p><p>(i) p {color: red}</p><p>p {font-type: Arial;}</p><p>(ii) body{color: red;}<br/>{background-color: yellow;}</p><p>(iii) h1, h3{color: blue;}</p>`,
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large",
          relatedNoteId: "note-10-5-0",
        }
      ]
    },
];

const partB: StructuredQuestion[] = [
    {
      id: "pq-2016-p2-b-1",
      questionNumber: "1",
      content: "<p>විදුලි පංකාවක් සඳහා පාලන පද්ධතියක්...</p>",
      questionType: "essay",
      totalMarks: 0,
      subParts: [
        {
          id: "pq-2016-p2-b-1a",
          label: "(a)",
          content: "<p>(i) බූලීය ප්‍රකාශනයක් ව්‍යුත්පන්න කරන්න...</p><p>(ii) සත්‍යතා වගුව ගොඩනගන්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "large"
        },
        {
          id: "pq-2016-p2-b-1b",
          label: "(b)",
          content: "<p>...තාර්කික පරිපථයක් අඳින්න.</p>",
          marks: 0,
          requiresAnswerBox: true,
          answerBoxSize: "medium"
        }
      ]
    },
];

export const paper2016_p2: Paper = {
    id: "al-ict-paper-2016-p2",
    title: "A/L ICT Paper II - 2016",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2016,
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
