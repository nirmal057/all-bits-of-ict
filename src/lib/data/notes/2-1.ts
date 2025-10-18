
import type { Note } from "../../types";

export const note_2_1: Note = {
    id: "note-2-1",
    title: "පරිගණකයේ පරිණාමය",
    type: "html",
    content: `
      <h2>පරිගණකයේ පරිණාමය (Evolution of Computers)</h2>
      <p>පරිගණකයේ ඉතිහාසය, එහි මූලික තාක්ෂණය අනුව පරම්පරා කිහිපයකට බෙදා දැක්විය හැක. සෑම පරම්පරාවක්ම පෙර පරම්පරාවට වඩා ප්‍රමාණයෙන් කුඩා, වේගවත්, බලවත්, සහ විශ්වාසදායී විය.</p>
      
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">පරම්පරාව (කාලය)</th>
            <th class="p-2 border">ප්‍රධාන තාක්ෂණය</th>
            <th class="p-2 border">ලක්ෂණ</th>
            <th class="p-2 border">උදාහරණ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">පළමු පරම්පරාව (1940-1956)</td>
            <td class="p-2 border">රික්තක නළ (Vacuum Tubes)</td>
            <td class="p-2 border">විශාල ප්‍රමාණය, අධික තාපය, අධික විදුලි පරිභෝජනය, අඩු විශ්වසනීයත්වය. යන්ත්‍ර භාෂාව භාවිතය.</td>
            <td class="p-2 border">ENIAC, UNIVAC</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">දෙවන පරම්පරාව (1956-1963)</td>
            <td class="p-2 border">ට්‍රාන්සිස්ටර (Transistors)</td>
            <td class="p-2 border">රික්තක නළ වෙනුවට ට්‍රාන්සිස්ටර ආදේශ විය. ප්‍රමාණයෙන් කුඩා විය, වේගය වැඩි විය, තාපය අඩු විය. එක්රැස්වීම් භාෂාව (Assembly) භාවිතයට පැමිණියේය.</td>
            <td class="p-2 border">IBM 1401, IBM 7094</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">තෙවන පරම්පරාව (1964-1971)</td>
            <td class="p-2 border">අනුකලිත පරිපථ (Integrated Circuits - IC)</td>
            <td class="p-2 border">ට්‍රාන්සිස්ටර දහස් ගණනක් තනි සිලිකන් චිපයක් මත ඇතුළත් කරන ලදී. වේගය සහ කාර්යක්ෂමතාව තවදුරටත් වැඩි විය. මෙහෙයුම් පද්ධති බිහිවිය.</td>
            <td class="p-2 border">IBM-360 series</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">සිව්වන පරම්පරාව (1971-වර්තමානය)</td>
            <td class="p-2 border">ක්ෂුද්‍ර සකසන (Microprocessors)</td>
            <td class="p-2 border">සම්පූර්ණ මධ්‍ය සැකසුම් ඒකකයම (CPU) තනි චිපයක් මත ඇතුළත් කරන ලදී. පුද්ගලික පරිගණක (PC) බිහිවීමට මෙය හේතු විය.</td>
            <td class="p-2 border">Intel 4004, Apple II, IBM PC</td>
          </tr>
           <tr>
            <td class="p-2 border font-semibold">පස්වන පරම්පරාව (වර්තමානය සහ අනාගතය)</td>
            <td class="p-2 border">කෘත්‍රිම බුද්ධිය (AI) සහ සමාන්තර සැකසුම</td>
            <td class="p-2 border">කෘත්‍රිම බුද්ධිය, ස්වභාවික භාෂා සැකසීම, සහ සමාන්තරව විශාල දත්ත ප්‍රමාණයක් සැකසීමේ හැකියාව.</td>
            <td class="p-2 border">Quantum Computing, AI-powered systems</td>
          </tr>
        </tbody>
      </table></div>
    `,
    tags: ["history", "computers", "generations", "evolution"],
    relatedQuestions: ["pq-2017-p1-1"],
};
    