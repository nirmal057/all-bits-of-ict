
import type { Note } from "../../types";

export const note_2_2_0: Note = {
    id: "note-2-2-0",
    title: "දෘඪාංග හා ඒවායේ අතුරුමුහුණත්",
    type: "html",
    content: `
      <h2>දෘඪාංග හා ඒවායේ අතුරුමුහුණත් (Hardware and their Interfaces)</h2>
      <p>පරිගණක පද්ධතියක් යනු විවිධ දෘඪාංග සංරචක එකට එකතු වී, එකිනෙකා සමඟ සන්නිවේදනය කරමින් ක්‍රියා කරන සංකීර්ණ පද්ධතියකි. මෙම සංරචක එකිනෙකට සම්බන්ධ කරන සහ දත්ත හුවමාරුවට ඉඩ සලසන භෞතික සම්බන්ධතා සහ නියමාවලි "අතුරුමුහුණත්" (Interfaces) ලෙස හැඳින්වේ.</p>

      <h3>ප්‍රධාන දෘඪාංග සංරචක</h3>
      <p>පරිගණකයක මූලික දෘඪාංග සංරචක කිහිපයක් ඇත. ඒ සියල්ල මවු පුවරුව (Motherboard) මත එකිනෙකට සම්බන්ධ වේ.</p>
      <ul>
        <li><b>මධ්‍ය සැකසුම් ඒකකය (CPU):</b> පරිගණකයේ මොළය ලෙස ක්‍රියා කරයි.</li>
        <li><b>ප්‍රධාන මතකය (RAM):</b> දැනට ක්‍රියාත්මක වන වැඩසටහන් සහ දත්ත තාවකාලිකව රඳවා තබයි.</li>
        <li><b>ගබඩා උපාංග (Storage Devices):</b> දෘඪ තැටි (HDD), SSD වැනි දත්ත ස්ථිරව ගබඩා කරන උපාංග.</li>
        <li><b>ආදාන/ප්‍රතිදාන (I/O) උපාංග:</b> යතුරුපුවරුව, මූසිකය, මොනිටරය වැනි බාහිර උපාංග.</li>
        <li><b>පුළුල් කිරීමේ කාඩ්පත් (Expansion Cards):</b> චිත්‍රක කාඩ්පත් (Graphics Cards), ශබ්ද කාඩ්පත් (Sound Cards) වැනි අමතර ක්‍රියාකාරීත්වයක් එක් කරන උපාංග.</li>
      </ul>

      <h3>අතුරුමුහුණත් සහ වරායන් (Interfaces and Ports)</h3>
      <p>මෙම උපාංග මවු පුවරුවට සහ එකිනෙකට සම්බන්ධ වීමට විවිධ වර්ගයේ අතුරුමුහුණත් සහ වරායන් (ports) භාවිතා කරයි.</p>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">අතුරුමුහුණත / වරාය</th>
            <th class="p-2 border">භාවිතා කරන උපාංගය</th>
            <th class="p-2 border">විස්තරය</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">SATA (Serial ATA)</td>
            <td class="p-2 border">දෘඪ තැටි (HDD), SSD, CD/DVD ධාවක</td>
            <td class="p-2 border">ගබඩා උපාංග මවු පුවරුවට සම්බන්ධ කිරීමට භාවිතා කරන සම්මත අතුරුමුහුණතකි.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">PCIe (Peripheral Component Interconnect Express)</td>
            <td class="p-2 border">චිත්‍රක කාඩ්පත්, ජාල කාඩ්පත්, අධිවේගී SSD</td>
            <td class="p-2 border">අධිවේගී දත්ත හුවමාරුවක් අවශ්‍ය වන පුළුල් කිරීමේ කාඩ්පත් සඳහා භාවිතා වේ.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">USB (Universal Serial Bus)</td>
            <td class="p-2 border">මූසිකය, යතුරුපුවරුව, මුද්‍රණ යන්ත්‍ර, බාහිර දෘඪ තැටි, ස්මාර්ට් ෆෝන්</td>
            <td class="p-2 border">බාහිර උපාංග රාශියක් සම්බන්ධ කිරීම සඳහා ඇති බහුලවම භාවිතා වන සම්මතයයි. විවිධ වේගයන්ගෙන් (USB 2.0, 3.0, 4.0) සහ සම්බන්ධක වර්ග වලින් (Type-A, Type-C) පැමිණේ.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">HDMI / DisplayPort</td>
            <td class="p-2 border">මොනිටර, රූපවාහිනී, ප්‍රොජෙක්ටර්</td>
            <td class="p-2 border">අධි-විභේදන (high-definition) වීඩියෝ සහ ශබ්ද ප්‍රතිදානය සඳහා භාවිතා වේ.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">Ethernet (RJ-45)</td>
            <td class="p-2 border">රවුටර, ස්විච</td>
            <td class="p-2 border">රැහැන්ගත පරිගණක ජාලයකට සම්බන්ධ වීමට භාවිතා කරයි.</td>
          </tr>
        </tbody>
      </table></div>
    `,
    tags: ["hardware", "interfaces", "ports", "sata", "pcie", "usb"],
};
