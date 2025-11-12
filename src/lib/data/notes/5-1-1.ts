
import type { Note } from "../../types";

export const note_5_1_1: Note = {
    id: "note-5-1-1",
    title: "මෙහෙයුම් පද්ධතියක් යනු කුමක්ද?",
    type: "html",
    content: `
      <h2>1. මෙහෙයුම් පද්ධතියක් යනු කුමක්ද? (What is an Operating System?)</h2>
      <p>සරලවම කිවහොත්, මෙහෙයුම් පද්ධතියක් යනු පරිගණක දෘඪාංග (Hardware) සහ පරිශීලකයා (User) අතර අතරමැදියෙකු ලෙස ක්‍රියා කරන මෘදුකාංගයකි. එය පරිගණකය ක්‍රියාත්මක වීමට අත්‍යවශ්‍ය වන, විශේෂ වගකීම් සහිත පද්ධති මෘදුකාංගයකි.</p>
      <p>මෙහෙයුම් පද්ධතිය නොමැතිව, පරිගණකයක ඇති ප්‍රොසෙසරය (CPU), මතකය (Memory), ආචයන උපාංග (Storage Devices) වැනි දෘඪාංග සමඟ සෘජුවම සන්නිවේදනය කිරීම පරිශීලකයෙකුට ඉතා සංකීර්ණ කාර්යයකි. මෙහෙයුම් පද්ධතිය මෙම සංකීර්ණ බව සඟවා, පරිශීලකයාට සහ යෙදුම් මෘදුකාංගවලට (Application Software) පහසු පරිසරයක් නිර්මාණය කර දෙයි.</p>
      <p><b>උදාහරණ:</b> Microsoft Windows, Apple macOS, Linux, Android, iOS.</p>
      <p>පහත රූප සටහනින් පරිගණක පද්ධතියක මෙහෙයුම් පද්ධතියේ ස්ථානගත වීම තේරුම් ගත හැක:</p>
      <div class="my-4 p-4 border rounded-lg bg-muted/50 flex justify-center">
        <pre class="font-sans text-center">
+---------------------+
|      පරිශීලකයා      |  (User)
+---------------------+
           ^
           |
+---------------------+
|   යෙදුම් මෘදුකාංග    |  (Application Software - e.g., Word, Web Browser)
+---------------------+
           ^
           |
+---------------------+
|  මෙහෙයුම් පද්ධතිය   |  (Operating System)
+---------------------+
           ^
           |
+---------------------+
|       දෘඪාංග         |  (Hardware - e.g., CPU, RAM, Disk)
+---------------------+
        </pre>
      </div>
    `,
    tags: ["os", "definition", "intermediary"],
    relatedQuestions: [],
};
    
