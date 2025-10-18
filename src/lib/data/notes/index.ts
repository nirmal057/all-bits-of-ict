
import type { Note } from "../../types";
import { note_1_1_1 } from "./1-1-1";
import { note_1_1_2 } from "./1-1-2";
import { note_1_1_3 } from "./1-1-3";
import { note_1_1_4 } from "./1-1-4";
import { note_1_1_5 } from "./1-1-5";
import { note_1_1_6 } from "./1-1-6";
import { note_1_2_1 } from "./1-2-1";
import { note_1_2_2 } from "./1-2-2";
import { note_1_2_3 } from "./1-2-3";
import { note_1_2_4 } from "./1-2-4";
import { note_1_2_5 } from "./1-2-5";
import { note_1_3_0 } from "./1-3-0";
import { note_1_3_1 } from "./1-3-1";
import { note_1_3_2 } from "./1-3-2";
import { note_1_3_3 } from "./1-3-3";
import { note_1_3_4 } from "./1-3-4";
import { note_1_4_1 } from "./1-4-1";
import { note_1_4_2 } from "./1-4-2";
import { note_1_5_0 } from "./1-5-0";
import { note_1_6_0 } from "./1-6-0";
import { note_2_1 } from "./2-1";
import { note_2_2 } from "./2-2";
import { note_2_2_0 } from "./2-2-0";
import { note_2_3_0 } from "./2-3-0";
import { note_3_1_1 } from "./3-1-1";
import { note_3_1_2 } from "./3-1-2";
import { note_3_1_3 } from "./3-1-3";
import { note_3_2_0 } from "./3-2-0";
import { note_3_3_0 } from "./3-3-0";
import { note_4_1 } from "./4-1";
import { note_4_2_0 } from "./4-2-0";
import { note_4_3_0 } from "./4-3-0";
import { note_4_4_0 } from "./4-4-0";
import { note_5_1_0 } from "./5-1-0";
import { note_5_2_0 } from "./5-2-0";
import { note_5_3_0 } from "./5-3-0";
import { note_5_4_0 } from "./5-4-0";
import { note_6_1 } from "./6-1";
import { note_6_2_0 } from "./6-2-0";
import { note_6_3_0 } from "./6-3-0";
import { note_6_4_0 } from "./6-4-0";
import { note_6_5_0 } from "./6-5-0";
import { note_6_6_0 } from "./6-6-0";
import { note_6_7_0 } from "./6-7-0";
import { note_6_8_0 } from "./6-8-0";
import { note_6_9_0 } from "./6-9-0";
import { note_6_10_0 } from "./6-10-0";
import { note_6_11_0 } from "./6-11-0";
import { note_6_12_0 } from "./6-12-0";

