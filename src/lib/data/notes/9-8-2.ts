
import type { Note } from "../../types";

export const note_9_8_2: Note = {
    id: "note-9-8-2",
    title: "තේරීම් ව්‍යුහ (if, elif, else)",
    type: "html",
    content: `
      <h2>2. තේරීම (Selection)</h2>
      <p>තේරීම් ව්‍යුහ, යම් කොන්දේසියක් (condition) සත්‍ය (True) හෝ අසත්‍ය (False) වීම මත පදනම්ව, වැඩසටහනේ ගමන් මග වෙනස් කිරීමට යොදා ගනී. මෙමගින් වැඩසටහනට "තීරණ" ගැනීමට හැකියාව ලැබේ.</p>

      <h3 class="mt-4"><code>if</code> ප්‍රකාශය</h3>
      <p>මෙය සරලම තේරීම් ව්‍යුහයයි. මෙහිදී, ලබා දී ඇති කොන්දේසිය සත්‍ය නම් පමණක්, ඊට අදාළ කේත කුට්ටිය ක්‍රියාත්මක වේ. කොන්දේසිය අසත්‍ය නම්, එම කේත කුට්ටිය සම්පූර්ණයෙන්ම මඟ හරිනු ලැබේ.</p>
      <Activity id="python-sandbox" code={\`age = 20

if age >= 18:
    print("You are eligible to vote.")

# This line will always be printed because it is not inside the if block
print("End of program.")\`}/>

      <h3 class="mt-4"><code>if-else</code> ප්‍රකාශය</h3>
      <p>මෙහිදී, කොන්දේසිය සත්‍ය නම් එක් කේත කොටසක් ද (<code>if</code> කොටස), අසත්‍ය නම් වෙනත් කේත කොටසක් ද (<code>else</code> කොටස) ක්‍රියාත්මක වේ. ඕනෑම අවස්ථාවක මෙම කොටස් දෙකෙන් එකක් පමණක් ක්‍රියාත්මක වීම සහතික කෙරේ.</p>
      <Activity id="python-sandbox" code={\`temperature = 30

if temperature > 28:
    print("It is a hot day.")
else:
    print("It is not a hot day.")\`}/>

      <h3 class="mt-4"><code>if-elif-else</code> ප්‍රකාශය (Multi-way Selection)</h3>
      <p>කොන්දේසි කිහිපයක් එකින් එක පරීක්ෂා කිරීමට මෙම ව්‍යුහය භාවිතා කරයි. Python, පළමු <code>if</code> කොන්දේසියේ සිට පිළිවෙලින් පහළට පරීක්ෂා කරයි.</p>
      <ul>
        <li>යම් කොන්දේසියක් සත්‍ය වූ විට, ඊට අදාළ කේත කොටස ක්‍රියාත්මක කර, සම්පූර්ණ <code>if-elif-else</code> ව්‍යුහයෙන් ඉවත් වේ.</li>
        <li>කිසිදු <code>if</code> හෝ <code>elif</code> කොන්දේසියක් සත්‍ය නොවන්නේ නම්, අවසානයේ ඇති <code>else</code> කොටස ක්‍රියාත්මක වේ (<code>else</code> කොටසක් තිබේ නම්).</li>
      </ul>
      <Activity id="python-sandbox" code={\`score = 75

# Check the score and print the grade
if score >= 80:
    print("Grade: A")
elif score >= 65:
    print("Grade: B")
elif score >= 50:
    print("Grade: C")
else:
    print("Grade: F")

# Try changing the 'score' value to see different outputs!\`}/>
    `,
    tags: ["control structures", "selection", "if", "else", "elif", "python"],
    relatedQuestions: [{ id: "pq-2022-p1-41", content: "", questionNumber: 0, correctAnswer: 0, options: []}],
};
