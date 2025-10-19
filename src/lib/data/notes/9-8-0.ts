
import type { Note } from "../../types";

export const note_9_8_0: Note = {
    id: "note-9-8-0",
    title: "9.8 පාලන ව්‍යුහ",
    type: "html",
    content: `
      <h2>9.8 පාලන ව්‍යුහ (Control Structures)</h2>
      <p>පාලන ව්‍යුහ යනු වැඩසටහනක ප්‍රකාශ (statements) ක්‍රියාත්මක වන අනුපිළිවෙල පාලනය කරන ක්‍රමලේඛන අංගයන් ය. සාමාන්‍යයෙන් කේතය ඉහළ සිට පහළට ක්‍රියාත්මක වුවද, පාලන ව්‍යුහ භාවිතයෙන් එම ප්‍රවාහය වෙනස් කළ හැක.</p>

      <h3>1. අනුක්‍රමය (Sequence)</h3>
      <p>මෙය සරලම පාලන ව්‍යුහයයි. මෙහිදී, කේතයේ ඇති ප්‍රකාශ එකින් එක, ඒවා ලියා ඇති අනුපිළිවෙලටම ක්‍රියාත්මක වේ.</p>

      <h3>2. තේරීම (Selection)</h3>
      <p>මෙම ව්‍යුහය, යම් කොන්දේසියක් (condition) සත්‍ය හෝ අසත්‍ය වීම මත ක්‍රියාත්මක විය යුතු කේත කොටස තෝරා ගැනීමට භාවිතා කරයි.</p>
      <ul>
        <li><b><code>if</code>:</b> යම් කොන්දේසියක් සත්‍ය නම් පමණක් කේත කොටසක් ක්‍රියාත්මක කරයි.</li>
        <li><b><code>if-else</code>:</b> කොන්දේසිය සත්‍ය නම් එක් කේත කොටසක් ද, අසත්‍ය නම් වෙනත් කේත කොටසක් ද ක්‍රියාත්මක කරයි.</li>
        <li><b><code>if-elif-else</code>:</b> කොන්දේසි කිහිපයක් එකින් එක පරීක්ෂා කිරීමට භාවිතා කරයි.</li>
      </ul>
      <Activity id="python-sandbox" code={\`score = 75

# Check the score and print the result
if score >= 80:
    print("Distinction")
elif score >= 50:
    print("Pass")
else:
    print("Fail")

# Try changing the 'score' value to see different outputs!\`}/>

      <h3>3. පුනරාවර්තනය (Repetition / Looping)</h3>
      <p>මෙම ව්‍යුහය, යම් කේත කොටසක් කිහිප වතාවක් නැවත නැවත ක්‍රියාත්මක කිරීමට භාවිතා කරයි.</p>
      <ul>
        <li><b><code>while</code> loop:</b> යම් කොන්දේසියක් සත්‍යව පවතින තාක් කල් කේත කොටසක් නැවත නැවත ක්‍රියාත්මක කරයි.</li>
        <li><b><code>for</code> loop:</b> අනුක්‍රමයක් (list, tuple, string වැනි) හරහා පුනරාවර්තනය වීමට භාවිතා කරයි.</li>
      </ul>
      <Activity id="python-sandbox" code={\`# --- while loop example ---
print("While loop:")
count = 0
while count < 5:
    print(count)
    count += 1 # This is important to avoid an infinite loop!

print("----------")

# --- for loop example ---
print("For loop:")
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)\`}/>
      
      <h3>හිස්තැන් තැබීම (Indentation)</h3>
      <p>Python හිදී, <code>if</code>, <code>while</code>, <code>for</code> වැනි පාලන ව්‍යුහයන්ට අයත් කේත කුට්ටි (code blocks) හඳුනා ගන්නේ වරහන් වලින් නොව, පේළියේ ආරම්භයේ ඇති හිස්තැන් (indentation) මගිනි. එකම කුට්ටියකට අයත් සියලුම ප්‍රකාශ එකම මට්ටමකින් indent කළ යුතුය.</p>
    `,
    tags: ["control structures", "if", "for", "while", "python", "selection", "repetition"],
    relatedQuestions: [{ id: "pq-2022-p1-41", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2022-p2-3b", content: "", questionNumber: "", totalMarks: 0}, { id: "pq-2022-p2-8a-i", content: "", questionNumber: "", totalMarks: 0}],
};

  

