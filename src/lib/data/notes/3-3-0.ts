
import type { Note } from "../../types";

export const note_3_3_0: Note = {
    id: "note-3-3-0",
    title: "ද්විමය අංක ගණිතය සහ තාර්කික මෙහෙයුම්",
    type: "html",
    content: `
      <h2>ද්විමය අංක ගණිතය සහ තාර්කික මෙහෙයුම් (Binary Arithmetic and Logic Operations)</h2>
      <p>පරිගණකයේ මධ්‍ය සැකසුම් ඒකකය (CPU) සියලුම ගණනය කිරීම් සිදු කරන්නේ ද්විමය (binary) සංඛ්‍යා මතය. එබැවින්, ද්විමය එකතු කිරීම, අඩු කිරීම සහ තාර්කික මෙහෙයුම් සිදු කරන ආකාරය අවබෝධ කර ගැනීම වැදගත් වේ.</p>
      
      <h3>ද්විමය එකතු කිරීම (Binary Addition)</h3>
      <p>ද්විමය එකතු කිරීමේ මූලික නීති හතරකි. මෙහිදී වැදගත්ම නීතිය වන්නේ <code>1 + 1</code> ය. එහි ප්‍රතිඵලය <code>0</code> වන අතර, <code>1</code> ක් ඊළඟ වම්පස ඇති ස්ථානයට "ඉතිරි" (carry) ලෙස ගෙන යයි.</p>
      <ul class="list-disc pl-5 font-mono bg-muted p-4 rounded-md">
        <li>0 + 0 = 0</li>
        <li>0 + 1 = 1</li>
        <li>1 + 0 = 1</li>
        <li>1 + 1 = 0 (ඉතිරිය (carry) 1)</li>
      </ul>
      <div class="my-4 p-4 border rounded-lg">
          <h4 class="font-semibold text-md">උදාහරණය: 1011₂ + 1101₂</h4>
          <pre class="font-mono bg-background p-2 rounded-md overflow-x-auto">
      1 1 1   (ඉතිරි / Carry)
      1 0 1 1
    + 1 1 0 1
    ---------
    1 1 0 0 0
          </pre>
          <ol class="text-sm list-decimal pl-5 mt-2 space-y-1">
              <li><b>දකුණුපසම තීරුව (LSB):</b> 1 + 1 = 0, ඉතිරිය 1.</li>
              <li><b>දෙවන තීරුව:</b> 1 (ඉතිරිය) + 1 + 0 = 0, ඉතිරිය 1.</li>
              <li><b>තුන්වන තීරුව:</b> 1 (ඉතිරිය) + 0 + 1 = 0, ඉතිරිය 1.</li>
              <li><b>වම්පසම තීරුව (MSB):</b> 1 (ඉතිරිය) + 1 + 1 = 1, ඉතිරිය 1.</li>
              <li>අවසාන ඉතිරිය ඉදිරියෙන් ලියන්න.</li>
          </ol>
          <p class="mt-2 font-bold">පිළිතුර: 11000₂</p>
      </div>

      <h3>ද්විමය අඩු කිරීම (Binary Subtraction)</h3>
      <p>ද්විමය අඩු කිරීමේදී, '0' වලින් '1' ක් අඩු කිරීමට අවශ්‍ය වූ විට, වම්පස ඇති ඊළඟ ස්ථානයෙන් 'ණයට ගැනීමක්' (borrow) සිදු කරයි. ද්විමය පද්ධතියේදී, ණයට ගන්නා අගය '2' කි.</p>
      <ul class="list-disc pl-5 font-mono bg-muted p-4 rounded-md">
        <li>0 - 0 = 0</li>
        <li>1 - 0 = 1</li>
        <li>1 - 1 = 0</li>
        <li>0 - 1 = 1 (ණයට ගැනීමක් (borrow) 1)</li>
      </ul>
      <div class="p-4 my-4 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-md text-sm">
        <b>සැබෑ ලෝකයේ යෙදීම:</b> ප්‍රායෝගිකව, පරිගණක අඩු කිරීම සිදු කරන්නේ <b>දෙකෙහි අනුපූරකය (Two's Complement)</b> භාවිතා කර එකතු කිරීමක් ලෙසය. උදාහරණයක් ලෙස, A - B යනු A + (-B) ලෙස ගණනය කරයි. මෙහි -B යනු B හි දෙකෙහි අනුපූරක නිරූපණයයි. මෙමගින් අඩු කිරීම සඳහා වෙනම පරිපථයක් නිර්මාණය කිරීමේ අවශ්‍යතාවය ඉවත් වී, CPU නිර්මාණය සරල වේ.
      </div>


      <h3 class="mt-6">බිටු අනුසාරිත තාර්කික මෙහෙයුම් (Bitwise Logical Operations)</h3>
      <p>මෙම මෙහෙයුම්, ද්විමය සංඛ්‍යා දෙකක අනුරූප බිටු (corresponding bits) අතර තාර්කික ද්වාර (logic gates) මූලධර්ම අනුව සිදු කරයි.</p>
      
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">මෙහෙයුම</th>
            <th class="p-2 border">විස්තරය</th>
            <th class="p-2 border">උදාහරණය</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">AND (&)</td>
            <td class="p-2 border">බිටු දෙකම 1 නම් පමණක් ප්‍රතිඵලය 1 වේ.</td>
            <td class="p-2 border font-mono">
              1010<br/>
              & 1100<br/>
              ------<br/>
              &nbsp;1000
            </td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">OR (|)</td>
            <td class="p-2 border">ඕනෑම බිටුවක් 1 නම් ප්‍රතිඵලය 1 වේ.</td>
            <td class="p-2 border font-mono">
              1010<br/>
              | 1100<br/>
              ------<br/>
              &nbsp;1110
            </td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">XOR (^)</td>
            <td class="p-2 border">බිටු දෙක අසමාන නම් (එකක් 1 සහ අනෙක 0) ප්‍රතිඵලය 1 වේ.</td>
            <td class="p-2 border font-mono">
              1010<br/>
              ^ 1100<br/>
              ------<br/>
              &nbsp;0110
            </td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">NOT (~)</td>
            <td class="p-2 border">එක් එක් බිටුව පෙරළයි (0 සිට 1 ට සහ 1 සිට 0 ට). මෙය එකෙහි අනුපූරකය (One's Complement) ලෙසද හැඳින්වේ.</td>
            <td class="p-2 border font-mono">
              ~ 1010<br/>
              ------<br/>
              &nbsp;0101
            </td>
          </tr>
        </tbody>
      </table></div>
    `,
    tags: ["binary arithmetic", "logic operations", "bitwise", "addition", "subtraction"],
    relatedQuestions: ["pq-2022-p1-4"],
};
