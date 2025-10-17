
import type { Note } from "../../types";

export const note_3_1_2: Note = {
    id: "note-3-1-2",
    title: "Number System Conversions",
    type: "html",
    content: `
      <h2>සංඛ්‍යා පද්ධති අතර පරිවර්තන (Conversions)</h2>
      <p>විභාගයේදී අනිවාර්යයෙන්ම ප්‍රශ්න එන කොටසකි. ක්‍රමවේදය නිවැරදිව තේරුම් ගැනීම ඉතා වැදගත් වේ.</p>

      <h3>i. දශම (Decimal) සිට අනෙක් පාද වලට</h3>
      <p><b>පූර්ණ සංඛ්‍යා සඳහා:</b> දශම සංඛ්‍යාව, පරිවර්තනය කළ යුතු පාදයෙන් ඉතිරිය 0 වන තුරු නැවත නැවත බෙදීම සිදු කරයි. පිළිතුර සඳහා ඉතිරි වන අගයන් පහළ සිට ඉහළට (යට සිට උඩට) කියවනු ලැබේ.</p>
      <p><i>උදාහරණය: 43₁₀ ද්විමය, අෂ්ටම සහ ෂඩ් දශම වලට හරවමු.</i></p>
      
      <div class="grid md:grid-cols-3 gap-4 my-4">
        <div class="p-4 border rounded-lg bg-muted/30">
          <h4 class="font-bold mb-2">ද්විමයට (පාදය 2)</h4>
          <table class="w-full text-center font-mono text-sm">
            <tbody>
              <tr><td class="w-1/4">2</td><td class="border-l-2 border-foreground w-1/2">43</td><td></td></tr>
              <tr><td class="w-1/4">2</td><td class="border-l-2 border-foreground w-1/2">21</td><td class="pl-2 text-left text-primary font-bold">R 1</td></tr>
              <tr><td class="w-1/4">2</td><td class="border-l-2 border-foreground w-1/2">10</td><td class="pl-2 text-left text-primary font-bold">R 1</td></tr>
              <tr><td class="w-1/4">2</td><td class="border-l-2 border-foreground w-1/2">5</td><td class="pl-2 text-left text-primary font-bold">R 0</td></tr>
              <tr><td class="w-1/4">2</td><td class="border-l-2 border-foreground w-1/2">2</td><td class="pl-2 text-left text-primary font-bold">R 1</td></tr>
              <tr><td class="w-1/4">2</td><td class="border-l-2 border-foreground w-1/2">1</td><td class="pl-2 text-left text-primary font-bold">R 0</td></tr>
              <tr><td class="w-1/4"></td><td class="border-l-2 border-foreground w-1/2">0</td><td class="pl-2 text-left text-primary font-bold">R 1</td></tr>
            </tbody>
          </table>
          <p class="mt-2 text-center">පහළ සිට ඉහළට කියවන්න: <b class="font-mono">101011₂</b></p>
        </div>
        <div class="p-4 border rounded-lg bg-muted/30">
          <h4 class="font-bold mb-2">අෂ්ටමයට (පාදය 8)</h4>
           <table class="w-full text-center font-mono text-sm">
            <tbody>
              <tr><td class="w-1/4">8</td><td class="border-l-2 border-foreground w-1/2">43</td><td></td></tr>
              <tr><td class="w-1/4">8</td><td class="border-l-2 border-foreground w-1/2">5</td><td class="pl-2 text-left text-primary font-bold">R 3</td></tr>
              <tr><td class="w-1/4"></td><td class="border-l-2 border-foreground w-1/2">0</td><td class="pl-2 text-left text-primary font-bold">R 5</td></tr>
            </tbody>
          </table>
           <p class="mt-2 text-center">පහළ සිට ඉහළට කියවන්න: <b class="font-mono">53₈</b></p>
        </div>
        <div class="p-4 border rounded-lg bg-muted/30">
          <h4 class="font-bold mb-2">ෂඩ් දශමයට (පාදය 16)</h4>
           <table class="w-full text-center font-mono text-sm">
            <tbody>
              <tr><td class="w-1/4">16</td><td class="border-l-2 border-foreground w-1/2">43</td><td></td></tr>
              <tr><td class="w-1/4">16</td><td class="border-l-2 border-foreground w-1/2">2</td><td class="pl-2 text-left text-primary font-bold">R 11 (B)</td></tr>
              <tr><td class="w-1/4"></td><td class="border-l-2 border-foreground w-1/2">0</td><td class="pl-2 text-left text-primary font-bold">R 2</td></tr>
            </tbody>
          </table>
           <p class="mt-2 text-center">පහළ සිට ඉහළට කියවන්න: <b class="font-mono">2B₁₆</b></p>
        </div>
      </div>
      
      <p><b>භාග සංඛ්‍යා සඳහා:</b> දශම භාග කොටස, පරිවර්තනය කළ යුතු පාදයෙන් භාග කොටස 0 වන තුරු නැවත නැවත ගුණ කිරීම සිදු කරයි. පිළිතුර සඳහා පූර්ණ සංඛ්‍යා කොටස් ඉහළ සිට පහළට (උඩ සිට යටට) ගනු ලැබේ.</p>
      <div class="p-4 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-md my-2 text-sm"><b>විභාග ඉලක්කය:</b> 2024 Paper I, Q7 වැනි ප්‍රශ්න සඳහා මෙම පරිවර්තන ක්‍රමය අත්‍යවශ්‍ය වේ.</div>
      <p><i>උදාහරණය: 0.125₁₀ ද්විමයට හරවමු.</i></p>
      <div class="font-mono text-sm p-4 bg-muted rounded-md my-2">
        0.125 x 2 = 0.25  (Integer part: <b class="text-primary">0</b>)<br/>
        0.25  x 2 = 0.5   (Integer part: <b class="text-primary">0</b>)<br/>
        0.5   x 2 = 1.0   (Integer part: <b class="text-primary">1</b>)<br/><br/>
        ඉහළ සිට පහළට කියවන්න: <b>0.001₂</b>
      </div>

      <h3>ii. අනෙක් පාද වලින් දශම (Decimal) වලට</h3>
      <p>සංඛ්‍යාවේ එක් එක් ඉලක්කම, එහි ස්ථානීය අගයෙන් (Positional Value) ගුණ කර ලැබෙන අගයන්ගේ එකතුව ගනු ලැබේ.</p>
      <p><i>උදාහරණය: <NumberDisplay value="101011" base={2} /> දශමයට හරවමු.</i></p>
      <div class="font-mono text-sm p-4 bg-muted rounded my-2">= (1 × 2⁵) + (0 × 2⁴) + (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰)<br>
      = (1 × 32) + (0 × 16) + (1 × 8) + (0 × 4) + (1 × 2) + (1 × 1)<br>
      = 32 + 0 + 8 + 0 + 2 + 1 = 43₁₀</div>
      <p><i>උදාහරණය: <NumberDisplay value="2B" base={16} /> දශමයට හරවමු. (B = 11)</i></p>
      <div class="font-mono text-sm p-4 bg-muted rounded my-2">= (2 × 16¹) + (11 × 16⁰)<br>
      = (2 × 16) + (11 × 1)<br>
      = 32 + 11 = 43₁₀</div>

      <h3>iii. කෙටි ක්‍රම: ද්විමය ↔ අෂ්ටම / ෂඩ් දශම</h3>
      <p>මෙම ක්‍රමය විභාගයේදී කාලය ඉතිරි කර ගැනීමට ඉතා ප්‍රයෝජනවත් වේ.</p>
      <ul>
          <li><b>ද්විමය ↔ අෂ්ටම (පාදය 8 = 2³):</b> ද්විමය ඉලක්කම් දකුණේ සිට තුන බැගින් (3-bit) කාණ්ඩ කරයි.</li>
          <li><b>ද්විමය ↔ ෂඩ් දශම (පාදය 16 = 2⁴):</b> ද්විමය ඉලක්කම් දකුණේ සිට හතර බැගින් (4-bit) කාණ්ඩ කරයි.</li>
      </ul>
      <p><i>උදාහරණය: 11101001₂ අෂ්ටම සහ ෂඩ් දශම වලට හරවමු.</i></p>
      <div class="grid md:grid-cols-2 gap-4 my-4">
        <div class="p-4 border rounded-lg bg-muted/30">
            <h4 class="font-bold mb-2">අෂ්ටමයට (Octal)</h4>
            <p class="text-sm mb-2">දකුණේ සිට 3 බැගින් කාණ්ඩ කරන්න:</p>
            <div class="p-2 bg-background rounded-md text-center font-mono tracking-widest text-lg">
                <span class="text-muted-foreground">0</span>11 | 101 | 001
            </div>
            <div class="flex justify-around mt-4 text-center">
                <div>
                    <p class="font-mono">011₂</p>
                    <p class="text-2xl font-bold">3₈</p>
                </div>
                <div>
                    <p class="font-mono">101₂</p>
                    <p class="text-2xl font-bold">5₈</p>
                </div>
                <div>
                    <p class="font-mono">001₂</p>
                    <p class="text-2xl font-bold">1₈</p>
                </div>
            </div>
            <p class="mt-4 text-center font-bold">පිළිතුර: 351₈</p>
        </div>
        <div class="p-4 border rounded-lg bg-muted/30">
            <h4 class="font-bold mb-2">ෂඩ් දශමයට (Hexadecimal)</h4>
            <p class="text-sm mb-2">දකුණේ සිට 4 බැගින් කාණ්ඩ කරන්න:</p>
            <div class="p-2 bg-background rounded-md text-center font-mono tracking-widest text-lg">
                1110 | 1001
            </div>
            <div class="flex justify-around mt-4 text-center">
                <div>
                    <p class="font-mono">1110₂</p>
                    <p class="text-2xl font-bold">E₁₆</p>
                </div>
                <div>
                    <p class="font-mono">1001₂</p>
                    <p class="text-2xl font-bold">9₁₆</p>
                </div>
            </div>
            <p class="mt-4 text-center font-bold">පිළිතුර: E9₁₆</p>
        </div>
      </div>
    `,
    tags: ["number systems", "conversion", "decimal", "binary", "octal", "hexadecimal"],
    activities: ["activity-number-system-converter"],
};

    