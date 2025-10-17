
import type { Note } from "../../types";
import { NumberDisplay } from "@/components/number-display";
import React from 'react';

export const note_3_1_2: Note = {
    id: "note-3-1-2",
    title: "Number System Conversions",
    type: "html",
    content: `
      <h2>සංඛ්‍යා පද්ධති අතර පරිවර්තන (Conversions)</h2>
      <p>විභාගයේදී අනිවාර්යයෙන්ම ප්‍රශ්න එන කොටසකි. ක්‍රමවේදය නිවැරදිව තේරුම් ගැනීම ඉතා වැදගත් වේ.</p>

      <h3>i. දශම (Decimal) සිට අනෙක් පාද වලට</h3>
      <p><b>පූර්ණ සංඛ්‍යා සඳහා:</b> දශම සංඛ්‍යාව, පරිවර්තනය කළ යුතු පාදයෙන් (2, 8, හෝ 16) ඉතිරිය 0 වන තුරු නැවත නැවත බෙදීම සිදු කරයි. පිළිතුර පහළ සිට ඉහළට (යට සිට උඩට) ලියනු ලැබේ.</p>
      <p><i>උදාහරණය: 43₁₀ ද්විමය, අෂ්ටම සහ ෂඩ් දශම වලට හරවමු.</i></p>
      <div class="grid md:grid-cols-3 gap-4 my-4">
        <div class="p-2 border rounded"><b>ද්විමයට (පාදය 2)</b><pre class="font-mono text-sm mt-2">
2 | 43  remainder
  +----
2 | 21 --- 1
  +----
2 | 10 --- 1
  +----
2 | 5  --- 0
  +----
2 | 2  --- 1
  +----
2 | 1  --- 0
  +----
    0  --- 1

Answer: 101011₂
</pre></div>
        <div class="p-2 border rounded"><b>අෂ්ටමයට (පාදය 8)</b><pre class="font-mono text-sm mt-2">
8 | 43  remainder
  +----
8 | 5  --- 3
  +----
    0  --- 5

Answer: 53₈
</pre></div>
        <div class="p-2 border rounded"><b>ෂඩ් දශමයට (පාදය 16)</b><pre class="font-mono text-sm mt-2">
16 | 43  remainder
   +----
16 | 2  --- 11 (B)
   +----
     0  --- 2

Answer: 2B₁₆
</pre></div>
      </div>
      
      <p><b>භාග සංඛ්‍යා සඳහා:</b> දශම භාග කොටස, පරිවර්තනය කළ යුතු පාදයෙන් භාග කොටස 0 වන තුරු නැවත නැවත ගුණ කිරීම සිදු කරයි. පිළිතුර සඳහා පූර්ණ සංඛ්‍යා කොටස් ඉහළ සිට පහළට (උඩ සිට යටට) ගනු ලැබේ.</p>
      <div class="p-4 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-md my-2 text-sm"><b>විභාග ඉලක්කය:</b> 2024 Paper I, Q7 වැනි ප්‍රශ්න සඳහා මෙම පරිවර්තන ක්‍රමය අත්‍යවශ්‍ය වේ.</div>
      <p><i>උදාහරණය: 0.125₁₀ ද්විමයට හරවමු.</i></p>
      <pre class="font-mono text-sm p-2 bg-muted rounded">
0.125 x 2 = 0.25  (Integer part: 0)
0.25  x 2 = 0.5   (Integer part: 0)
0.5   x 2 = 1.0   (Integer part: 1)

Answer: 0.001₂
</pre>

      <h3>ii. අනෙක් පාද වලින් දශම (Decimal) වලට</h3>
      <p>සංඛ්‍යාවේ එක් එක් ඉලක්කම, එහි ස්ථානීය අගයෙන් (Positional Value) ගුණ කර ලැබෙන අගයන්ගේ එකතුව ගනු ලැබේ.</p>
      <p><i>උදාහරණය: 101011₂ දශමයට හරවමු.</i></p>
      <div><NumberDisplay value="101011" base={2} /></div>
      <p class="font-mono text-sm p-2 bg-muted rounded my-2">= (1 × 2⁵) + (0 × 2⁴) + (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰)<br>
      = (1 × 32) + (0 × 16) + (1 × 8) + (0 × 4) + (1 × 2) + (1 × 1)<br>
      = 32 + 0 + 8 + 0 + 2 + 1 = 43₁₀</p>
      <p><i>උදාහරණය: 2B₁₆ දශමයට හරවමු. (B = 11)</i></p>
      <div><NumberDisplay value="2B" base={16} /></div>
      <p class="font-mono text-sm p-2 bg-muted rounded my-2">= (2 × 16¹) + (11 × 16⁰)<br>
      = (2 × 16) + (11 × 1)<br>
      = 32 + 11 = 43₁₀</p>

      <h3>iii. කෙටි ක්‍රම: ද්විමය ↔ අෂ්ටම / ෂඩ් දශම</h3>
      <p>මෙම ක්‍රමය විභාගයේදී කාලය ඉතිරි කර ගැනීමට ඉතා ප්‍රයෝජනවත් වේ.</p>
      <ul>
          <li><b>ද්විමය ↔ අෂ්ටම (පාදය 8 = 2³):</b> ද්විමය ඉලක්කම් දකුණේ සිට තුන බැගින් (3-bit) කාණ්ඩ කරයි.</li>
          <li><b>ද්විමය ↔ ෂඩ් දශම (පාදය 16 = 2⁴):</b> ද්විමය ඉලක්කම් දකුණේ සිට හතර බැගින් (4-bit) කාණ්ඩ කරයි.</li>
      </ul>
      <p><i>උදාහරණය: 11101001₂ අෂ්ටම සහ ෂඩ් දශම වලට හරවමු.</i></p>
      <div class="grid md:grid-cols-2 gap-4 my-4">
        <div class="p-2 border rounded"><b>අෂ්ටමයට:</b>
          <p class="text-sm mt-2">දකුණේ සිට 3 බැගින් කාණ්ඩ කරන්න: 011 | 101 | 001</p>
          <div class="flex justify-around items-center font-mono text-lg my-2">
            <div><NumberDisplay value="011" base={2} /><p class="text-center">3</p></div>
            <div><NumberDisplay value="101" base={2} /><p class="text-center">5</p></div>
            <div><NumberDisplay value="001" base={2} /><p class="text-center">1</p></div>
          </div>
          <p class="mt-2"><b>Answer: 351₈</b></p>
        </div>
        <div class="p-2 border rounded"><b>ෂඩ් දශමයට:</b>
          <p class="text-sm mt-2">දකුණේ සිට 4 බැගින් කාණ්ඩ කරන්න:</p>
          <div class="flex justify-around items-center font-mono text-lg my-2">
            <div><NumberDisplay value="1110" base={2} /><p class="text-center">14 (E)</p></div>
            <div><NumberDisplay value="1001" base={2} /><p class="text-center">9</p></div>
          </div>
          <p class="mt-2"><b>Answer: E9₁₆</b></p>
        </div>
      </div>
    `,
    tags: ["number systems", "conversion", "decimal", "binary", "octal", "hexadecimal"],
    activities: ["activity-number-system-converter"],
};
