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
      
      <h2>සංඛ්‍යා පද්ධති (Number Systems)</h2>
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
      <div class="p-4 my-4 bg-muted/50 border-l-4 border-primary">
          <h4 class="font-bold">Did you know?</h4>
          <p>ඔබ වෙබ් අඩවියක දකින වර්ණයක් (#FF0000 - රතු) යනු ෂඩ් දශම කේතයකි. එය පරිගණකය තුළ රතු, කොළ, සහ නිල් වර්ණ වල තීව්‍රතාව නිරූපණය කරන ද්විමය සංඛ්‍යා සමූහයක් නියෝජනය කරයි.</p>
      </div>
    `,
    tags: ["number systems", "binary", "decimal", "octal", "hexadecimal"],
};
