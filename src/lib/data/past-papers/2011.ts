
import type { Paper } from "../../types";

export const paper2011: Paper = {
    id: "past-paper-2011",
    title: "A/L ICT Paper - 2011",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2011,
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
      title: "Paper I & II",
       partA: {
        title: "Part A - Structured Essay",
        instructions: "Answer all questions on this paper itself.",
        questions: [
            {
                id: "pq-2011-p2-1a-i",
                questionNumber: "1(a)(i)",
                content: "<p>දත්ත සහ තොරතුරු අතර ප්‍රධාන වෙනස සුදුසු නිදසුනක් සහිතව පැහැදිලි කරන්න.</p>",
                totalMarks: 0,
                relatedNoteId: "note-1-1-1"
            }
        ]
      },
      partB: {
        title: "Part B - Essay",
        instructions: "Answer any four questions only.",
        questions: [
            {
                id: "pq-2011-p1-31",
                questionNumber: 31,
                content: `<p>පහත සඳහන් ප්‍රකාශ සලකා බලන්න.<br/>
A - පාරිභෝගිකයාට ඔහු/ඇය මිලදී ගත් භාණ්ඩයක් පිළිබඳව මනා තීරණයක් ගැනීමට වෙළඳ දැන්වීම් උපකාරී වේ.<br/>
B - පාරිභෝගිකයකුට කිසියම් භාණ්ඩයක් තෝරා ගැනීම සඳහා පවතින විකල්පයන් පිළිබඳව දැනුම ලබා ගත හැකි වීම.<br/>
C - යම් භාණ්ඩයක් නිෂ්පාදනය කිරීමේදී සම්මත පිරිවිතරයන්ට අනුකූලව කටයුතු කිරීම.<br/>
D - ඉලෙක්ට්‍රොනික ව්‍යාපාරික භාවිතයන් හා ගැළපෙන ඉහත දැක්වෙන ප්‍රකාශන වන්නේ කවරේද?</p>`,
                options: ["A සහ C පමණි", "A, B සහ D පමණි", "B, C සහ D පමණි", "A, C සහ D පමණි", "A, B, C සහ D යන සියල්ලම"],
                correctAnswer: 2,
                totalMarks: 0,
                relatedNoteId: "note-12-1-0"
            }
        ]
      }
    }
  };
