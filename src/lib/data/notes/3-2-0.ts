
import type { Note } from "../../types";

export const note_3_2_0: Note = {
    id: "note-3-2-0",
    title: "අනුලක්ෂණ නිරූපණය",
    type: "html",
    content: `
      <h2>අනුලක්ෂණ නිරූපණය (Character Representation)</h2>
      <p>පරිගණක, සංඛ්‍යා මෙන්ම අක්ෂර, විරාම ලකුණු, සහ විශේෂ සංකේත (එකතුව "අනුලක්ෂණ" ලෙස හැඳින්වේ) ද ද්විමය ක්‍රමයට පරිවර්තනය කර ගබඩා කරයි. මේ සඳහා සම්මත ආකේතන ක්‍රම (Encoding Schemes) භාවිතා කරයි. ආකේතන ක්‍රමයක් යනු එක් එක් අනුලක්ෂණය සඳහා අනන්‍ය ද්විමය කේතයක් ලබා දෙන වගුවකි.</p>

      <h3>ප්‍රධාන ආකේතන ක්‍රම</h3>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">ආකේතන ක්‍රමය</th>
            <th class="p-2 border">විස්තරය</th>
            <th class="p-2 border">බිටු ගණන</th>
            <th class="p-2 border">නිරූපණය කළ හැකි අනුලක්ෂණ ගණන</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">ASCII<br>(American Standard Code for Information Interchange)</td>
            <td class="p-2 border">මුල්ම සහ සරලම ආකේතන ක්‍රමයයි. ඉංග්‍රීසි අක්ෂර, ඉලක්කම් සහ මූලික සංකේත නිරූපණය කිරීමට ප්‍රමාණවත් විය.</td>
            <td class="p-2 border text-center">7-bit (Extended ASCII 8-bit)</td>
            <td class="p-2 border text-center">128 (Extended 256)</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">EBCDIC<br>(Extended Binary Coded Decimal Interchange Code)</td>
            <td class="p-2 border">IBM සමාගම විසින් ඔවුන්ගේ мэයින්ෆ්‍රේම් පරිගණක සඳහා නිර්මාණය කරන ලදී. වර්තමානයේ භාවිතය අඩුය.</td>
            <td class="p-2 border text-center">8-bit</td>
            <td class="p-2 border text-center">256</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">Unicode</td>
            <td class="p-2 border">ලෝකයේ සියලුම භාෂාවල (සිංහල, දෙමළ, චීන, etc.) අක්ෂර සහ විවිධ සංකේත නිරූපණය කළ හැකි නූතන සම්මතයයි. ASCII යනු Unicode හි උප කුලකයකි. Unicode ක්‍රියාත්මක කිරීමට UTF-8, UTF-16 වැනි විවිධ ආකේතන භාවිත වේ.</td>
            <td class="p-2 border text-center">විචල්‍ය (8, 16, 32)</td>
            <td class="p-2 border text-center">1,114,112 (දැනට 149,000+ පමණ භාවිත වේ)</td>
          </tr>
        </tbody>
      </table></div>
      
      <h3 class="mt-4">ද්විමය කේත දශම (Binary Coded Decimal - BCD)</h3>
      <p>BCD යනු සම්පූර්ණ අනුලක්ෂණ කට්ටලයක් නොව, දශම ඉලක්කම් (0-9) පමණක් ද්විමය ලෙස නිරූපණය කිරීමේ විශේෂ ක්‍රමයකි. මෙහිදී, එක් එක් දශම ඉලක්කම, බිටු හතරක (4-bit) ද්විමය අගයකින් වෙන වෙනම නිරූපණය කරයි. මෙය අංකිත ඔරලෝසු, කැල්කියුලේටර් වැනි දශම අගයන් කෙලින්ම දර්ශනය කළ යුතු උපාංග සඳහා ප්‍රයෝජනවත් වේ.</p>
      <p><b>උදාහරණය:</b> දශම 47, BCD වලින් නිරූපණය කිරීම:<br/>'4' යනු <code>0100</code><br/>'7' යනු <code>0111</code><br/>එබැවින්, 47₁₀ = <code>0100 0111</code> (BCD)</p>

    `,
    tags: ["character encoding", "ascii", "unicode", "ebcdic", "bcd"],
    relatedQuestions: ["pq-2022-p1-8"],
};
