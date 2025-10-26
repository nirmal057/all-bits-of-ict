
import type { Note } from "../../types";

export const note_9_3_0: Note = {
    id: "note-9-3-0",
    title: "ඇල්ගොරිතමික ප්‍රවේශය",
    type: "html",
    content: `
      <h2>ඇල්ගොරිතමික ප්‍රවේශය (Algorithmic Approach)</h2>
      <p>ඇල්ගොරිතමයක් යනු ගැටලුවක් විසඳීම සඳහා වූ, මනාව නිර්වචනය කරන ලද (පැහැදිලි සහ අපැහැදිලි නොවන) උපදෙස් මාලාවක සීමිත අනුක්‍රමයකි. ඇල්ගොරිතම, විසඳුමක තාර්කික සැලැස්ම නිරූපණය කිරීමට භාවිතා කරයි. හොඳ ඇල්ගොරිතමයකට නිශ්චිත ආදානයක්, පැහැදිලි ක්‍රියාවලියක් සහ නිශ්චිත ප්‍රතිදානයක් තිබිය යුතුය.</p>

      <h3>ඇල්ගොරිතම නිරූපණය කරන ආකාර</h3>
      <p>ඇල්ගොරිතම ප්‍රධාන ආකාර දෙකකින් නිරූපණය කළ හැක:</p>
      <ul>
        <li><b>ප්‍රස්තාරිකව (Graphically):</b> ගැලීම් සටහන (Flowchart)</li>
        <li><b>පෙළ ලෙස (Textually):</b> ව්‍යාජ කේතය (Pseudocode)</li>
      </ul>

      <h3 class="mt-4">ගැලීම් සටහන (Flowchart)</h3>
      <p>ගැලීම් සටහනක් මගින් විසඳුමක පියවර සහ පාලන ප්‍රවාහය (control flow) දෘශ්‍යමය වශයෙන් නිරූපණය කිරීමට සම්මත සංකේත භාවිතා කරයි.</p>
      <div class="overflow-x-auto my-4"><table class="w-full border">
        <thead class="bg-muted"><tr class="text-left"><th class="p-2 border">සංකේතය</th><th class="p-2 border">නම</th><th class="p-2 border">විස්තරය</th></tr></thead>
        <tbody>
          <tr><td class="border p-2 text-center"><div class="w-32 h-16 border-2 border-foreground rounded-full mx-auto flex items-center justify-center">ඕවලාකාරය</div></td><td class="p-2 border font-semibold">Terminal</td><td class="p-2 border">ඇල්ගොරිතමයේ ආරම්භය හෝ අවසානය දක්වයි (Start / End).</td></tr>
          <tr><td class="border p-2 text-center"><div class="w-32 h-16 border-2 border-foreground -skew-x-12 mx-auto flex items-center justify-center skew-x-12">සමාන්තරාස්‍රය</div></td><td class="p-2 border font-semibold">Input/Output</td><td class="p-2 border">දත්ත ආදානය කිරීම (උදා: Read, Input) හෝ ප්‍රතිදානය කිරීම (උදා: Print, Display).</td></tr>
          <tr><td class="border p-2 text-center"><div class="w-24 h-24 border-2 border-foreground rotate-45 mx-auto flex items-center justify-center"><div class="-rotate-45">දියමන්තිය</div></div></td><td class="p-2 border font-semibold">Decision</td><td class="p-2 border">කොන්දේසියක් මත පදනම්ව තීරණයක් ගනී. ප්‍රතිඵලය සත්‍ය (Yes/True) හෝ අසත්‍ය (No/False) විය හැක.</td></tr>
          <tr><td class="border p-2 text-center"><div class="w-32 h-16 border-2 border-foreground mx-auto flex items-center justify-center">සෘජුකෝණාස්‍රය</div></td><td class="p-2 border font-semibold">Process</td><td class="p-2 border">ගණනය කිරීමක් හෝ දත්ත පැවරීමක් වැනි ක්‍රියාවලියක් නිරූපණය කරයි.</td></tr>
          <tr><td class="border p-2 text-center"><div class="text-4xl font-bold">→</div></td><td class="p-2 border font-semibold">Flow Lines</td><td class="p-2 border">පාලනයේ ගැලීම, එනම් පියවර අනුගමනය කළ යුතු දිශාව පෙන්වයි.</td></tr>
          <tr><td class="border p-2 text-center"><div class="w-16 h-16 border-2 border-foreground rounded-full mx-auto flex items-center justify-center">වෘත්තය</div></td><td class="p-2 border font-semibold">Connector</td><td class="p-2 border">විශාල ගැලීම් සටහනක, එකම පිටුව තුළ එක් කොටසක් තවත් කොටසක් සමඟ සම්බන්ධ කිරීමට යොදා ගනී.</td></tr>
          <tr><td class="border p-2 text-center"><div class="p-2 border-2 border-foreground"><div class="w-24 h-12 border-l-2 border-r-2 border-foreground mx-auto flex items-center justify-center"></div></div></td><td class="p-2 border font-semibold">Pre-defined Process / Sub-routine</td><td class="p-2 border">වෙනත් තැනක නිර්වචනය කරන ලද උප-ක්‍රියාවලියක් හෝ ශ්‍රිතයක් කැඳවීම නිරූපණය කරයි.</td></tr>
        </tbody>
      </table></div>

      <h3 class="mt-4">ව්‍යාජ කේතය (Pseudocode)</h3>
      <p>ව්‍යාජ කේතය යනු ඉංග්‍රීසි භාෂාවට සමාන, නමුත් ක්‍රමලේඛන භාෂාවක ව්‍යුහයට අනුකූලව ලියන ලද, ඇල්ගොරිතමයක් විස්තර කරන ක්‍රමයකි. එයට නිශ්චිත වාක්‍ය වින්‍යාසයක් (syntax) නොමැති අතර, අදහස පැහැදිලිව සන්නිවේදනය කිරීම එහි මූලික අරමුණයි.</p>
       <p><b>පොදු මූල පද:</b></p>
      <ul>
        <li><b>ආදානය:</b> <code>GET</code>, <code>READ</code>, <code>INPUT</code></li>
        <li><b>ප්‍රතිදානය:</b> <code>PRINT</code>, <code>DISPLAY</code>, <code>OUTPUT</code></li>
        <li><b>සැකසීම:</b> <code>SET</code>, <code>CALCULATE</code>, <code>PROCESS</code>, <code>COMPUTE</code></li>
      </ul>
      <pre><code>Begin
  Read age
  If age < 18 then
    Display "Not eligible to vote"
  Else
    Display "Eligible to vote"
  Endif
End
      </code></pre>

      <h3 class="mt-4">අත් අනුරේඛනය (Hand Tracing)</h3>
      <p>ඇල්ගොරිතමයක් හෝ ව්‍යාජ කේතයක් ලියා අවසන් වූ පසු, එය නිවැරදිව ක්‍රියා කරන්නේ දැයි පරීක්ෂා කිරීමට අත් අනුරේඛනයක් භාවිතා කරයි. මෙහිදී, විවිධ ආදාන අගයන් සඳහා, වැඩසටහන පේළියෙන් පේළිය ක්‍රියාත්මක වන විට විචල්‍යයන්ගේ අගයන් වෙනස් වන ආකාරය වගුවක සටහන් කරනු ලැබේ. මෙමගින් ක්‍රමලේඛනය කිරීමට පෙරම ඇල්ගොරිතමයේ ඇති තාර්කික දෝෂ හඳුනාගත හැක.</p>
    `,
    tags: ["algorithms", "flowcharts", "pseudocode", "hand tracing"],
    relatedQuestions: ["pq-2022-p1-36", "pq-2022-p2-3a", "pq-2022-p2-8c", {id: "pq-2020-p1-32"}, {id: "pq-2020-p1-33"}, {id: "pq-2020-p1-34"}],
};

  





