
import type { Note } from "../../types";

export const note_3_2_0: Note = {
    id: "note-3-2-0",
    title: "අනුලක්ෂණ නිරූපණය",
    type: "html",
    content: `
      <h2>අනුලක්ෂණ නිරූපණය (Character Representation)</h2>
      <p>පරිගණක, සංඛ්‍යා මෙන්ම අක්ෂර (letters), විරාම ලකුණු (punctuation), සහ විශේෂ සංකේත (special symbols) ද ද්විමය (binary) ක්‍රමයට පරිවර්තනය කර ගබඩා කරයි. මෙම අක්ෂර, ඉලක්කම්, සහ සංකේත සියල්ලම එකට "අනුලක්ෂණ" (characters) ලෙස හැඳින්වේ. පරිගණකයකට 'A' අකුර හෝ '?' ලකුණ තේරුම් ගත නොහැකි නිසා, එක් එක් අනුලක්ෂණය සඳහා අනන්‍ය ද්විමය කේතයක් ලබා දෙන සම්මත පද්ධති භාවිතා කරයි. මෙම පද්ධති "ආකේතන ක්‍රම" (Encoding Schemes) ලෙස හැඳින්වේ.</p>

      <h3>ප්‍රධාන ආකේතන ක්‍රම</h3>

      <h4>1. ASCII (American Standard Code for Information Interchange)</h4>
      <p>ASCII යනු මුල් කාලීන සහ වඩාත්ම බලපෑමක් ඇති කළ ආකේතන ක්‍රමයයි. එය මුලින් 7-bit කේතයක් ලෙස නිර්මාණය කරන ලද අතර, එමගින් එකිනෙකට වෙනස් අනුලක්ෂණ 128 (2⁷) ක් නිරූපණය කළ හැකි විය. මෙයට ඉංග්‍රීසි හෝඩියේ ලොකු අකුරු (A-Z), කුඩා අකුරු (a-z), ඉලක්කම් (0-9), සහ මූලික පාලන අනුලක්ෂණ (උදා: line feed, carriage return) ඇතුළත් විය. පසුව, එය 8-bit (බයිටයක්) දක්වා විස්තාරණය කරන ලද අතර (Extended ASCII), එමගින් තවත් අනුලක්ෂණ 128 ක් (විවිධ භාෂා වල විශේෂ අක්ෂර, ගණිතමය සංකේත) නිරූපණය කිරීමට හැකි විය.</p>
      
      <h4>2. EBCDIC (Extended Binary Coded Decimal Interchange Code)</h4>
      <p>EBCDIC යනු IBM සමාගම විසින් ඔවුන්ගේ мэයින්ෆ්‍රේම් (mainframe) පරිගණක සඳහා විශේෂයෙන් නිර්මාණය කරන ලද 8-bit ආකේතන ක්‍රමයකි. එයට අනුලක්ෂණ 256 (2⁸) ක් නිරූපණය කළ හැකිය. ASCII මෙන් නොව, EBCDIC හි අක්ෂර අනුපිළිවෙල එක දිගට නොමැත. මෙය IBM පද්ධති වලින් පිටත බහුලව භාවිතා නොවේ.</p>

      <h4>3. Unicode</h4>
      <p>ASCII සහ EBCDIC වැනි පැරණි ක්‍රම, ඉංග්‍රීසි භාෂාවෙන් ඔබ්බට ගිය ලෝකයේ විවිධ භාෂා නිරූපණය කිරීමට අපොහොසත් විය. මෙම ගැටලුවට විසඳුමක් ලෙස Unicode බිහි විය. Unicode යනු ලෝකයේ සෑම භාෂාවකම (සිංහල, දෙමළ, චීන, අරාබි වැනි) සෑම අනුලක්ෂණයක් සඳහාම අනන්‍ය සංඛ්‍යාත්මක අගයක් (code point) ලබා දෙන ගෝලීය සම්මතයකි. එයට අනුලක්ෂණ මිලියනයකට වඩා නිරූපණය කළ හැක. Unicode ක්‍රියාත්මක කිරීම සඳහා UTF-8, UTF-16 වැනි විවිධ ආකේතන භාවිත වේ. UTF-8 යනු වර්තමානයේ වෙබ් අඩවි සහ බොහෝ පද්ධති සඳහා බහුලවම භාවිතා වන ආකේතනයයි, මන්ද එය ASCII සමඟ ගැළපෙන (backward-compatible) බැවිනි.</p>

      <h4>4. ද්විමය කේත දශම (Binary Coded Decimal - BCD)</h4>
      <p>BCD යනු සම්පූර්ණ අනුලක්ෂණ කට්ටලයක් නොව, දශම ඉලක්කම් (0-9) පමණක් ද්විමය ලෙස නිරූපණය කිරීමේ විශේෂ ක්‍රමයකි. මෙහිදී, එක් එක් දශම ඉලක්කම, බිටු හතරක (4-bit) ද්විමය අගයකින් වෙන වෙනම නිරූපණය කරයි. මෙය සාමාන්‍ය ද්විමය පරිවර්තනයට වඩා වෙනස් වේ.</p>
      <p><b>උදාහරණය:</b> දශම 47, BCD වලින් නිරූපණය කිරීම:</p>
      <ul>
          <li>'4' ඉලක්කම සඳහා 4-bit ද්විමය අගය = <code>0100</code></li>
          <li>'7' ඉලක්කම සඳහා 4-bit ද්විමය අගය = <code>0111</code></li>
      </ul>
      <p>එබැවින්, 47₁₀ = <code>0100 0111</code> (BCD)</p>
      <p>මෙය අංකිත ඔරලෝසු, කැල්කියුලේටර් වැනි දශම අගයන් කෙලින්ම දර්ශනය කළ යුතු ඉලෙක්ට්‍රොනික උපාංග සඳහා ප්‍රයෝජනවත් වේ, මන්ද එක් එක් දශම ඉලක්කම සඳහා වන ද්විමය කේතය වෙන වෙනම හසුරුවා ගත හැකි බැවිනි.</p>
      
      <h3 class="mt-6">ආකේතන ක්‍රම සැසඳීම</h3>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">ගුණාංගය</th>
            <th class="p-2 border">ASCII</th>
            <th class="p-2 border">EBCDIC</th>
            <th class="p-2 border">Unicode</th>
            <th class="p-2 border">BCD</th>
          </tr>
        </thead>
        <tbody>
          <tr><td class="p-2 border font-semibold">බිටු ගණන</td><td class="p-2 border">7-bit (මූලික) / 8-bit (විස්තෘත)</td><td class="p-2 border">8-bit</td><td class="p-2 border">විචල්‍ය (8, 16, 32)</td><td class="p-2 border">4-bit (එක් දශම ඉලක්කමක් සඳහා)</td></tr>
          <tr><td class="p-2 border font-semibold">අනුලක්ෂණ ගණන</td><td class="p-2 border">128 / 256</td><td class="p-2 border">256</td><td class="p-2 border">1,100,000+</td><td class="p-2 border">10 (0-9 ඉලක්කම් පමණි)</td></tr>
          <tr><td class="p-2 border font-semibold">භාවිතය</td><td class="p-2 border">පුද්ගලික පරිගණක, වෙබ්</td><td class="p-2 border">IBM мэයින්ෆ්‍රේම් පද්ධති</td><td class="p-2 border">සියලුම නූතන පද්ධති සහ අන්තර්ජාලය</td><td class="p-2 border">අංකිත දර්ශක, කැල්කියුලේටර්</td></tr>
          <tr><td class="p-2 border font-semibold">ප්‍රධාන වාසිය</th><td class="p-2 border">සරලයි, බහුලව ව්‍යාප්ත වී ඇත.</td><td class="p-2 border">IBM පද්ධති සමඟ ගැළපේ.</td><td class="p-2 border">ලෝකයේ සියලුම භාෂා නිරූපණය කළ හැක.</td><td class="p-2 border">දශම ගණනය කිරීම් සහ දර්ශනය පහසු කරයි.</td></tr>
          <tr><td class="p-2 border font-semibold">ප්‍රධාන අවාසිය</th><td class="p-2 border">ඉංග්‍රීසි-නැඹුරුයි, සීමිත අනුලක්ෂණ ගණනක් ඇත.</td><td class="p-2 border">IBM-විශේෂිතයි, පොදු භාවිතයේ නැත.</td><td class="p-2 border">ASCII වලට වඩා වැඩි මතක ඉඩක් අවශ්‍ය විය හැක.</td><td class="p-2 border">කාර්යක්ෂම නොවේ, අංක පමණක් නිරූපණය කරයි.</td></tr>
        </tbody>
      </table></div>
    `,
    tags: ["character encoding", "ascii", "unicode", "ebcdic", "bcd"],
    relatedQuestions: ["pq-2022-p1-8"],
};
