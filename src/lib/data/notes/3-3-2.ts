
import type { Note } from "../../types";

export const note_3_3_2: Note = {
    id: "note-3-3-2",
    title: "බිටු අනුසාරිත තාර්කික මෙහෙයුම්",
    type: "html",
    content: `
      <h2>බිටු අනුසාරිත තාර්කික මෙහෙයුම් (Bitwise Logical Operations)</h2>
      <p>"බිටු අනුසාරිත" යනු ද්විමය සංඛ්‍යා දෙකක් ගෙන, එහි එකම ස්ථානයේ ඇති බිටු යුගල මත (corresponding bits) වෙන වෙනම තාර්කික මෙහෙයුම සිදු කිරීමයි. මෙහිදී ද්විමය එකතු කිරීමේදී මෙන් ඉතිරි වීමක් හෝ ඉක්කා ගැනීමක් සිදු නොවේ; එක් තීරුවක ප්‍රතිඵලය අනෙක් තීරුවට කිසිසේත්ම බලපාන්නේ නැත. මෙම මෙහෙයුම්, දත්ත හැසිරවීමේදී (data manipulation) සහ පහළ මට්ටමේ ක්‍රමලේඛනයේදී (low-level programming) ඉතා වැදගත් වේ.</p>

      <h3>i. NOT මෙහෙයුම (ප්‍රති-අර්ථය / පෙරළීම)</h3>
      <ul>
        <li><b>ක්‍රියාව:</b> තනි ද්විමය සංඛ්‍යාවක් මත ක්‍රියා කරයි. එහි ඇති සෑම බිටුවක්ම ප්‍රතිවිරුද්ධ අගයට හරවයි (0, 1 බවටත්, 1, 0 බවටත් පත් කරයි). මෙය <b>එකෙහි අනුපූරකය (One's Complement)</b> ලෙසද හැඳින්වේ.</li>
        <li><b>සත්‍යතා වගුව:</b> <br/>
            <table class="border w-24 my-2 text-center"><thead><tr class="bg-muted"><th>A</th><th>NOT A</th></tr></thead><tbody><tr><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td></tr></tbody></table>
        </li>
        <li><b>උදාහරණය:</b> NOT 0111₂<br/>
            <pre class="font-mono bg-muted p-2 rounded mt-1">NOT 0111  ->  1000₂</pre>
        </li>
      </ul>

      <h3 class="mt-4">ii. AND මෙහෙයුම (තාර්කික ගුණිතය)</h3>
      <ul>
        <li><b>ක්‍රියාව:</b> බිටු යුගලයක් මත ක්‍රියා කරයි. බිටු දෙකම 1 නම් පමණක් ප්‍රතිඵලය 1 වේ. අනෙක් සෑම අවස්ථාවකදීම ප්‍රතිඵලය 0 වේ.</li>
        <li><b>සත්‍යතා වගුව:</b> <br/>
             <table class="border w-48 my-2 text-center"><thead><tr class="bg-muted"><th>A</th><th>B</th><th>A AND B</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></tbody></table>
        </li>
        <li><b>උදාහරණය:</b> 0101₂ AND 0011₂
            <pre class="font-mono bg-muted p-2 rounded mt-1">  0101\n& 0011\n------\n  0001₂</pre>
        </li>
        <li><b>ප්‍රායෝගික භාවිතය:</b> යම් බිටු රටාවක නිශ්චිත බිටු කිහිපයක් පමණක් "තෝරා ගැනීමට" (Masking) භාවිතා කරයි.</li>
      </ul>

      <h3 class="mt-4">iii. OR මෙහෙයුම (තාර්කික එකතුව)</h3>
      <ul>
        <li><b>ක්‍රියාව:</b> බිටු යුගලයක් මත ක්‍රියා කරයි. අවම වශයෙන් එක් බිටුවක් හෝ 1 නම්, ප්‍රතිඵලය 1 වේ. බිටු දෙකම 0 නම් පමණක් ප්‍රතිඵලය 0 වේ.</li>
        <li><b>සත්‍යතා වගුව:</b> <br/>
             <table class="border w-48 my-2 text-center"><thead><tr class="bg-muted"><th>A</th><th>B</th><th>A OR B</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></tbody></table>
        </li>
        <li><b>උදාහරණය:</b> 0101₂ OR 0011₂
             <pre class="font-mono bg-muted p-2 rounded mt-1">  0101\n| 0011\n------\n  0111₂</pre>
        </li>
        <li><b>ප්‍රායෝගික භාවිතය:</b> නිශ්චිත බිටු කිහිපයක් "ON කිරීමට" (Set a bit) භාවිතා කරයි.</li>
      </ul>
      
      <h3 class="mt-4">iv. XOR (Exclusive OR) මෙහෙයුම (විශේෂිත OR)</h3>
      <ul>
        <li><b>ක්‍රියාව:</b> බිටු යුගලයක් මත ක්‍රියා කරයි. බිටු දෙක එකිනෙකට වෙනස් නම් පමණක් (එකක් 0 සහ අනෙක 1 නම්), ප්‍රතිඵලය 1 වේ. බිටු දෙකම සමාන නම් (දෙකම 0 හෝ දෙකම 1), ප්‍රතිඵලය 0 වේ.</li>
        <li><b>සත්‍යතා වගුව:</b> <br/>
             <table class="border w-48 my-2 text-center"><thead><tr class="bg-muted"><th>A</th><th>B</th><th>A XOR B</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></tbody></table>
        </li>
        <li><b>උදාහරණය:</b> 0101₂ XOR 0011₂
             <pre class="font-mono bg-muted p-2 rounded mt-1">  0101\n^ 0011\n------\n  0110₂</pre>
        </li>
        <li><b>ප්‍රායෝගික භාවිතය:</b> දත්ත ගුප්ත කේතනය (Encryption) සහ දෝෂ හඳුනාගැනීමේ (Error Detection) ක්‍රියාවලි සඳහා බහුලව භාවිතා වේ. XOR මෙහෙයුමේ ඇති විශේෂ ලක්ෂණය නම්, ප්‍රතිඵලය නැවතත් එක් ආදානයක් සමඟ XOR කළ විට අනෙක් ආදානය ලැබීමයි (<code>(A XOR B) XOR B = A</code>).</li>
      </ul>
    `,
    tags: ["bitwise", "logic operations", "AND", "OR", "XOR", "NOT"],
};
