
import type { Note } from "../../types";

export const note_9_8_1: Note = {
    id: "note-9-8-1",
    title: "පාලන ව්‍යුහ හැඳින්වීම සහ අනුක්‍රමය",
    type: "html",
    content: `
      <h2>පාලන ව්‍යුහ හැඳින්වීම (Introduction to Control Structures)</h2>
      <p>පාලන ව්‍යුහ යනු වැඩසටහනක ප්‍රකාශ (statements) ක්‍රියාත්මක වන අනුපිළිවෙල පාලනය කරන ක්‍රමලේඛන අංගයන් ය. සාමාන්‍යයෙන්, Python කේතයක් ඉහළ සිට පහළට, එක පේළියක් බැගින් ක්‍රියාත්මක වේ. මෙය <b>අනුක්‍රමික ප්‍රවාහය (Sequential Flow)</b> ලෙස හැඳින්වේ. නමුත් බොහෝ විට අපට මෙම සරල ප්‍රවාහය වෙනස් කිරීමට අවශ්‍ය වේ—නිදසුනක් ලෙස, යම් කොන්දේසියක් මත පදනම්ව කේත කොටසක් මඟ හැරීමට හෝ යම් කේත කොටසක් කිහිප වතාවක් නැවත ක්‍රියාත්මක කිරීමට. මේ සඳහා තේරීම් සහ පුනරාවර්තන ව්‍යුහ භාවිතා කරයි.</p>

      <h3>පාලන ප්‍රවාහයේ මූලික වර්ග 3</h3>
      <ol class="space-y-2 list-decimal list-inside my-4">
        <li><b>අනුක්‍රමය (Sequence):</b> ප්‍රකාශ, ඒවා ලියා ඇති අනුපිළිවෙලටම, එකින් එක ක්‍රියාත්මක වීම.</li>
        <li><b>තේරීම (Selection):</b> යම් කොන්දේසියක් සත්‍ය හෝ අසත්‍ය වීම මත ක්‍රියාත්මක විය යුතු කේත කොටස තෝරා ගැනීම (<code>if</code>, <code>elif</code>, <code>else</code>).</li>
        <li><b>පුනරාවර්තනය (Repetition / Iteration):</b> යම් කේත කොටසක් කොන්දේසියක් සපුරාලන තුරු හෝ නිශ්චිත වාර ගණනක් නැවත නැවත ක්‍රියාත්මක කිරීම (<code>for</code>, <code>while</code>).</li>
      </ol>

      <h3 class="mt-4">1. අනුක්‍රමය (Sequence)</h3>
      <p>මෙය සරලම පාලන ව්‍යුහයයි. මෙහිදී, කේතයේ ඇති ප්‍රකාශ එකින් එක, ඒවා ලියා ඇති අනුපිළිවෙලටම ක්‍රියාත්මක වේ. පහත උදාහරණයේ, එක් එක් <code>print</code> ප්‍රකාශය පිළිවෙලින් ක්‍රියාත්මක වේ.</p>
      
      <Activity id="python-sandbox" code={\`# Sequential Execution
# Each line is executed one after the other, from top to bottom.

print("First, this line will be printed.")
print("Then, this second line will be printed.")
print("Finally, this is the third line.")

variable_a = 10
variable_b = 20
result = variable_a + variable_b
print(f"The result of {variable_a} + {variable_b} is {result}.")
\`} />

      <h3 class="mt-4">Python හි ඉන්ඩෙන්ටේෂන් (Indentation)</h3>
      <p>බොහෝ ක්‍රමලේඛන භාෂා වල <code>{ }</code> වැනි වරහන්, කේත කුට්ටි (code blocks) වෙන්කර දැක්වීමට භාවිතා කරන අතර, Python මෙම කාර්යය සඳහා <b>ඉන්ඩෙන්ටේෂන් (Indentation)</b>, එනම් පේළියක ආරම්භයේ ඇති හිස්තැන් භාවිතා කරයි. <code>if</code>, <code>while</code>, <code>for</code> වැනි පාලන ව්‍යුහයන්ට අයත් කේත කුට්ටි හඳුනා ගන්නේ මෙම හිස්තැන් මගිනි. එකම කුට්ටියකට අයත් සියලුම ප්‍රකාශ එකම මට්ටමකින් (සාමාන්‍යයෙන් හිස්තැන් 4ක්) indent කළ යුතුය. මෙම ක්‍රමය, කේතය වඩාත් පිරිසිදුව සහ කියවීමට පහසුව තබා ගැනීමට උපකාරී වේ.</p>
    `,
    tags: ["control structures", "sequence", "indentation", "python"],
};
