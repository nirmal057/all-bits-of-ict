
import type { Paper } from "../../types";

export const paper2024: Paper = {
    id: "past-paper-2024",
    title: "2024 A/L ICT Paper I",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2024,
    subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
    subjectCode: 20,
    time: {
        sinhala: "පැය දෙකයි",
        tamil: "இரண்டு மணித்தியாலம்",
        english: "Two hours"
    },
    content: {
      title: "Paper I",
      instructions: "සියලුම ප්‍රශ්නවලට පිළිතුරු සපයන්න.\nපිළිතුරු පත්‍රයේ නියමිත ස්ථානයේ ඔබේ විභාග අංකය ලියන්න.\nපිළිතුරු පත්‍රයේ පිටුපස දී ඇති උපදෙස් ද සැලකිල්ලෙන් කියවා පිළිපදින්න.\n1 සිට 50 තෙක් එක් එක් ප්‍රශ්නයට (1), (2), (3), (4), (5) යන පිළිතුරුවලින් නිවැරදි හෝ ඉතාමත් ගැළපෙන හෝ පිළිතුර තෝරාගෙන, එය, පිළිතුරු පත්‍රයේ පිටුපස දැක්වෙන උපදෙස් පරිදි කතිරයක් (X) යොදා දක්වන්න.\nගණක යන්ත්‍ර භාවිතයට ඉඩ දෙනු නොලැබේ.",
      questions: [
        {
          id: "pq-2024-p1-1",
          questionNumber: 1,
          content: "<p>පහත දත්ත සලකන්න:</p><p>A - සංවේදකයකින් ලබාදෙන උෂ්ණත්ව අගයන්</p><p>B - පරිගණකයක සුරැකි ගොනුවක නිර්මාතෘගේ නම සහ එය නිර්මාණය කළ දිනය</p><p>C - සමාජ මාධ්‍ය ජාලයක බෙදාගැනෙන පළ කිරීම් (posts) සහ ප්‍රතිචාර (responses) එකතුවක්</p><p>ඉහත දත්තවල නිවැරදි වර්ගීකරණය පහත කවරක දැක්වේ ද?</p>",
          options: ["A – මහා දත්ත (big data), B - අඛණ්ඩ (continuous) දත්ත, C – දත්ත පිළිබඳ දත්ත (metadata)", "A − අඛණ්ඩ දත්ත, B – මහා දත්ත, C – දත්ත පිළිබඳ දත්ත", "A - අඛණ්ඩ දත්ත, B – දත්ත පිළිබඳ දත්ත, C – මහා දත්ත", "A – දත්ත පිළිබඳ දත්ත, B – මහා දත්ත, C – අඛණ්ඩ දත්ත", "A – දත්ත පිළිබඳ දත්ත, B – අඛණ්ඩ දත්ත, C – මහා දත්ත"],
          correctAnswer: 3,
          relatedNoteId: "note-1-1-6",
        },
        {
          id: "pq-2024-p1-2",
          questionNumber: 2,
          content: "<p>පහත කවරක් කාණ්ඩ සැකසුම (batch processing) සඳහා හොඳ උදාහරණ වේ ද?</p><p>A - දැනට හිස්, තමන්ට ආසන්නම රිය ගාල් කිරීමේ ස්ථානය, පරිශීලකයකුට ප්‍රතිදානය කරන පද්ධතියක්</p><p>B - පරිගණකයක ගොනු, සෑම දිනකම දවස අවසානයේදී, ස්වයංක්‍රීයව උපස්ථනය (backup) කරන පද්ධතියක්</p><p>C - දවසක් ඇතුළත ලද පාරිභෝගික ඇනවුම්, වටිනාකමේ අනුපිළිවෙළට සකසන පද්ධතියක්</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
          correctAnswer: 4,
          relatedNoteId: "note-1-5-1"
        },
        {
          id: "pq-2024-p1-3",
          questionNumber: 3,
          content: "<p>ධාරිතාවය හා ප්‍රවේශ වේගය අනුව වෙනස්වන විවිධ ආචයන උපාංග පවතී. L1 නිහිත මතකය, L2 නිහිත මතකය, ප්‍රධාන මතකය, රෙජිස්තර හා දෘඪ ඩිස්කය යන ආචයන උපාංගයන්ගේ ධාරිතාවේ හා ප්‍රවේශ වේගයේ වෙනස්කම් දැක්වෙන රූපය සලකා බලන්න. එහි දක්වා ඇති පරිදි, ඉහළ සිට පහළට ධාරිතාව වැඩිවන අතර, ප්‍රවේශ වේගය අඩු වේ.</p>[DIAGRAM:memory-hierarchy-pyramid]<p>ඉහත රූපයේ A, B, C, D හා E සඳහා කුමක් නිවැරදි වන්නේ ද?</p>",
          options: ["A – දෘඪ ඩිස්කය, B – රෙජිස්තර, C – L2 නිහිත මතකය, D – L1 නිහිත මතකය, E – ප්‍රධාන මතකය", "A – L1 නිහිත මතකය, B – L2 නිහිත මතකය, C – රෙජිස්තර, D – දෘඪ ඩිස්කය, E – ප්‍රධාන මතකය", "A – ප්‍රධාන මතකය, B – රෙජිස්තර, C – දෘඪ ඩිස්කය, D – L1 නිහිත මතකය, E – L2 නිහිත මතකය", "A – රෙජිස්තර, B – L1 නිහිත මතකය, C – L2 නිහිත මතකය, D – ප්‍රධාන මතකය, E – දෘඪ ඩිස්කය", "A – රෙජිස්තර, B – ප්‍රධාන මතකය, C – L2 නිහිත මතකය, D – L1 නිහිත මතකය, E – දෘඪ ඩිස්කය"],
          correctAnswer: 4,
          relatedNoteId: "note-2-4-0"
        },
        {
          id: "pq-2024-p1-4",
          questionNumber: 4,
          content: "<p>පහත ඡේදය සලකන්න.</p><p>ක්‍රමලේඛයක් ධාවනය කිරීමට, ක්‍රමලේඛ කේතය ......A....... සිට ......B...... වෙත පිටපත් කරනු ලැබේ. මධ්‍ය සැකසුම් ඒකකයෙහි ඇති වැඩසටහන් ගණක (program counter) රෙජිස්තරය ක්‍රමලේඛයේ පළමු උපදේශය මතකයෙහි (memory) රඳවා ඇති ස්ථානය දක්වන අතර, ක්‍රමලේඛය ක්‍රියාත්මක වීම ඇරඹේ. ......C....... මගින් ආහරණ – විකේතන – ක්‍රියාකරවුම් (fetch – decode – execute) චක්‍රය ක්‍රියාත්මක කෙරේ.</p><p>ඉහත A, B හා C සඳහා ගැළපෙන සංයෝජනය පහත කුමක් ද?</p>",
          options: ["A – මධ්‍ය සැකසුම් ඒකකයේ, B – ප්‍රාථමික මතකය, C – ද්විතීයික ආචයනය", "A – මධ්‍ය සැකසුම් ඒකකයේ, B – ද්විතීයික ආචයනය, C − ප්‍රාථමික මතකය", "A – ප්‍රාථමික මතකයේ, B – ද්විතීයික ආචයනය, C – මධ්‍ය සැකසුම් ඒකකය", "A – ද්විතීයික ආචයනයේ, B – මධ්‍ය සැකසුම් ඒකකය, C – ප්‍රාථමික මතකය", "A – ද්විතීයික ආචයනයේ, B – ප්‍රාථමික මතකය, C – මධ්‍ය සැකසුම් ඒකකය"],
          correctAnswer: 5,
          relatedNoteId: "note-2-2-5",
        },
        {
          id: "pq-2024-p1-5",
          questionNumber: 5,
          content: "<p>01011100₂ සහ 11111001₂ යන ද්විමය සංඛ්‍යා දෙක අතර බිටු අනුසාරිත XOR මෙහෙයුමේ නිවැරදි ප්‍රතිඵලය කුමක් ද?</p>",
          options: ["00000010", "01011000", "01011010", "10100101", "11111101"],
          correctAnswer: 4,
          relatedNoteId: "note-3-3-6"
        },
        {
          id: "pq-2024-p1-6",
          questionNumber: 6,
          content: "<p>බිටු 8 භාවිතයෙන් දශමය −32₁₀ හි නිවැරදි 2 හි අනුපූරක ද්විමය නියෝජනය කුමක් ද?</p>",
          options: ["00100000", "10100000", "11011111", "11100000", "11100001"],
          correctAnswer: 4,
          relatedNoteId: "note-3-1-3"
        },
        {
          id: "pq-2024-p1-7",
          questionNumber: 7,
          content: "<p>ෂඩ්දශමය 88.8₁₆ ට තුල්‍ය වන නිවැරදි දශමය සංඛ්‍යාව කුමක් ද?</p>",
          options: ["88.5₁₀", "88.8₁₀", "129.5₁₀", "136.5₁₀", "136.8₁₀"],
          correctAnswer: 4,
          relatedNoteId: "note-3-1-2"
        },
        {
          id: "pq-2024-p1-8",
          questionNumber: 8,
          content: `<p>ගොනුවක ඇති සෑම බයිටයකම අගය දශමය ආකාරයෙන් දැක්වීමට යම් විධානයක් භාවිත කළ හැක. එක්තරා ගොනුවක් පහත පාඨයෙන් සමන්විත යැයි සිතන්න.</p>[CODE:text]Love trees![/CODE]<p>පහත දක්වා ඇති සටහන් (i) සහ (ii) සලකා බලමින්, එකී විධානය ඉහත ගොනුව මත ක්‍රියාත්මක කළ විට ලබාදෙන නිවැරදි ප්‍රතිදානය තෝරන්න.</p><p><b>සටහන්:</b><br/>(i) ගොනුව LINEFEED අනුලක්ෂණයෙන් අවසන් වේ.</p><p>(ii) ASCII වගුවේ තෝරාගත් පේළි කිහිපයක් පහත දැක්වේ.</p><div class='overflow-x-auto'><table class='w-full border-collapse my-2 text-sm'><thead><tr class='bg-muted'><th class='p-2 border text-left'>අනු ලක්ෂණය</th><th class='p-2 border text-left'>දශමය</th><th class='p-2 border text-left'>අනු ලක්ෂණය</th><th class='p-2 border text-left'>දශමය</th></tr></thead><tbody><tr><td class='p-1 border'>(LINE FEED)</td><td class='p-1 border'>10</td><td class='p-1 border'>l</td><td class='p-1 border'>108</td></tr><tr><td class='p-1 border'>(SPACE)</td><td class='p-1 border'>32</td><td class='p-1 border'>o</td><td class='p-1 border'>111</td></tr><tr><td class='p-1 border'>!</td><td class='p-1 border'>33</td><td class='p-1 border'>r</td><td class='p-1 border'>114</td></tr><tr><td class='p-1 border'>L</td><td class='p-1 border'>76</td><td class='p-1 border'>s</td><td class='p-1 border'>115</td></tr><tr><td class='p-1 border'>e</td><td class='p-1 border'>101</td><td class='p-1 border'>t</td><td class='p-1 border'>116</td></tr><tr><td class='p-1 border'></td><td class='p-1 border'></td><td class='p-1 border'>v</td><td class='p-1 border'>118</td></tr></tbody></table></div>`,
          options: ["76 111 118 101 32 116 114 101 101 115 10", "76 111 118 101 116 114 101 101 115 33 10", "76 111 118 101 32 116 114 101 101 115 33 10", "108 111 118 101 116 114 101 101 115 33 10", "108 111 118 101 32 116 114 101 101 115 33 10"],
          correctAnswer: 3,
          relatedNoteId: "note-3-2-1"
        },
        {
          id: "pq-2024-p1-9",
          questionNumber: 9,
          content: "<p>දී ඇති කානෝ සිතියම සහ ඒ මත පදනම්ව ගොඩනඟා ඇති තර්කන පරිපථය සලකන්න. එහි A, B හා C ආදාන වන අතර Z ප්‍රතිදානය වේ.</p>[DIAGRAM:k-map-and-circuit-2024-9]<p>කානෝ සිතියමෙන් නියෝජනය වන තර්කන කාර්යය, තර්කන පරිපථයේ නිවැරදිව ක්‍රියාත්මක වීමට e, f, g හා h හි අගයයන් කුමක් විය යුතු ද?</p>",
          options: ["e=0, f=0, g=1, h=1", "e=0, f=1, g=1, h=1", "e=1, f=0, g=1, h=1", "e=1, f=1, g=0, h=0", "e=1, f=1, g=0, h=1"],
          correctAnswer: 4,
          relatedNoteId: "note-4-2-0"
        },
        {
          id: "pq-2024-p1-10",
          questionNumber: 10,
          content: "<p>අමර, තනි සකසනයක් (single-processor) සහිත පරිගණකයකට පුරන වී (login), ඔහුගේ සමර්පණයේ (presentation) වැඩ කටයුතු කිරීම සඳහා ක්‍රමලේඛයක් අරඹයි. ඊට අමතරව, තොරතුරු ලබාගැනීම සඳහා ඔහු වෙබ් අතරික්සුවක් ද විවෘත කරයි.</p><p>අමරගේ සමර්පණ ක්‍රමලේඛයට අදාළ ක්‍රියාවලියේ (process) අවස්ථා සංක්‍රාන්ති රූපසටහන පහත දැක්වේ.</p>[DIAGRAM:process-state-transition-2024-10]<p>ඉහත අවස්ථා සංක්‍රාන්ති සඳහා හේතු කිහිපයක් පහත දැක්වේ.</p><div class='overflow-x-auto my-2'><table class='border w-full text-sm'><thead><tr class='bg-muted'><th class='p-2 border text-left'>හේතුව</th><th class='p-2 border text-left'>විස්තරය</th></tr></thead><tbody><tr><td class='p-2 border'>1</td><td class='p-2 border'>අමර තම සමර්පණය දෘඪ ඩිස්කයේ සුරැකීම.</td></tr><tr><td class='p-2 border'>2</td><td class='p-2 border'>මෙහෙයුම් පද්ධතිය මගින් සමර්පණ ක්‍රියාවලිය මධ්‍ය සැකසුම් ඒකකයේ ධාවනය කිරීමට නියමකරණය කිරීම.</td></tr><tr><td class='p-2 border'>3</td><td class='p-2 border'>මෙහෙයුම් පද්ධතිය මගින් වෙබ් අතරික්සු ක්‍රියාවලිය මධ්‍ය සැකසුම් ඒකකයේ ධාවනය වීමට ඉඩ ලබාදීම සඳහා සමර්පණ ක්‍රියාවලිය අත් සිටුවීම.</td></tr><tr><td class='p-2 border'>4</td><td class='p-2 border'>සමර්පණය දෘඪ ඩිස්කයේ සුරැකීම නිමවීම.</td></tr></tbody></table></div><p>ඉහත A සිට D තෙක් සංක්‍රාන්ති සඳහා පහත කුමන හේතු එකතුව ගැලපේ ද?</p>",
          options: ["A – 1, B – 2, C – 3, D – 4", "A – 2, B – 3, C – 1, D – 4", "A – 3, B – 4, C – 1, D – 2", "A – 4, B – 1, C – 2, D – 3", "A – 4, B – 1, C – 3, D – 2"],
          correctAnswer: 2,
          relatedNoteId: "note-5-3-0"
        },
        {
          id: "pq-2024-p1-11",
          questionNumber: 11,
          content: "<p>පිටු වගුවක් (page table) යනු</p>",
          options: ["සියලු මතක කියවීම් (memory references) ගමන් කරනු ලබන පරිගණක දෘඪාංග ඒකකයකි.", "සකසන නිහිත මතකවල (processor caches) ඇති පිටු සම්බන්ධ තොරතුරු තබාගන්නා දත්ත ව්‍යුහයක් වේ.", "පිටු චලනයන් සඳහා පහසුකම් සපයන, මතකයේ ඇති දෘඪාංග කොටසක් වේ.", "ක්‍රියායනයක පිටුවල අතථ්‍ය ලිපින හා භෞතික ලිපින අතර අනුරූපණයන් (mapping) තබාගන්නා වූ මෙහෙයුම් පද්ධති දත්ත ව්‍යුහයකි.", "ක්‍රියායනයක අතථ්‍ය මතකයේ ඇති පිටු ගණන් තබාගන්නා වූ සකසනයේ ඇති දෘඪාංග කොටසකි."],
          correctAnswer: 4,
          relatedNoteId: "note-5-4-0"
        },
        {
          id: "pq-2024-p1-12",
          questionNumber: 12,
          content: "<p>ඩිස්කයක එක් කාණ්ඩයක (block) විශාලත්වය 4KB වේ. එම ඩිස්කයේ ගොනු විභජන වගුවේ (FAT) කොටසක් එක්තරා අවස්ථාවකදී පහත ආකාරයේ වේ. එම කොටස මගින් myprog.py ගොනුවේ කාණ්ඩද දැක්වේ.</p>[DIAGRAM:fat-table-2024-12]<p><b>සටහන්:</b><br/>ගොනුවක අවසන් කාණ්ඩය –1 මගින් දැක්වේ.<br/>ගොනුවකට අදාළ නාමාවලි තොරතුර (directory entry) ගොනුවේ පළමු කාණ්ඩයේ කාණ්ඩ අංකය දක්වයි.<br/>myprog.py ගොනුවේ නාමාවලි තොරතුර හා myprog.py ගොනුව සඳහා ඩිස්කයේ වෙන් කර ඇති ඉඩ ප්‍රමාණය පිළිවෙළින් දක්වන්නේ පහත කවරක් ද?</p>",
          options: ["100, 12KB", "101, 12KB", "101, 16KB", "103, 12KB", "103, 16KB"],
          correctAnswer: 4,
          relatedNoteId: "note-5-2-0"
        },
        {
          id: "pq-2024-p1-13",
          questionNumber: 13,
          content: "<p>අංකිත සංඥාවක් (digital signal) සම්බන්ධයෙන් පහත කවරක් නිවැරදි වේ ද?<br/>A – කොටු තරංගයක් (square wave) මගින් නිරූපණය වේ.<br/>B – සන්තතික (continuous) අගය පරාසයකින් සමන්විත වේ.<br/>C – තොරතුරු නියෝජනය සඳහා වෙන් වූ, විවික්ත (discrete) අගයයන් භාවිත කරයි.</p>",
          options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "A සහ C පමණි"],
          correctAnswer: 5,
          relatedNoteId: "note-6-3-0"
        },
        {
          id: "pq-2024-p1-14",
          questionNumber: 14,
          content: "<p>දත්ත සම්ප්‍රේෂණයෙහිදී භාවිතවන නියමු මාධ්‍ය (guided media) සම්බන්ධයෙන් පහත කවරක් නිවැරදි වන්නේ ද?<br/>A – දත්ත සම්ප්‍රේෂණයට භෞතික පථයක් භාවිත වේ.<br/>B – සංඥාව වායුගෝලය හරහා විකාශය වේ.<br/>C – උදා: ගුවන් විදුලි තරංග</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
          correctAnswer: 1,
          relatedNoteId: "note-6-2-0"
        },
        {
          id: "pq-2024-p1-15",
          questionNumber: 15,
          content: "<p>ප්‍රතිසම (analog) සංඥා, අංකිත (digital) ලෙස නිරූපණය කිරීමට පහත කවරක් භාවිත කළ හැකි ද?</p>",
          options: ["ක්ෂීණවීම (attenuation)", "විකේතනය (decoding)", "විරූපණය (distortion)", "ස්පන්දන කේත මූර්ඡනය (pulse code modulation)", "සමමුහුර්තකරණය (synchronization)"],
          correctAnswer: 4,
          relatedNoteId: "note-6-3-0"
        },
        {
            id: "pq-2024-p1-38",
            questionNumber: 38,
            content: "<p>පහත පයිතන් කේතයේ a = 5, b = 3, c = 2 සහ d = 6 නම් එහි ක්‍රියාත්මක ප්‍රතිදානය කුමක් වේ ද?</p>[CODE:python]x = (a - b) ** c + d % c\nprint(x)[/CODE]",
            options: ["-22", "0", "1", "4", "7"],
            correctAnswer: 4,
            relatedNoteId: "note-9-7-0"
        },
        {
            id: "pq-2024-p1-39",
            questionNumber: 39,
            content: "<p>පහත පයිතන් කේතයේ ක්‍රියාත්මක ප්‍රතිදානය කුමක් වේ ද?</p>[CODE:python]qns = [\\\"a\\\", \\\"b\\\"]\nfor x in range (1,3):\n  for y in qns:\n    print(x,y, end=' ')[/CODE]",
            options: ["0a 2b", "1a 3b", "1a 1b 2a 2b", "1a 1b 3a 3b", "1a 3a 1b 3b"],
            correctAnswer: 3,
            relatedNoteId: "note-9-8-7"
        },
        {
            id: "pq-2024-p1-40",
            questionNumber: 40,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයේ ක්‍රියාත්මක ප්‍රතිදානය කුමක් වේ ද?</p>[CODE:python]def list_operation(nlist):\n  for i in range(len(nlist)):\n    if i % 2 == 0:\n      nlist[i] = nlist[i] ** 2\n    else:\n      nlist[i] = nlist[i] + 3\n  return nlist\nnumbers = [1,2,3,4,5]\noutput = list_operation(numbers)\nprint(output)[/CODE]",
            options: ["[1, 5, 9, 7, 25]", "[1, 5, 9, 4, 25]", "[1, 2, 9, 4, 25]", "[4, 5, 12, 7, 30]", "[25, 5, 9, 7, 1]"],
            correctAnswer: 1,
            relatedNoteId: "note-9-9-0"
        },
        {
            id: "pq-2024-p1-41",
            questionNumber: 41,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයේ ක්‍රියාත්මක ප්‍රතිදානය කුමක් වේ ද?</p>[CODE:python]marks = [(1, \\\"amara\\\", 96), (2, \\\"rajah\\\", 34), (3, \\\"rani\\\", 49), (4, \\\"fahim\\\", 68)]\ni = -1\nwhile i < (len(marks) - 1):\n  i += 1\n  if marks[i][2] < 50:\n    continue\n  print(marks[i][1], end=\\\" \\\")[/CODE]",
            options: ["14", "1 amara 4 fahim", "amara fahim", "rajah", "rajah rani"],
            correctAnswer: 3,
            relatedNoteId: "note-9-8-7"
        },
        {
            id: "pq-2024-p1-42",
            questionNumber: 42,
            content: `<p>රූපය 42.3 හි ඇති පයිතන් කේතයේ P – U ලේබලවලින් දැක්වෙන හිස්තැන් සඳහා සුදුසු ආදේශක යොදා එය ක්‍රියාත්මක කිරීමෙන්, රූපය 42.1 හි ඇති exports_imports.txt ගොනුව භාවිත කොට රූපය 42.2 න් දැක්වෙන ප්‍රතිදානය ලබාගත හැක.</p>
<p><b>රූපය 42.1: exports_imports.txt ගොනුව</b></p>
<pre><code>Garments E 45%
Fuel I 20%
Machinery I 15%
Tea E 20%
Chemicals I 10%
Rubber E 15%</code></pre>
<p><b>රූපය 42.2: ප්‍රතිදානය</b></p>
<pre><code>Garments : 45%
Tea : 20%
Rubber : 15%</code></pre>
<p><b>රූපය 42.3: පයිතන් කේතය</b></p>
[CODE:python]P = open('exports_imports.txt','r')
while True:
  Q = P.readline()
  if not Q:
    R
  item = Q.split()
  if item[S] == "E":
    print(item[T],":",item[U])
P.close()[/CODE]
<p>හිස්තැන් සඳහා සුදුසු ආදේශක දැක්වෙන වරණය කුමක් ද?</p>`,
            options: ["P-file, Q-line, R-break, S-1, T-0, U-2", "P-file, Q-line, R-continue, S-2, T-1, U-3", "P-file, Q-line, R-continue, S-1, T-0, U-2", "P-line, Q-file, R-continue, S-1, T-0, U-2", "P-line, Q-file, R-break, S-1, T-0, U-2"],
            correctAnswer: 1,
            relatedNoteId: "note-9-11-0"
        }
      ]
    }
  };

    