
import type { Note } from "../../types";

export const note_3_2_1: Note = {
    id: "note-3-2-1",
    title: "ASCII සහ EBCDIC ආකේතන ක්‍රම",
    type: "html",
    content: `
      <h2>මුල් කාලීන 8-bit ආකේතන ක්‍රම: ASCII සහ EBCDIC</h2>
      <p>පුද්ගලික පරිගණකයේ මුල් යුගයේදී, අනුලක්ෂණ නිරූපණය සඳහා ප්‍රධාන වශයෙන් තරඟකාරී සම්මතයන් දෙකක් පැවතුනි: ASCII සහ EBCDIC.</p>
      
      <h3>ASCII (American Standard Code for Information Interchange)</h3>
      <p>ASCII යනු මුල් කාලීන සහ වඩාත්ම බලපෑමක් ඇති කළ ආකේතන ක්‍රමයයි. එය පුද්ගලික පරිගණක (PCs) සහ අන්තර්ජාලයේ මුල් කාලීන දත්ත හුවමාරුව සඳහා වූ සම්මතය බවට පත් විය.</p>
      <ul>
        <li><b>මූලික ASCII:</b> මෙය 7-bit කේතයක් ලෙස නිර්මාණය කරන ලද අතර, එමගින් එකිනෙකට වෙනස් අනුලක්ෂණ 128 (2⁷) ක් නිරූපණය කළ හැකි විය. මෙයට ඉංග්‍රීසි හෝඩියේ ලොකු අකුරු (A-Z), කුඩා අකුරු (a-z), ඉලක්කම් (0-9), විරාම ලකුණු, සහ මූලික පාලන අනුලක්ෂණ (උදා: line feed, escape) ඇතුළත් විය.</li>
        <li><b>විස්තෘත ASCII (Extended ASCII):</b> පරිගණක මතකය බයිට (8-bit) ලෙස සංවිධානය වූ නිසා, 7-bit ASCII කේතයේ භාවිතා නොවූ අටවන බිටුව ද ප්‍රයෝජනයට ගන්නා ලදී. මෙමගින් තවත් අනුලක්ෂණ 128 ක් (2⁸ = 256) නිරූපණය කිරීමට ඉඩ ලැබුණි. මෙම අමතර ඉඩ, යුරෝපීය භාෂාවල ඇති විශේෂ අක්ෂර (උදා: é, ä), ග්‍රැෆික් සංකේත, සහ ගණිතමය සංකේත නිරූපණය කිරීමට යොදා ගැනිණි.</li>
      </ul>
      
      <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">විභාගය සඳහා: පෙළ ASCII බවට පරිවර්තනය කිරීම</h4>
        <p><b>උදාහරණය:</b> "ICT" යන වචනය 8-bit ASCII කේතයට හරවමු.</p>
        <p class="text-sm text-muted-foreground mb-2">පළමුව, අපට අදාළ ASCII අගයන් දැන සිටිය යුතුය (විභාගයේදී මේවා ලබා දෙනු ලැබේ).</p>
        <ul class="text-sm list-disc pl-5 font-mono">
            <li>'I' = 73 (දශම)</li>
            <li>'C' = 67 (දශම)</li>
            <li>'T' = 84 (දශම)</li>
        </ul>
        <ol class="list-decimal pl-5 mt-4 space-y-2">
            <li><b>පියවර 1:</b> එක් එක් අක්ෂරයේ දශම අගය 8-bit ද්විමය අගයකට පරිවර්තනය කරන්න.
                 <ul class="font-mono text-sm mt-2 space-y-1">
                    <li>73₁₀ = 01001001₂</li>
                    <li>67₁₀ = 01000011₂</li>
                    <li>84₁₀ = 01010100₂</li>
                </ul>
            </li>
            <li><b>පියවර 2:</b> මෙම ද්විමය අගයන් පිළිවෙලට එකට ලියන්න.
                <p class="font-mono bg-muted p-2 rounded mt-1">01001001 01000011 01010100</p>
            </li>
        </ol>
      </div>

      <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">විභාගය සඳහා: ASCII ද්විමය නැවත පෙළ බවට හැරවීම</h4>
        <p><b>උදාහරණය:</b> <code>01000001 01100010</code> ද්විමය කේතය අක්ෂර බවට හරවමු.</p>
        <ol class="list-decimal pl-5 mt-4 space-y-2">
            <li><b>පියවර 1:</b> ද්විමය තන්තුව 8-bit කාණ්ඩ (bytes) වලට වෙන් කරන්න.
                 <p class="font-mono bg-muted p-2 rounded mt-1">01000001 සහ 01100010</p>
            </li>
            <li><b>පියවර 2:</b> එක් එක් 8-bit කාණ්ඩය දශම අගයකට පරිවර්තනය කරන්න.
                 <ul class="font-mono text-sm mt-2 space-y-1">
                    <li>01000001₂ = (1 × 2⁶) + (1 × 2⁰) = 64 + 1 = 65₁₀</li>
                    <li>01100010₂ = (1 × 2⁶) + (1 × 2⁵) + (1 × 2¹) = 64 + 32 + 2 = 98₁₀</li>
                </ul>
            </li>
             <li><b>පියවර 3:</b> ASCII වගුව භාවිතයෙන් එක් එක් දශම අගයට අදාළ අක්ෂරය සොයාගන්න. (විභාගයේදී අගයන් ලබා දෙනු ඇත).
                <ul class="text-sm mt-2 space-y-1">
                    <li>65₁₀ → 'A'</li>
                    <li>98₁₀ → 'b'</li>
                </ul>
            </li>
            <li><b>පියවර 4:</b> අක්ෂර එකට එකතු කරන්න.
                <p class="font-mono bg-muted p-2 rounded mt-1">Ab</p>
            </li>
        </ol>
      </div>

      <h3>EBCDIC (Extended Binary Coded Decimal Interchange Code)</h3>
      <p>EBCDIC යනු IBM සමාගම විසින් ඔවුන්ගේ мэයින්ෆ්‍රේම් (mainframe) සහ මධ්‍ය පරිගණක (minicomputer) පද්ධති සඳහා විශේෂයෙන් නිර්මාණය කරන ලද 8-bit ආකේතන ක්‍රමයකි. එයට ASCII මෙන්ම අනුලක්ෂණ 256 (2⁸) ක් නිරූපණය කළ හැකිය.</p>
      <p>EBCDIC හි ප්‍රධාන වෙනස වන්නේ එහි අනුලක්ෂණ සැකැස්මයි. ASCII මෙන් නොව, EBCDIC හි අක්ෂර අනුපිළිවෙල එක දිගට නොමැත; උදාහරණයක් ලෙස, 'I' සහ 'J' අක්ෂර අතර කේත පරාසයේ හිඩැසක් පවතී. මෙය IBM පද්ධති වලින් පිටත බහුලව භාවිතා නොවූ අතර, ASCII ක්‍රමය පුද්ගලික පරිගණක සහ වෙබ් සඳහා වූ ගෝලීය සම්මතය බවට පත්විය.</p>

      <h3 class="mt-6">ASCII සහ EBCDIC සැසඳීම</h3>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">ගුණාංගය</th>
            <th class="p-2 border">ASCII</th>
            <th class="p-2 border">EBCDIC</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="p-2 border font-semibold">බිටු ගණන</td><td class="p-2 border">7-bit (මූලික), 8-bit (විස්තෘත)</td><td class="p-2 border">8-bit</td></tr>
          <tr><td class="p-2 border font-semibold">භාවිතය</td><td class="p-2 border">පුද්ගලික පරිගණක, වෙබ්, බොහෝ නවීන පද්ධති</td><td class="p-2 border">IBM мэයින්ෆ්‍රේම් සහ මධ්‍ය පරිගණක</td></tr>
          <tr><td class="p-2 border font-semibold">අනුලක්ෂණ සැකැස්ම</td><td class="p-2 border">ඉංග්‍රීසි අක්ෂර අනුක්‍රමිකව (contiguous) පවතී.</td><td class="p-2 border">අක්ෂර අතර හිඩැස් (gaps) පවතී.</td></tr>
          <tr><td class="p-2 border font-semibold">ප්‍රචලිත බව</td><td class="p-2 border">ඉතා ඉහළයි. ගෝලීය සම්මතයක් බවට පත්ව ඇත.</td><td class="p-2 border">ඉතා අඩුයි. ප්‍රධාන වශයෙන් IBM පද්ධති වලට සීමා වේ.</td></tr>
        </tbody>
      </table></div>
    `,
    tags: ["ascii", "ebcdic", "character encoding", "8-bit"],
    relatedQuestions: [],
};
    