// Placeholder notes for topics without content yet
const placeholderNotes: Note[] = [
  { id: "note-7-1-0", title: "පද්ධති සංකල්පය", type: "html", content: "<h2>පද්ධති සංකල්පය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-2-0", title: "විවිධ වර්ගයේ පද්ධති", type: "html", content: "<h2>විවිධ වර්ගයේ පද්ධති</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-3-0", title: "SDLC ආකෘති සහ ක්‍රමවේද", type: "html", content: "<h2>SDLC ආකෘති සහ ක්‍රමවේද</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-4-0", title: "ව්‍යුහගත පද්ධති විශ්ලේෂණය සහ නිර්මාණය", type: "html", content: "<h2>ව්‍යුහගත පද්ධති විශ්ලේෂණය සහ නිර්මාණය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-5-0", title: "නව පද්ධතියක අවශ්‍යතාවය සහ ශක්‍යතාව", type: "html", content: "<h2>නව පද්ධතියක අවශ්‍යතාවය සහ ශක්‍යතාව</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-6-0", title: "පවත්නා පද්ධතිය විශ්ලේෂණය", type: "html", content: "<h2>පවත්නා පද්ධතිය විශ්ලේෂණය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-7-0", title: "යෝජිත පද්ධතිය සැලසුම් කිරීම", type: "html", content: "<h2>යෝජිත පද්ධතිය සැලසුම් කිරීම</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-8-0", title: "යෝජිත පද්ධතිය සංවර්ධනය සහ පරීක්ෂාව", type: "html", content: "<h2>යෝජිත පද්ධතිය සංවර්ධනය සහ පරීක්ෂාව</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-9-0", title: "පද්ධතිය ක්‍රියාවට නැංවීම", type: "html", content: "<h2>පද්ධතිය ක්‍රියාවට නැංවීම</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-7-10-0", title: "Off-the-shelf පැකේජ පද්ධති", type: "html", content: "<h2>Off-the-shelf පැකේජ පද්ධති</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-1-0", title: "දත්ත සමුදා මූලිකාංග", type: "html", content: "<h2>දත්ත සමුදා මූලිකාංග</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-2-0", title: "සංකල්පීය Schema සැලසුම", type: "html", content: "<h2>සංකල්පීය Schema සැලසුම</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-3-0", title: "තාර්කික Schema සැලසුම", type: "html", content: "<h2>තාර්කික Schema සැලසුම</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-4-0", title: "ER සිට තාර්කික Schema පරිවර්තනය", type: "html", content: "<h2>ER සිට තාර්කික Schema පරිවර්තනය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-5-0", title: "සම්බන්ධක දත්ත සමුදා ආකෘතිය", type: "html", content: "<h2>සම්බන්ධක දත්ත සමුදා ආකෘතිය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-6-0", title: "දත්ත සමුදා පද්ධති සංරචක", type: "html", content: "<h2>දත්ත සමුදා පද්ධති සංරචක</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-8-7-0", title: "දත්ත සමුදාය ප්‍රමතකරණය", type: "html", content: "<h2>දත්ත සමුදාය ප්‍රමතකරණය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-1-0", title: "ගැටළු විසඳීමේ ක්‍රියාවලිය", type: "html", content: "<h2>ගැටළු විසඳීමේ ක්‍රියාවලිය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-2-0", title: "Top-down සහ Stepwise Refinement", type: "html", content: "<h2>Top-down සහ Stepwise Refinement</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-3-0", title: "ඇල්ගොරිතමික ප්‍රවේශය", type: "html", content: "<h2>ඇල්ගොරිතමික ප්‍රවේශය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-4-0", title: "ක්‍රමලේඛන සුසමාදර්ශ", type: "html", content: "<h2>ක්‍රමලේඛන සුසමාදර්ශ</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-5-0", title: "ක්‍රමලේඛන පරිවර්තනය", type: "html", content: "<h2>ක්‍රමලේඛන පරිවර්තනය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-6-0", title: "IDE", type: "html", content: "<h2>IDE</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-7-0", title: "Python මූලිකාංග", type: "html", content: "<h2>Python මූලිකාංග</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-8-0", title: "පාලන ව්‍යුහ", type: "html", content: "<h2>පාලන ව්‍යුහ</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-9-0", title: "උප-ක්‍රමලේඛ", type: "html", content: "<h2>උප-ක්‍රමලේඛ</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-10-0", title: "දත්ත ව්‍යුහ", type: "html", content: "<h2>දත්ත ව්‍යුහ</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-11-0", title: "ගොනු සහ දත්ත සමුදාය හැසිරවීම", type: "html", content: "<h2>ගොනු සහ දත්ත සමුදාය හැසිරවීම</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-12-0", title: "දත්ත සමුදා කළමනාකරණය", type: "html", content: "<h2>දත්ත සමුදා කළමනාකරණය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-9-13-0", title: "සෙවුම් සහ තේරීම්", type: "html", content: "<h2>සෙවුම් සහ තේරීම්</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-1-0", title: "World Wide Web", type: "html", content: "<h2>World Wide Web</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-2-0", title: "පරිශීලක අවශ්‍යතා විශ්ලේෂණය", type: "html", content: "<h2>පරිශීලක අවශ්‍යතා විශ්ලේෂණය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-3-0", title: "HTML Tags", type: "html", content: "<h2>HTML Tags</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-4-0", title: "සබැඳි වෙබ් පිටු", type: "html", content: "<h2>සබැඳි වෙබ් පිටු</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-5-0", title: "Style Sheets", type: "html", content: "<h2>Style Sheets</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-6-0", title: "Authoring Tools", type: "html", content: "<h2>Authoring Tools</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-7-0", title: "ගතික වෙබ් පිටු (PHP & MySQL)", type: "html", content: "<h2>ගතික වෙබ් පිටු (PHP & MySQL)</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-10-8-0", title: "වෙබ් අඩවි ප්‍රසිද්ධ කිරීම සහ නඩත්තුව", type: "html", content: "<h2>වෙබ් අඩවි ප්‍රසිද්ධ කිරීම සහ නඩත්තුව</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-11-1-0", title: "අංකිත පද්ධතිවල තැනුම් ඒකක", type: "html", content: "<h2>අංකිත පද්ධතිවල තැනුම් ඒකක</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-11-2-0", title: "IoT සහ සරල යෙදුම්", type: "html", content: "<h2>IoT සහ සරල යෙදුම්</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-12-1-0", title: "වෙළඳ ලෝකය තුළ ICT", type: "html", content: "<h2>වෙළඳ ලෝකය තුළ ICT</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-12-2-0", title: "ICT සහ ව්‍යාපාරික මෙහෙයුම්", type: "html", content: "<h2>ICT සහ ව්‍යාපාරික මෙහෙයුම්</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-12-3-0", title: "පාරිභෝගික නිෂ්පාදන සහ සේවා", type: "html", content: "<h2>පාරිභෝගික නිෂ්පාදන සහ සේවා</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-13-1-0", title: "පරිගණනයේ නව නැඹුරුව", type: "html", content: "<h2>පරිගණනයේ නව නැඹුරුව</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-13-2-0", title: "නියෝජිත තාක්ෂණය", type: "html", content: "<h2>නියෝජිත තාක්ෂණය</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-13-3-0", title: "නව පරිගණන මාදිලි", type: "html", content: "<h2>නව පරිගණන මාදිලි</h2><p>Content for this topic will be available here.</p>", tags: [] },
  { id: "note-14-1-0", title: "තොරතුරු පද්ධති ව්‍යාපෘතිය", type: "html", content: "<h2>තොරතුරු පද්ධති ව්‍යාපෘතිය</h2><p>Content for this topic will be available here.</p>", tags: [] },
];

export const notes: Note[] = [
    note_1_1_1,
    note_1_1_2,
    note_1_1_3,
    note_1_1_4,
    note_1_1_5,
    note_1_1_6,
    note_1_2_1,
    note_1_2_2,
    note_1_2_3,
    note_1_2_4,
    note_1_2_5,
    note_1_3_0,
    note_1_3_1,
    note_1_3_2,
    note_1_3_3,
    note_1_3_4,
    note_1_4_1,
    note_1_4_2,
    note_1_5_0,
    note_1_6_0,
    note_2_1,
    note_2_2,
    note_2_2_0,
    note_2_3_0,
    note_3_1_1,
    note_3_1_2,
    note_3_1_3,
    note_3_2_0,
    note_3_3_0,
    note_4_1,
    note_4_2_0,
    note_4_3_0,
    note_4_4_0,
    note_5_1_0,
    note_5_2_0,
    note_5_3_0,
    note_5_4_0,
    note_6_1,
    note_6_2_0,
    note_6_3_0,
    note_6_4_0,
    note_6_5_0,
    note_6_6_0,
    note_6_7_0,
    note_6_8_0,
    note_6_9_0,
    note_6_10_0,
    note_6_11_0,
    note_6_12_0,
    ...placeholderNotes,
];
