
import type { Note } from "../../types";

export const note_9_8_3: Note = {
    id: "note-9-8-3",
    title: "පුනරාවර්තන ව්‍යුහ (Loops)",
    type: "html",
    content: `
      <h2>3. පුනරාවර්තනය / ලූපනය (Repetition / Looping)</h2>
      <p>පුනරාවර්තන ව්‍යුහ, යම් කේත කොටසක් කොන්දේසියක් සපුරාලන තුරු හෝ නිශ්චිත වාර ගණනක් නැවත නැවත ක්‍රියාත්මක කිරීමට භාවිතා කරයි. Python හි ප්‍රධාන ලූප වර්ග දෙකකි: <code>while</code> සහ <code>for</code>.</p>

      <h3 class="mt-4"><code>while</code> ලූපය</h3>
      <p><code>while</code> ලූපය, ලබා දී ඇති කොන්දේසියක් සත්‍ය (True) ව පවතින තාක් කල්, ඊට අදාළ කේත කුට්ටිය නැවත නැවත ක්‍රියාත්මක කරයි. කොන්දේසිය ආරම්භයේදීම අසත්‍ය නම්, ලූපය කිසිසේත්ම ක්‍රියාත්මක නොවේ. ලූපය අනන්ත වාරයක් ක්‍රියාත්මක වීම වැළැක්වීමට (infinite loop), ලූපය තුළ කොන්දේසියට බලපාන විචල්‍යය යාවත්කාලීන කිරීම අත්‍යවශ්‍ය වේ.</p>
      
      <h4>උදාහරණය: 1 සිට 5 දක්වා සංඛ්‍යා මුද්‍රණය කිරීම</h4>
      <Activity id="python-sandbox" code={\`count = 1
while count <= 5:
    print(count)
    count = count + 1  # Increment the counter

print("Loop finished!")\`}/>

      <h3 class="mt-4"><code>for</code> ලූපය</h3>
      <p><code>for</code> ලූපය, අනුක්‍රමයක් (sequence) - එනම් ලැයිස්තුවක් (list), ටියුපලයක් (tuple), ශබ්දකෝෂයක් (dictionary), කට්ටලයක් (set), හෝ තන්තුවක් (string) - හරහා පුනරාවර්තනය වීමට භාවිතා කරයි. මෙය බොහෝ විට "නිශ්චිත පුනරාවර්තනයක්" (definite iteration) ලෙස හැඳින්වේ, මන්ද ලූපය ක්‍රියාත්මක වන වාර ගණන අනුක්‍රමයේ දිග මත තීරණය වන බැවිනි.</p>

      <h4>උදාහරණය 1: ලැයිස්තුවක් හරහා පුනරාවර්තනය</h4>
      <Activity id="python-sandbox" code={\`fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)\`}/>

      <h4>උදාහරණය 2: <code>range()</code> ශ්‍රිතය භාවිතය</h4>
      <p>නිශ්චිත වාර ගණනක් ලූපය ක්‍රියාත්මක කිරීමට <code>range()</code> ශ්‍රිතය බහුලව භාවිතා වේ.</p>
      <Activity id="python-sandbox" code={\`# Prints numbers from 0 to 4
for i in range(5):
    print(i)\`}/>
    `,
    tags: ["control structures", "repetition", "looping", "while", "for", "python"],
};
