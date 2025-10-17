
import type { Note } from "../../types";

export const note_3_1_1: Note = {
    id: "note-3-1-1",
    title: "Introduction to Number Systems",
    type: "html",
    content: `
      <h2>හැඳින්වීම: පරිගණකයේ රහස් භාෂාව</h2>
      <p>අප චිත්‍රපට නරඹන විට, ගීත අසන විට, හෝ සරලව අකුරක් යතුරුලියනය කරන විට, පරිගණකය මේ සියල්ල තේරුම් ගන්නේ කෙසේද? පරිගණකය යනු විද්‍යුතයෙන් ක්‍රියා කරන ඉලෙක්ට්‍රොනික උපකරණයකි. එයට තේරුම් ගත හැක්කේ සංඥා දෙකක් පමණි: විදුලිය ඇත (ON) සහ විදුලිය නැත (OFF).</p>
      <p>මෙම අවස්ථා දෙක නිරූපණය කිරීමට, පරිගණකය ද්විමය (Binary) නම් සංඛ්‍යා පද්ධතියක් භාවිතා කරයි.</p>
      <ul>
          <li>විදුලිය ඇත (ON) = 1</li>
          <li>විදුලිය නැත (OFF) = 0</li>
      </ul>
      <p>පරිගණකය තුළ ඇති සියලුම දත්ත—සංඛ්‍යා, අකුරු, පින්තූර, ශබ්ද—අවසානයේදී මෙම 0 සහ 1 බිටු (Bits) අනුක්‍රමයක් ලෙස ගබඩා වේ. මෙම ඒකකයෙන් අප ඉගෙන ගන්නේ පරිගණකය මෙම බිටු භාවිතා කර සංඛ්‍යා නිරූපණය කරන ආකාරයයි.</p>
      
      <h3 class="mt-8 font-bold text-lg">ස්ථානීය අගය (Positional Value) යනු කුමක්ද?</h3>
      <p>ඕනෑම සංඛ්‍යා පද්ධතියක, ඉලක්කමක වටිනාකම තීරණය වන්නේ එය පිහිටන 'ස්ථානය' මතයි. අපි එදිනෙදා භාවිතා කරන දශම ක්‍රමය (පාදය 10) සලකා බලමු. 472 යන සංඛ්‍යාව ගනිමු.</p>
      <div class="my-6 p-4 border rounded-lg bg-muted/30">
          <p class="text-center font-semibold mb-2">උදාහරණය: දශම (Decimal)</p>
          <div class="grid grid-cols-3 gap-2 font-mono text-2xl font-bold text-center">
              <div>4</div>
              <div>7</div>
              <div>2</div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-sm mt-1 text-center text-muted-foreground">
              <div>10²=100</div>
              <div>10¹=10</div>
              <div>10⁰=1</div>
          </div>
           <div class="mt-4 text-sm">= (4 × 100) + (7 × 10) + (2 × 1)</div>
           <div class="mt-1 text-lg font-bold">= 400 + 70 + 2 = 472</div>
      </div>
      <p>මෙහිදී '2' යනු 'එක ඒවා' 2ක්, '7' යනු 'දස ඒවා' 7ක්, සහ '4' යනු 'සිය ඒවා' 4කි. මෙම සංකල්පය සියලුම සංඛ්‍යා පද්ධති සඳහා පොදු වේ. වෙනසකට ඇත්තේ පාදය පමණි.</p>

      <div class="my-8 grid md:grid-cols-3 gap-4">
        <div class="p-4 border rounded-lg bg-muted/30">
            <p class="text-center font-semibold mb-2">උදාහරණය: ද්විමය (Binary)</p>
            <p class="text-center font-mono text-lg font-bold">10110₂</p>
             <div class="mt-4 text-sm text-center">
              = (1×2⁴) + (0×2³) + (1×2²) + (1×2¹) + (0×2⁰)<br/>
              = (1×16) + (0×8) + (1×4) + (1×2) + (0×1)<br/>
              = 16 + 0 + 4 + 2 + 0 = <b>22₁₀</b>
            </div>
        </div>
        <div class="p-4 border rounded-lg bg-muted/30">
            <p class="text-center font-semibold mb-2">උදාහරණය: අෂ්ටම (Octal)</p>
            <p class="text-center font-mono text-lg font-bold">27₈</p>
             <div class="mt-4 text-sm text-center">
              = (2 × 8¹) + (7 × 8⁰)<br/>
              = (2 × 8) + (7 × 1)<br/>
              = 16 + 7 = <b>23₁₀</b>
            </div>
        </div>
        <div class="p-4 border rounded-lg bg-muted/30">
            <p class="text-center font-semibold mb-2">උදාහරණය: ෂඩ් දශම (Hex)</p>
            <p class="text-center font-mono text-lg font-bold">1A3₁₆</p>
             <div class="mt-4 text-sm text-center">
              = (1×16²) + (10×16¹) + (3×16⁰)<br/>
              = (1×256) + (10×16) + (3×1)<br/>
              = 256 + 160 + 3 = <b>419₁₀</b>
            </div>
        </div>
      </div>
      
      <h2 class="mt-8">සංඛ්‍යා පද්ධති (Number Systems)</h2>
      <p>මිනිසුන් වන අපට දත්ත කියවීමට සහ තේරුම් ගැනීමට පහසු වන ලෙස ද්විමය ක්‍රමයට අමතරව තවත් සංඛ්‍යා පද්ධති කිහිපයක් පරිගණක විද්‍යාවේදී භාවිතා වේ.</p>
      <table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">සංඛ්‍යා පද්ධතිය</th>
            <th class="p-2 border">පාදය (Base)</th>
            <th class="p-2 border">භාවිතා කරන ඉලක්කම්/සංකේත</th>
            <th class="p-2 border">භාවිතය</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">දශම (Decimal)</td>
            <td class="p-2 border text-center">10</td>
            <td class="p-2 border">0, 1, 2, 3, 4, 5, 6, 7, 8, 9</td>
            <td class="p-2 border">මිනිසුන් එදිනෙදා ජීවිතයේදී භාවිතා කරයි.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">ද්විමය (Binary)</td>
            <td class="p-2 border text-center">2</td>
            <td class="p-2 border">0, 1</td>
            <td class="p-2 border">පරිගණකයේ දෘඪාංග මට්ටමින් දත්ත නිරූපණය කරයි.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">අෂ්ටම (Octal)</td>
            <td class="p-2 border text-center">8</td>
            <td class="p-2 border">0, 1, 2, 3, 4, 5, 6, 7</td>
            <td class="p-2 border">දිගු ද්විමය සංඛ්‍යා කෙටි කර දැක්වීමට (දැන් භාවිතය අඩුයි).</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">ෂඩ් දශම (Hexadecimal)</td>
            <td class="p-2 border text-center">16</td>
            <td class="p-2 border">0-9, A, B, C, D, E, F</td>
            <td class="p-2 border">දිගු ද්විමය සංඛ්‍යා ඉතා කෙටියෙන් සහ පහසුවෙන් නිරූපණය කිරීමට. (මතක ලිපින, වර්ණ කේත සඳහා බහුලව යොදා ගනී).</td>
          </tr>
        </tbody>
      </table>
    `,
    tags: ["number systems", "binary", "decimal", "octal", "hexadecimal", "positional value"],
    activities: ["activity-color-picker-tool"]
};

    