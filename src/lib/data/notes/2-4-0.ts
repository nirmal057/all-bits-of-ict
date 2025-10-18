
import type { Note } from "../../types";

export const note_2_4_0: Note = {
    id: "note-2-4-0",
    title: "පරිගණක මතක පද්ධතිය",
    type: "html",
    content: `
      <h2>පරිගණක මතක පද්ධතිය (Computer Memory System)</h2>
      <p>පරිගණක මතකය යනු දත්ත, උපදෙස් සහ තොරතුරු තාවකාලිකව හෝ ස්ථිරව ගබඩා කර තබන ඉලෙක්ට්‍රොනික සංරචකයයි. පරිගණකයක සමස්ත ක්‍රියාකාරීත්වය සඳහා මතක පද්ධතිය අත්‍යවශ්‍ය වේ. මෙම මතක, ඒවායේ වේගය, ධාරිතාව, සහ පිරිවැය අනුව ධූරාවලියක (hierarchy) සකස් වී ඇත.</p>

      <h3>මතක ධූරාවලිය (Memory Hierarchy)</h3>
      <p>මෙම ධූරාවලියේ ඉහළට යනවිට මතකයේ ප්‍රවේශ වේගය (access speed) වැඩි වන අතර, පිරිවැය ද වැඩි වේ. ධාරිතාව (capacity) ඉහළ සිට පහළට යනවිට වැඩි වේ.</p>
      <ol class="list-decimal pl-5 space-y-2">
        <li><b>රෙජිස්තර (Registers):</b> CPU චිපය තුළම පිහිටා ඇති, වේගවත්ම නමුත් කුඩාම මතක ඒකක වේ.</li>
        <li><b>නිහිත මතකය (Cache Memory):</b> CPU සහ ප්‍රධාන මතකය අතර පිහිටි අධිවේගී මතකයකි. නිතර භාවිතා වන දත්ත මෙහි ගබඩා කිරීමෙන් CPU එකේ වේගය වැඩි කරයි.</li>
        <li><b>ප්‍රධාන මතකය (Main Memory / RAM):</b> පරිගණකය ක්‍රියාත්මක වන විට අවශ්‍ය වැඩසටහන් සහ දත්ත තාවකාලිකව රඳවා තබයි.</li>
        <li><b>ද්විතීයික ආචයනය (Secondary Storage):</b> දත්ත සහ වැඩසටහන් ස්ථිරව ගබඩා කරයි (e.g., HDD, SSD).</li>
      </ol>
      
      <h3>නශ්‍ය සහ අනශ්‍ය මතකය (Volatile vs. Non-volatile Memory)</h3>
      <ul>
        <li><b>නශ්‍ය මතකය (Volatile Memory):</b> විදුලි බලය පවතින තුරු පමණක් දත්ත රඳවා ගන්නා මතකයයි. විදුලිය විසන්ධි වූ විට දත්ත මැකී යයි. <b>උදාහරණ:</b> රෙජිස්තර, නිහිත මතකය, RAM.</li>
        <li><b>අනශ්‍ය මතකය (Non-volatile Memory):</b> විදුලි බලය නොමැති විට පවා දත්ත රඳවා ගන්නා මතකයයි. <b>උදාහරණ:</b> ROM, දෘඪ තැටි (HDD), SSD, USB ධාවක.</li>
      </ul>

      <h3>ප්‍රධාන මතක වර්ග</h3>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
        <thead><tr class="bg-muted"><th class="p-2 border">මතක වර්ගය</th><th class="p-2 border">විස්තරය</th></tr></thead>
        <tbody>
          <tr>
            <td class="p-2 border font-semibold">RAM (Random Access Memory)</td>
            <td class="p-2 border">සසම්භාවී ප්‍රවේශ මතකය. CPU මගින් සෘජුවම කියවීමට සහ ලිවීමට හැක. මෙය නශ්‍ය මතකයකි.<br><b>වර්ග:</b> SRAM (Static RAM - වේගවත්, නිහිත මතක සඳහා), DRAM (Dynamic RAM - ප්‍රධාන මතකය සඳහා), SDRAM.</td>
          </tr>
          <tr>
            <td class="p-2 border font-semibold">ROM (Read-Only Memory)</td>
            <td class="p-2 border">පඨන මාත්‍ර මතකය. මෙහි ඇති දත්ත වෙනස් කළ නොහැක. පරිගණකය ආරම්භ කිරීමට (boot) අවශ්‍ය මූලික උපදෙස් (BIOS/UEFI) මෙහි ගබඩා කර ඇත. මෙය අනශ්‍ය මතකයකි.<br><b>වර්ග:</b> PROM, EPROM, EEPROM.</td>
          </tr>
        </tbody>
      </table></div>
    `,
    tags: ["memory system", "ram", "rom", "cache", "volatile", "non-volatile"],
    relatedQuestions: ["pq-2022-p1-3", "pq-2020-p1-1", "pq-2020-p1-2", "pq-2018-p1-12", "pq-2018-p1-13"],
};
