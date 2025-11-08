
import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
        id: "pq-2012-p2-1",
        questionNumber: "1",
        content: "",
        questionType: "structured",
        totalMarks: 0,
        subParts: [
             {
                id: "pq-2012-p2-1a-i",
                label: "(a)(i)",
                content: "<p>දත්ත සහ තොරතුරු අතර ඇති ප්‍රධාන වෙනස සුදුසු නිදසුනක් යොදා ගනිමින් පැහැදිලි කරන්න.</p>",
                marks: 0,
                relatedNoteId: "note-1-1-1"
            }
        ]
    }
];

const partB: StructuredQuestion[] = [];

export const paper2012_p2: Paper = {
    id: "past-paper-2012-p2",
    title: "A/L ICT Paper II - 2012",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2012,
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
        title: "Part A - ව්‍යුහගත රචනා",
        instructions: "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න.",
        questions: partA
      },
      partB: {
        title: "Part B - රචනා",
        instructions: "ඕනෑම ප්‍රශ්න හතරකට පමණක් පිළිතුරු සපයන්න.",
        questions: partB
      }
    }
  };
