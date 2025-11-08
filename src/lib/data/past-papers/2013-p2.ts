import type { Paper, StructuredQuestion } from "../../types";

export const paper2013_p2: Paper = {
  "id": "al-ict-paper-2013-p2",
  "title": "A/L ICT Paper II - 2013",
  "examName": {
    "sinhala": "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
    "tamil": "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
    "english": "General Certificate of Education (Adv. Level) Examination"
  },
  "year": 2013,
  "subject": "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
  "subjectCode": 20,
  "time": {
    "sinhala": "පැය තුනයි",
    "tamil": "மூன்று மணித்தியாலம்",
    "english": "Three hours"
  },
  "content": {
    "title": "Paper II",
    "partA": {
      "title": "A කොටස - ව්‍යුහගත රචනා",
      "instructions": "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න.",
      "questions": [
        {
          "id": "pq-2013-p2-1",
          "questionNumber": "1",
          "content": "රූපයේ දී ඇති ශ්‍රී ලංකා ටෙස්ට් ක්‍රිකට් කණ්ඩායමේ වෙබ් පිටුවක කොටස සලකන්න:\n<Component id=\"2013-p2-q1\" />\n<p>ඉහත වේබ් පිටුව ජනනය කරන “cricket.html” ගොනුවේ ආංශික HTML ලේඛනයක් පහත දී ඇත. වෙබ් පිටුව විදැහු කිරීමට අදාළ ඇමුණුම් (tags) යොදා ගනිමින් HTML ලේඛනයේ හිස්තැන් පුරවන්න.</p><p>සටහන් :</p><ol><li>\"Sri Lankan national cricket team” යන වාක්‍ය ඛණ්ඩය මත පරිශීලකයා ක්ලික් (click) කළ විට \"team.html” නම් වූ ලේඛනය දර්ශනය විය යුතුය.</li><li>ඉහත වෙබ් පිටුවේ ඇති රූපයෙහි ප්‍රභව ගොනුවෙහි නම “cricket.jpg” වේ.</li><li>“cricket.jpg” යන රූපයේ සන්ධානය (link) සඳහා “cricket” නම් වූ විකල්ප විස්තරයක් තිබිය යුතුය.</li></ol>",
          "questionType": "structured",
          "totalMarks": 0,
          "relatedNoteId": "note-10-3-0",
          "subParts": [
            {
              "id": "pq-2013-p2-1a",
              "label": "",
              "content": "[CODE:html]<html>\n<head>\n  <..................> Test Cricket<.........>\n</head>\n<body>\n  <..................>Sri Lankan Test cricket records<.....>\n  <..................>\n  <p>The<..................>\n    Sri Lankan national cricket team <..................>\n    played their first Test match on 17 February 1982 against England.\n  </p>\n  <p><.................>Record Groups<........></p>\n  <..................>\n    <li>Team records</li>\n    <li>Individual records</li>\n    <li>Partnership records</li>\n  <..................>\n  <..................>Partnership records<..................>\n  <p><..................>\n    <..................>Sri Lanka holds the most number of partnership records in Test cricket, with the records for the second, third, fourth, and sixth wickets. South Africa and Pakistan are ranked second with two records each.\n  </p>\n  <..................>\n  <..................>Highest wicket partnerships<..................>\n  <..................>\n    <tr>\n      <th>Runs</th>\n      <th>Wicket</th>\n      <th colspan = \"2\">Partners</th>\n    </tr>\n    <tr>\n      <td>335</td>\n      <td>1st wicket</td>\n      <td>Marvan Atapattu</td>\n      <td>Sanath Jayasuriya</td>\n    </tr>\n    <tr>\n      <td>576</td>\n      <td>2nd wicket</td>\n      <td>Sanath Jayasuriya</td>\n      <td>Roshan Mahanama</td>\n    </tr>\n  </table>\n</body>\n</html>[/CODE]",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "large"
            }
          ]
        },
        {
          "id": "pq-2013-p2-2",
          "questionNumber": "2",
          "content": "",
          "questionType": "structured",
          "totalMarks": 0,
          "relatedNoteId": "note-5-4-0",
          "subParts": [
            {
              "id": "pq-2013-p2-2a",
              "label": "(a)",
              "content": "<p>පරිගණකයක් බයිට යොමුගත නම් (byte addressable) සහ එහි මතකයේ පවතින ඕනෑම බයිටයකට ප්‍රවේශ වීමට බිටු 32 හි යොමු (address) භාවිත කරන්නේ නම් එහි මතකයේ භාවිත කළ හැකි උපරිම ප්‍රමාණය ගිගා බයිට් (GB) වලින් කුමක් ද? ඔබේ ගණනයන් සියල්ල ම පැහැදිලිව පෙන්වන්න.</p>",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "medium"
            },
            {
              "id": "pq-2013-p2-2b",
              "label": "(b)",
              "content": "<p>මෙහෙයුම් පද්ධතියක් තුළ ක්‍රමලේඛයක් (program) හා ක්‍රියාවලියක් (process) අතර සම්බන්ධතාවය (relationship) කුමක් ද?</p>",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "medium"
            },
            {
              "id": "pq-2013-p2-2c",
              "label": "(c)",
              "content": "<p>මෙහෙයුම් පද්ධතියක, සත් ක්‍රියාවලි තත්ත්ව ආකෘතියේ (seven state process model) \"ප්‍රතිහරණය කළ සහ රැඳී සිටින (swapped out and waiting)\" සහ \"ප්‍රතිහරණය කළ සහ අවහිර කළ (swapped out and blocked)\" යන තත්ත්ව පැවතීමේ අවශ්‍යතාව කුමක් ද?</p>",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "large"
            }
          ]
        },
        {
          "id": "pq-2013-p2-3",
          "questionNumber": "3",
          "content": "",
          "questionType": "structured",
          "totalMarks": 0,
          "relatedNoteId": "note-3-1-3",
          "subParts": [
            {
              "id": "pq-2013-p2-3a",
              "label": "(a)",
              "content": "<p>(i) 13₁₀ සහ – 19₁₀ සහ දෙකෙහි අනුපූරක (two’s complement) සංඛ්‍යාවන්ට පරිවර්තනය කරන්න. සංඛ්‍යාවක් නිරූපණය කිරීම සඳහා බිටු 8 ක් භාවිත කරන්න.</p><p>(ii) ඉහත (i) කොටසේ දී ලබා ගත් දෙකෙහි අනුපූරක සංඛ්‍යා භාවිත කරමින් 13₁₀ – 19₁₀ ගණනය කර පිළිතුර දෙකෙහි අනුපුරකයක ආකාරයෙන් ලබා දෙන්න.</p><p>(iii) දෙකෙහි අනුපූරක ආකාරයට පවතින ධන සහ සෘණ සංඛ්‍යා දශමය (decimal) සංඛ්‍යා බවට පරිවර්තනය කරන ආකාරය පැහැදිලි කරන්න.</p>",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "large"
            },
            {
              "id": "pq-2013-p2-3b",
              "label": "(b)",
              "content": "<p>පහත දැක්වෙන ඉලෙක්ට්‍රොනික ව්‍යාපාර වර්ග සඳහා එකිනෙකට වෙනස් උදාහරණ හතරක් ලියන්න.</p><Component id=\"2013-p2-q3b\" />",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "medium",
              "relatedNoteId": "note-12-1-0"
            }
          ]
        },
        {
          "id": "pq-2013-p2-4",
          "questionNumber": "4",
          "content": "",
          "questionType": "structured",
          "totalMarks": 0,
          "relatedNoteId": "note-8-4-0",
          "subParts": [
            {
              "id": "pq-2013-p2-4a",
              "label": "(a)",
              "content": "<p>සම්බන්ධක දත්ත සමුදායයන්ගේ ප්‍රාථමික යතුර හා ආගන්තුක යතුර අතර සම්බන්ධය විස්තර කරන්න.</p>",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "medium"
            },
            {
              "id": "pq-2013-p2-4b",
              "label": "(b)",
              "content": "<p>පහත පෙන්වා ඇති ER සටහන සම්බන්ධක දත්ත සමුදාය වගු ආකෘතිවලට පරිවර්තනය කරන්න. capacity උපලක්ෂණය සඳහා captain, vice captain, member ආදී වශයෙන් වූ අගයයන් පැවතිය හැකි ය.</p><Component id=\"2013-p2-q4b\" />",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "medium"
            },
            {
              "id": "pq-2013-p2-4c",
              "label": "(c)",
              "content": "<p>ඉහත 4 (b) කොටසෙහි දී ලබා ගත් වගු ආකෘතීන් පදනම් කර ගෙන පහත සඳහන් ප්‍රශ්න සඳහා පිළිතුරු දෙන්න.</p><p>(i) නායකයින් නොමැති ක්‍රීඩාවන්ගේ ලැයිස්තුවක් ලබා ගැනීමට SQL වගන්තියක් ලියන්න.</p><p>(ii) නායකයකු ලෙස ඕනෑම ක්‍රීඩාවකට සහභාගී වන ශිෂ්‍යයන්ගේ ලැයිස්තුවක් (studentId and name) ලබා ගැනීමට SQL වගන්තියක් ලියන්න.</p>",
              "marks": 0,
              "requiresAnswerBox": true,
              "answerBoxSize": "large"
            }
          ]
        }
      ]
    },
    "partB": {
      "title": "B කොටස - රචනා",
      "instructions": "මෙම කොටසෙහි ප්‍රශ්න තුනකට පමණක් පිළිතුරු සපයන්න.",
      "questions": []
    }
  }
};
