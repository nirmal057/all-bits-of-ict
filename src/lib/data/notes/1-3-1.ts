
import type { Note } from "../../types";

export const note_1_3_1: Note = {
    id: "note-1-3-1",
    title: "දෘඪාංග (Hardware)",
    type: "html",
    content: `
      <h2>දෘඪාංග (Hardware)</h2>
      <p>පරිගණක පද්ධතියක ඇති, භෞතිකව ස්පර්ශ කළ හැකි සහ ඇසට පෙනෙන සියලුම උපාංග සහ කොටස් දෘඪාංග ලෙස හැඳින්වේ. මේවා විද්‍යුත්, ඉලෙක්ට්‍රොනික සහ යාන්ත්‍රික කොටස් වලින් සමන්විත වේ.</p>
      
      <h3>දෘඪාංග වර්ගීකරණය (ක්‍රියාකාරීත්වය අනුව)</h3>

      <h4>1. ආදාන උපාංග (Input Devices)</h4>
      <p>පරිගණකය වෙත දත්ත සහ උපදෙස් ඇතුළත් කිරීමට භාවිතා කරන උපාංග වේ.</p>
      <ul>
        <li><b>යතුරුපුවරුව (Keyboard):</b> අක්ෂර, අංක සහ සංකේත ඇතුළත් කිරීමට භාවිතා කරන ප්‍රධානතම උපාංගයයි.</li>
        <li><b>දැක්වීමේ උපාංග (Pointing Devices):</b>
          <ul>
            <li><b>මූසිකය (Mouse):</b> තිරය මත කර්සරය පාලනය කිරීමට භාවිතා කරයි.</li>
            <li><b>ස්පර්ශ පුවරුව (Touchpad):</b> ලැප්ටොප් පරිගණක වල මූසිකය වෙනුවට භාවිතා වේ.</li>
            <li><b>ස්පර්ශ තිරය (Touchscreen):</b> ඇඟිල්ලේ ස්පර්ශයෙන් කෙළින්ම ආදානයන් ලබා දිය හැක.</li>
          </ul>
        </li>
        <li><b>සුපිරික්සකය (Scanner):</b> කඩදාසියක ඇති ඡායාරූප හෝ ලේඛන අංකිත දත්ත බවට පරිවර්තනය කරයි.</li>
        <li><b>මයික්‍රොෆෝනය (Microphone):</b> ශබ්දය අංකිත දත්ත ලෙස පරිගණකයට ඇතුළත් කරයි.</li>
        <li><b>විශේෂිත ආදාන උපාංග:</b> MICR (Magnetic Ink Character Reader), OCR (Optical Character Reader), BCR (Barcode Reader).</li>
      </ul>

      <h4>2. සැකසුම් උපාංග (Processing Devices)</h4>
      <p>පරිගණකයේ "මොළය" ලෙස ක්‍රියා කරන අතර, ආදානය කරන ලද දත්ත සකසා තොරතුරු බවට පත් කිරීමේ කාර්යය සිදු කරයි.</p>
      <ul>
        <li><b>මධ්‍ය සැකසුම් ඒකකය (CPU - Central Processing Unit):</b> පරිගණකයේ සියලුම ගණිතමය සහ තර්කමය ක්‍රියාවන් සිදු කරන, සහ අනෙකුත් සියලුම කොටස් පාලනය කරන ප්‍රධානතම උපාංගයයි.</li>
        <li><b>චිත්‍රක සැකසුම් ඒකකය (GPU - Graphics Processing Unit):</b> සංකීර්ණ රූප, වීඩියෝ සහ සජීවීකරණ නිර්මාණය කිරීමේ ක්‍රියාවලිය වේගවත් කිරීමට විශේෂයෙන්ම නිර්මාණය කර ඇත.</li>
      </ul>

      <h4>3. ගබඩා උපාංග (Storage Devices)</h4>
      <p>දත්ත සහ උපදෙස් තාවකාලිකව හෝ ස්ථිරව ගබඩා කර තබා ගැනීමට භාවිතා කරයි.</p>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead>
          <tr class="bg-muted">
            <th class="p-2 border">මතක වර්ගය</th>
            <th class="p-2 border">ලක්ෂණ</th>
            <th class="p-2 border">උදාහරණ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">ප්‍රාථමික මතකය (Primary Memory)</td>
            <td class="p-2 border">- CPU මගින් සෘජුවම ප්‍රවේශ වේ.<br>- ඉතා වේගවත්ය.<br>- විදුලිය විසන්ධි වූ විට දත්ත මැකී යයි (Volatile).<br>- පරිගණකය ක්‍රියාත්මක වන විට අවශ්‍ය දත්ත ගබඩා කරයි.</td>
            <td class="p-2 border">RAM (Random Access Memory), ක්‍ෂණික මතකය (Cache)</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">ද්විතීයික මතකය (Secondary Memory)</td>
            <td class="p-2 border">- දත්ත ස්ථිරව ගබඩා කරයි.<br>- විදුලිය විසන්ධි වූ විට දත්ත නොමැකේ (Non-volatile).<br>- ප්‍රාථමික මතකයට වඩා වේගය අඩුය.<br>- විශාල දත්ත ප්‍රමාණයක් ගබඩා කළ හැක.</td>
            <td class="p-2 border">දෘඪ තැටි (HDD), SSD (Solid State Drive), USB Flash Drives, CD/DVD</td>
          </tr>
        </tbody>
      </table></div>

      <h4>4. ප්‍රතිදාන උපාංග (Output Devices)</h4>
      <p>සැකසූ තොරතුරු පරිශීලකයාට ලබා දීමට භාවිතා කරන උපාංග වේ.</p>
      <ul>
        <li><b>මොනිටරය (Monitor/VDU):</b> තොරතුරු දෘශ්‍යමය වශයෙන් පෙන්වන ප්‍රධාන ප්‍රතිදාන උපාංගයයි.</li>
        <li><b>මුද්‍රණ යන්ත්‍රය (Printer):</b> අංකිත තොරතුරු කඩදාසියක් මත මුද්‍රණය කරයි.</li>
        <li><b>ස්පීකර් (Speakers):</b> අංකිත ශබ්ද දත්ත, ශ්‍රවණය කළ හැකි ශබ්ද බවට පත් කරයි.</li>
        <li><b>බහුමාධ්‍ය ප්‍රක්ෂේපකය (Multimedia Projector):</b> පරිගණක තිරයේ ඇති රූපය විශාල කර තිරයක් මතට ප්‍රක්ෂේපණය කරයි.</li>
      </ul>
      
      <h4>5. සන්නිවේදන උපාංග (Communication Devices)</h4>
      <p>පරිගණකයක් වෙනත් පරිගණක හෝ ජාල සමඟ සම්බන්ධ කිරීමට භාවිතා කරයි.</p>
      <ul>
          <li><b>ජාල අතුරුමුහුණත් පත (NIC - Network Interface Card)</b></li>
          <li><b>රවුටරය (Router)</b></li>
          <li><b>ස්විචය (Switch)</b></li>
      </ul>

      <h4>මවු පුවරුව (Motherboard)</h4>
      <p>පරිගණකයේ ඇති ඉහත සඳහන් සියලුම දෘඪාංග සංරචක එකිනෙකට සම්බන්ධ කරන ප්‍රධාන පරිපථ පුවරුවයි. එය පරිගණකයේ "කොඳු නාරටිය" ලෙස ක්‍රියා කරයි.</p>
      <Activity id="activity-hardware-software-sorter" />
    `,
    tags: ["ict", "hardware", "input", "output", "processing", "storage", "දෘඪාංග"],
    relatedQuestions: ["pq-2018-p1-39"],
};

    