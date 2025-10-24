
import type { Note } from "../../types";

export const note_1_1_2: Note = {
    id: "note-1-1-2",
    title: "දත්ත සැකසීමේ චක්‍රය හැඳින්වීම",
    type: "html",
    content: `
      <h2>දත්ත සැකසීමේ චක්‍රය (Data Processing Cycle)</h2>
      <p>දත්ත, තොරතුරු බවට පත්වන්නේ සැකසීමේ ක්‍රියාවලියක් හරහාය. මෙය <b>ආදානය → සැකසීම → ප්‍රතිදානය (Input → Process → Output)</b> යන මූලික චක්‍රය මගින් පැහැදිලි කළ හැකිය. සමහර විට මෙම චක්‍රයට ගබඩා කිරීම (Storage) සහ ප්‍රතිපෝෂණය (Feedback) යන අදියරයන් ද ඇතුළත් වේ.</p>
      
      <Activity id="activity-data-processing-animation" />

      <table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">අදියර</th>
            <th class="p-2 border">විස්තරය</th>
            <th class="p-2 border">උදාහරණය: ශිෂ්‍යයකුගේ ලකුණු</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">ආදානය (දත්ත)</td>
            <td class="p-2 border">අමු දත්ත පද්ධතියට ඇතුළත් කිරීම.</td>
            <td class="p-2 border">ශිෂ්‍යයාගේ නම: "සමන්", ලකුණු: 85, 72, 91</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">සැකසීම (ක්‍රියාවලිය)</td>
            <td class="p-2 border">දත්ත සංවිධානය කිරීම, ගණනය කිරීම, වර්ග කිරීම.</td>
            <td class="p-2 border">ලකුණුවල සාමාන්‍යය ගණනය කිරීම: (85+72+91)/3 = 82.67</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">ප්‍රතිදානය (තොරතුරු)</td>
            <td class="p-2 border">අර්ථවත් ප්‍රතිඵලය ඉදිරිපත් කිරීම.</td>
            <td class="p-2 border">"සමන්ගේ සාමාන්‍ය ලකුණු 82.67ක් වන අතර ඔහු විභාගය විශිෂ්ට ලෙස සමත් වී ඇත."</td>
          </tr>
           <tr>
            <td class="p-2 border font-semibold">ගබඩා කිරීම</td>
            <td class="p-2 border">ප්‍රතිඵලය පසුව බැලීම සඳහා ගබඩා කිරීම.</td>
            <td class="p-2 border">සමන්ගේ වාර්තාව දත්ත සමුදායේ ශිෂ්‍ය වාර්තා වගුවේ සුරැකීම.</td>
          </tr>
        </tbody>
      </table>
    `,
    tags: ["data processing", "input", "output", "storage", "GIGO"],
    relatedQuestions: [{ id: "pq-2012-p2-4a", content: "", questionNumber: "", totalMarks: 0}],
};

    