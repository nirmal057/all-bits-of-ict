
import type { Note } from "../../types";

export const note_5_1_0: Note = {
    id: "note-5-1-0",
    title: "මෙහෙයුම් පද්ධති හැඳින්වීම",
    type: "html",
    content: `
      <h2>මෙහෙයුම් පද්ධති හැඳින්වීම (Introduction to Operating Systems)</h2>
      <p>මෙහෙයුම් පද්ධතියක් (OS) යනු පරිගණක දෘඪාංග (hardware) සහ පරිශීලකයා අතර අතරමැදියෙකු ලෙස ක්‍රියා කරන, මූලික පද්ධති මෘදුකාංගයයි. එය පරිගණකයේ සියලුම සම්පත් (CPU, මතකය, ගබඩාව) කළමනාකරණය කරන අතර, යෙදුම් මෘදුකාංග ක්‍රියාත්මක වීමට අවශ්‍ය වේදිකාව සපයයි. සරලව කිවහොත්, මෙහෙයුම් පද්ධතියක් නොමැතිව පරිගණකය යනු ප්‍රයෝජනයට ගත නොහැකි දෘඪාංග ගොඩක් පමණි.</p>

      <h3>මෙහෙයුම් පද්ධතියක ප්‍රධාන කාර්යයන්</h3>
      <div class="grid md:grid-cols-2 gap-4 my-4">
        <div class="p-4 border rounded-lg bg-background"><b>ක්‍රියායන කළමනාකරණය (Process Management):</b> එකවර ක්‍රියාත්මක වන විවිධ වැඩසටහන් (ක්‍රියායන) සඳහා CPU කාලය බෙදා දීම සහ ඒවා කළමනාකරණය කිරීම.</div>
        <div class="p-4 border rounded-lg bg-background"><b>මතක කළමනාකරණය (Memory Management):</b> ප්‍රධාන මතකය (RAM) විවිධ ක්‍රියායන අතර කාර්යක්ෂමව බෙදා දීම.</div>
        <div class="p-4 border rounded-lg bg-background"><b>ගොනු කළමනාකරණය (File Management):</b> ද්විතීයික ගබඩාවල (hard disk) ඇති ගොනු සහ බහලුම් (folders) නිර්මාණය කිරීම, මකා දැමීම, සහ ඒවාට ප්‍රවේශය පාලනය කිරීම.</div>
        <div class="p-4 border rounded-lg bg-background"><b>උපාංග කළමනාකරණය (Device Management):</b> ආදාන/ප්‍රතිදාන උපාංග (යතුරුපුවරුව, මුද්‍රණ යන්ත්‍රය) සහ පරිගණකය අතර සන්නිවේදනය කළමනාකරණය කිරීම.</div>
        <div class="p-4 border rounded-lg bg-background md:col-span-2"><b>පරිශීලක අතුරුමුහුණත (User Interface):</b> පරිශීලකයාට පරිගණකය සමඟ අන්තර් ක්‍රියා කිරීමට ඉඩ සලසන මාධ්‍යය සැපයීම.</div>
      </div>
      <p>මෙහෙයුම් පද්ධතිය සම්පාදක කළමනාකරණය හෝ උපස්ථ කළමනාකරණය වැනි ඉහළ මට්ටමේ කාර්යයන් සෘජුවම සිදු නොකරයි. ඒවා යෙදුම් මෘදුකාංග හෝ උපයෝගිතා මෘදුකාංග මගින් සිදු කෙරේ.</p>
      
      <h3>පරිශීලක අතුරුමුහුණත් වර්ග</h3>
      <ul>
        <li><b>විධාන රේඛා අතුරුමුහුණත (Command-Line Interface - CLI):</b> පරිශීලකයාට විධාන (commands) යතුරුලියනය කිරීමෙන් පරිගණකය සමඟ වැඩ කිරීමට සිදු වේ. (උදා: MS-DOS, Linux Terminal).</li>
        <li><b>චිත්‍රක පරිශීලක අතුරුමුහුණත (Graphical User Interface - GUI):</b> නිරූපක (icons), මෙනු (menus), සහ කවුළු (windows) වැනි දෘශ්‍ය අංග භාවිතා කරයි. (උදා: Windows, macOS, Android).</li>
      </ul>
      <h3>මෙහෙයුම් පද්ධති වර්ග (පරිශීලක සහ කාර්ය සංඛ්‍යාව අනුව)</h3>
      <ul>
        <li><b>ඒක-පරිශීලක, ඒක-කාර්ය (Single-user, Single-task):</b> එකවර එක් පරිශීලකයෙකුට එක් කාර්යයක් පමණක් කිරීමට ඉඩ දෙයි (උදා: MS-DOS).</li>
        <li><b>ඒක-පරිශීලක, බහු-කාර්ය (Single-user, Multi-task):</b> එක් පරිශීලකයෙකුට එකවර කාර්යයන් කිහිපයක් ක්‍රියාත්මක කිරීමට ඉඩ දෙයි (උදා: Windows, macOS).</li>
        <li><b>බහු-පරිශීලක (Multi-user):</b> එකවර පරිශීලකයින් කිහිප දෙනෙකුට පද්ධතියට ප්‍රවේශ වී වැඩ කිරීමට ඉඩ දෙයි (උදා: Linux, Unix).</li>
      </ul>
    `,
    tags: ["operating systems", "introduction", "cli", "gui", "process management", "memory management"],
    relatedQuestions: ["pq-2022-p1-13", "pq-2019-p1-12", "pq-2019-p1-14"],
};
