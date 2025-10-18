
import type { Note } from "../../types";

export const note_1_3_3: Note = {
    id: "note-1-3-3",
    title: "හිමිකාරී සහ විවෘත මූලාශ්‍ර මෘදුකාංග",
    type: "html",
    content: `
      <h2>හිමිකාරී මෘදුකාංග (Proprietary) vs. විවෘත මූලාශ්‍ර මෘදුකාංග (Open-Source)</h2>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">ගුණාංගය</th>
            <th class="p-2 border">හිමිකාරී මෘදුකාංග (Proprietary)</th>
            <th class="p-2 border">විවෘත මූලාශ්‍ර මෘදුකාංග (Open-Source)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">නිර්වචනය</td>
            <td class="p-2 border">මූලාශ්‍ර කේතය (Source Code) රහසිගතය. භාවිතයට බලපත්‍රයක් (License) මිලදී ගත යුතුය.</td>
            <td class="p-2 border">මූලාශ්‍ර කේතය පොදුවේ ලබා ගත හැක. ඕනෑම කෙනෙකුට භාවිත කිරීමට, වෙනස් කිරීමට සහ බෙදාහැරීමට නිදහස ඇත.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">පිරිවැය</td>
            <td class="p-2 border">සාමාන්‍යයෙන් මුදල් ගෙවිය යුතුය.</td>
            <td class="p-2 border">බොහෝ විට නොමිලේ වේ.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">මූලාශ්‍ර කේතය</td>
            <td class="p-2 border">ලබා ගත නොහැක.</td>
            <td class="p-2 border">ලබා ගත හැක.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">වෙනස් කිරීම</td>
            <td class="p-2 border">අවසර නැත.</td>
            <td class="p-2 border">අවසර ඇත.</td>
          </tr>
           <tr>
            <td class="p-2 border font-semibold">සහයෝගය</td>
            <td class="p-2 border">නිෂ්පාදකයා විසින් වෘත්තීය සහයෝගය ලබා දේ.</td>
            <td class="p-2 border">ප්‍රජාව (Community) මගින් සහයෝගය ලබා දේ (Forums, Blogs).</td>
          </tr>
           <tr>
            <td class="p-2 border font-semibold">වාසි</td>
            <td class="p-2 border">• වෘත්තීය සහයෝගය<br>• බොහෝ විට වඩාත් පරිශීලක-හිතකාමී වීම<br>• ස්ථාවරත්වය සහ විශ්වසනීයත්වය වැඩිය.</td>
            <td class="p-2 border">• නොමිලේ වීම<br>• ඉහළ නම්‍යශීලී බව සහ වෙනස්කම් කිරීමේ හැකියාව<br>• විනිවිදභාවය</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">අවාසි</td>
            <td class="p-2 border">• මිල අධික වීම<br>• පරිශීලකයාට වෙනස්කම් කළ නොහැකි වීම<br>• නිෂ්පාදකයා මත සම්පූර්ණයෙන්ම රඳා පැවතීම</td>
            <td class="p-2 border">• වෘත්තීය සහයෝගය අඩු වීම<br>• ඇතැම් විට භාවිතය සංකීර්ණ වීම<br>• ගැළපීම් පිළිබඳ ගැටලු ඇතිවිය හැක.</td>
          </tr>
           <tr>
            <td class="p-2 border font-semibold">උදාහරණ</td>
            <td class="p-2 border">Microsoft Windows, Microsoft Office, Adobe Photoshop</td>
            <td class="p-2 border">Linux, LibreOffice, GIMP, Android OS</td>
          </tr>
        </tbody>
      </table></div>
      <Activity id="activity-proprietary-foss-sorter" />
    `,
    tags: ["software", "proprietary", "open source", "foss"],
};
