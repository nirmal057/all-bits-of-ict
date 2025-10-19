
import type { Note } from "../../types";

export const note_9_8_2: Note = {
    id: "note-9-8-2",
    title: "if ප්‍රකාශය (Simple Selection)",
    type: "html",
    content: `
      <h2><code>if</code> ප්‍රකාශය (Simple Selection)</h2>
      <p>මෙය තේරීම් ව්‍යුහවලින් සරලම එකයි. <code>if</code> ප්‍රකාශය මගින්, ලබා දී ඇති කොන්දේසියක් (condition) සත්‍ය (True) වන්නේ දැයි පරීක්ෂා කරයි. කොන්දේසිය සත්‍ය නම් පමණක්, ඊට අදාළ කේත කුට්ටිය (code block) ක්‍රියාත්මක වේ. කොන්දේසිය අසත්‍ය (False) නම්, එම කේත කුට්ටිය සම්පූර්ණයෙන්ම මඟ හරිනු ලැබේ.</p>
      
      <h4 class="mt-4">Syntax</h4>
      <pre class="bg-gray-100 dark:bg-gray-800 p-3 rounded-md mt-2"><code>if condition:
    # block of code to be executed if the condition is true
    statement_1
    statement_2
</code></pre>
      <p>මෙහි <code>condition</code> යනු <code>True</code> හෝ <code>False</code> යන boolean අගයක් ලබා දෙන ඕනෑම ප්‍රකාශනයකි (උදා: <code>age > 18</code>, <code>x == 10</code>).</p>
      
      <h4 class="mt-4">උදාහරණය 1: ඡන්දය ප්‍රකාශ කිරීමේ සුදුසුකම</h4>
      <Activity id="python-sandbox" code={\`# Example 1: Simple 'if' statement
age = 20

print(f"The age is {age}.")

# Check if the age is 18 or greater
if age >= 18:
    print("You are eligible to vote.")

# This line will always be printed because it is outside the if block
print("End of program.")
\`} />

      <h4 class="mt-4">උදාහරණය 2: උෂ්ණත්වය පරීක්ෂා කිරීම</h4>
      <Activity id="python-sandbox" code={\`# Example 2: Another condition
temperature = 15

print(f"Current temperature is {temperature}°C.")

if temperature < 20:
    print("It might be a good idea to wear a jacket.")
\`} />
    `,
    tags: ["control structures", "selection", "if", "python"],
    relatedQuestions: [{ id: "pq-2022-p1-41", content: "", questionNumber: 0, correctAnswer: 0, options: []}],
};
