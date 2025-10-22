import type { Paper } from "../../types";

export const paper2024: Paper = {
    id: "past-paper-2024",
    title: "2024 A/L ICT Paper I",
    year: 2024,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Two hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper I",
      instructions: "* Answer all the questions.",
      questions: [
        {
          id: "pq-2024-p1-1",
          questionNumber: 1,
          content: "<p>පහත දත්ත සලකන්න:</p><p>A – සංවේදකයකින් ලබාදෙන උෂ්ණත්ව අගයන්</p><p>B – පරිගණකයක සුරැකි ගොනුවක නිර්මාතෘගේ නම සහ ඵය නිර්මාණය කළ දිනය</p><p>C – සමාජ මාධ්‍ය ජාලයක බෙදාගැනෙන පළ කිරීම් (posts) සහ ප්‍රතිචාර (responses) එකතුවක්</p><p>ඉහත දත්තවල නිවැරදි වර්ගීකරණය පහත කවරක දැක්වේ ද?</p>",
          options: ["A – මහා දත්ත (big data), B - අඛණ්ඩ (continuous) දත්ත, C – දත්ත පිළිබඳ දත්ත (metadata)", "A − අඛණ්ඩ දත්ත, B – මහා දත්ත, C – දත්ත පිළිබඳ දත්ත", "A - අඛණ්ඩ දත්ත. B – දත්ත පිළිබඳ දත්ත. C – මහා දත්ත", "A – දත්ත පිළිබඳ දත්ත, B – මහා දත්ත, C – අඛණ්ඩ දත්ත", "A – දත්ත පිළිබඳ දත්ත, B – අඛණ්ඩ දත්ත, C – මහා දත්ත"],
          correctAnswer: 3,
          relatedNoteId: "note-1-1-6"
        },
        {
          id: "pq-2024-p1-2",
          questionNumber: 2,
          content: "<p>පහත කවරක් කාණ්ඩ සැකසුම (batch processing) සඳහා හොඳ උදාහරණ වේ ද?</p><p>A – දැනට හිස්, තමන්ට ආසන්නම රිය ගාල් කිරීමේ ස්ථානය, පරිශීලකයකුට ප්‍රතිදානය කරන පද්ධතියක්</p><p>B – පරිගණකයක ගොනු, සෑම දිනකම දවස අවසානයේදී, ස්වයංක්‍රීයව උපස්ථනය (backup) කරන පද්ධතියක්</p><p>C – දවසක් ඇතුළත ලද පාරිභෝගික ඇනවුම්, වටිනාකමේ අනුපිළිවෙළට සකසන පද්ධතියක්</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
          correctAnswer: 4,
          relatedNoteId: "note-1-5-0"
        },
        {
            id: "pq-2024-p1-3",
            questionNumber: 3,
            content: `<p>පහත ඡේදයේ A සහ B හිස්තැන්වලට සුදුසු ආදේශක සහිත පිළිතුර තෝරන්න.</p><p>(A) ............ ඉතා පැරණි වුවත්, එය තවමත් ලොව විශාලතම සංස්ථාවල දෛනික මෙහෙයුම්වල ප්‍රධාන කාර්යභාරයක් ඉටු කරයි. බලයට අමතරව, එහි ජනප්‍රියත්වයට හේතු වූ අනෙක් ප්‍රධාන කරුණ වන්නේ (B) ........... .</p>`,
            options: ["A – වළාකුළු පරිගණනය (cloud computing) B – එය අන්තර්ජාලය මත නොයැපීමයි.", "A – වළාකුළු පරිගණනය B – ඵය සේවාසපයන්නන් (service providers) මත නොයැපීමයි.", "A – මහා පරිගණකය (main frame computer) B – එහි අඩු මිලයි.", "A – මහා පරිගණකය B – එහි විශ්වාසනීයත්වයයි.", "A – මහා පරිගණකය B – අඩු විශාලත්වයයි."],
            correctAnswer: 4,
            relatedNoteId: "note-2-1-3"
        },
        {
            id: "pq-2024-p1-4",
            questionNumber: 4,
            content: `<p>විශේෂ උපකරණයක මූලික ආධාරයෙන් ඉදිකෙරුනු නිවාස ගම්මානයක් ඇමෙරිකා එක්සත් ජනපදයේ නිමවීමට ආසන්න ය. නිවාසවල බිත්ති මෙම උපකරණය භාවිතයෙන් ගොඩනගා ඇති අතර, අත්තිවාරම් සහ වහල සාම්ප්‍රදායික ක‍්‍රමයට ගොඩනගා ඇත. ඉදිකිරීම් ක්‍රියාවලියට අවශ්‍ය සේවකයන්ගේ ගණන මෙම උපකරණය අඩු කරන අතර ක්‍රියාවලිය ඉක්මන් සහ ලාභදායි ‌කොට, ඉදිකිරීමකදී ඇතිවන නාස්තිය ද අවම කර ඇත. මෙම විශේෂ උපකරණය කුමක් විය හැකි ද?</p>`,
            options: ["සංඛ්‍යාංකකයක් (digitizer)", "විශාල ත්‍රිමාණ මුද්‍රකයක් (3D printer)", "ලකුණු කරනයක් (plotter)", "දැක්වුම් උපාංගයක් (pointing device)", "මෙහෙයුම් යටියක් (joystick)"],
            correctAnswer: 2,
            relatedNoteId: "note-1-3-1"
        },
        {
            id: "pq-2024-p1-5",
            questionNumber: 5,
            content: `<p>පරිගණක මවු පුවරුවක ඇති සංරචක සහ සම්බන්ධතා සමහරක් පහත රූපයේ දක්වා ඇත. එහි ලේබල A−E මගින් පහත දෑ දැක්වේ.</p><p>A – දෘඪ ඩිස්කය</p><p>B – ROM BIOS</p><p>C – ශ්‍රව්‍ය කෙවෙනිය (audio port) සඳහා සම්බන්ධකය</p><p>D – ජාල කෙවෙනිය (network port) සඳහා සම්බන්ධකය</p><p>E – USB කෙවෙනිය සඳහා සම්බන්ධකය</p><p>X, Y සහ Z ලේබල මගින් පිළිවෙළින් දැක්වෙන්නේ මොනවා ද?</p><div class="flex justify-center my-4"><img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fmotherboard-2024-q5.png?alt=media" alt="Motherboard Diagram"/></div>`,
            options: ["X – වීඩියෝ කෙවෙනිය සඳහා සම්බන්ධකය, Y – CPU, Z – මතකය (memory)", "X – වීඩියෝ කෙවෙනිය සඳහා සම්බන්ධකය, Y – මතකය, Z – CPU", "X – CPU, Y – මතකය, Z – වීඩියෝ කෙවෙනිය සඳහා සම්බන්ධකය", "X – CPU, Y – විඩියෝ කෙවෙනිය සඳහා සම්බන්ධකය, Z – මතකය", "X – මතකය, Y – වීඩියෝ කෙවෙනිය සඳහා සම්බන්ධකය, Z – CPU"],
            correctAnswer: 3,
            relatedNoteId: "note-2-2-0"
        },
        {
            id: "pq-2024-p1-6",
            questionNumber: 6,
            content: `<p>අලුත්වැඩියා කිරීමකින් පසුව මේස පරිගණකයක් දෘඪ ඩිස්කයෙන් ඉතා වේගයෙන් ආරම්භ (boot) වන බව පුද්ගලයෙක් නිරීක්ෂණය කරයි. අලුත්වැඩියාවේ දී පහත කවරක් සිදු කරන්නට ඇති ද?</p>`,
            options: ["RAM අඩු කර මෙහෙයුම් පද්ධතිය නැවත ස්ථාපනය කිරිම", "දෘඪ ඩිස්කය ආකෘතිකරණය (format) කිරීම පමණක්", "අලුත් CD ධාවකයක් පිහිටුවීම (install) පමණක්", "පරිගණකය තුළ ඇති කුඩා පංකාව (fan) ආදේශ කිරීම පමණක්", "දෘඪ ඩිස්කය වෙනුවට ඝන තත්ත්ව ධාවකයක් (Solid State Drive) ආදේශ කර මෙහෙයුම් පද්ධතිය නැවත ස්ථාපනය කිරීම"],
            correctAnswer: 5,
            relatedNoteId: "note-2-4-5"
        },
        {
            id: "pq-2024-p1-7",
            questionNumber: 7,
            content: `<p>දශමය 14.25₁₀ ට තුල්‍ය වන නිවැරදි ද්විමය සංඛ්‍යාව කුමක් ද?</p>`,
            options: ["1001.10₂", "1010.11₂", "1011.01₂", "1110.01₂", "1111.10₂"],
            correctAnswer: 4,
            relatedNoteId: "note-3-1-2"
        },
        {
            id: "pq-2024-p1-8",
            questionNumber: 8,
            content: `<p>අෂ්ඨමය 120₈ ට තුල්‍ය වන නිවැරදි දශමය සංඛ්‍යාව කුමක් ද?</p>`,
            options: ["10", "17", "80", "136", "640"],
            correctAnswer: 3,
            relatedNoteId: "note-3-1-2"
        },
        {
            id: "pq-2024-p1-9",
            questionNumber: 9,
            content: `<p>පහත කවරක් නිවැරදි වේ ද?</p><p>I : EB7₁₆= 1110 1011 0111₂</p><p>II : 84₁₀ = 1010100₂</p><p>III : 753₈ = 1001011₂</p>`,
            options: ["I පමණි", "I සහ II පමණි", "I සහ III පමණි", "II සහ III පමණි", "I, II සහ III යන සියල්ල ම"],
            correctAnswer: 2,
            relatedNoteId: "note-3-1-2"
        },
        {
            id: "pq-2024-p1-10",
            questionNumber: 10,
            content: `<p>පහත වගුවේ දෙවැනි සහ තුන්වැනි පේළිවල ඉංග්‍රීසි වචන දෙකක් සහ ASCII කේතයට අනුව ඒවායේ ද්විමය නිරූපණයන් ඇත. No! හි ද්විමය නිරූපණය හිස්ව තබා ඇත.</p>
            <table class="w-full text-center border my-2"><thead><tr class="bg-muted"><th>වචනය</th><th>ද්විමය නිරූපණය</th></tr></thead><tbody>
            <tr><td>no</td><td>01101110 01101111</td></tr>
            <tr><td>N!</td><td>01001110 00100001</td></tr>
            <tr><td>No!</td><td></td></tr></tbody></table>
            <p>හිස්තැනට සුදුසු ආදේශකය කුමක් ද?</p>`,
            options: ["0100001 1001110 1101111", "1001110 0100001 1101111", "1001110 1101111 0100001", "1101110 0100001 1101111", "1101110 1101111 0100001"],
            correctAnswer: 3,
            relatedNoteId: "note-3-2-1"
        },
        {
            id: "pq-2024-p1-11",
            questionNumber: 11,
            content: `<p>11001₂ + 10001₂ =</p>`,
            options: ["101010₂", "101011₂", "101100₂", "111001₂", "111010₂"],
            correctAnswer: 1,
            relatedNoteId: "note-3-3-1"
        },
        {
            id: "pq-2024-p1-12",
            questionNumber: 12,
            content: `<p>දී ඇති පරිපථයේ ප්‍රතිදානය (F), පහත කවරකින් ප්‍රකාශ වේ ද?</p><div class="flex justify-center my-4"><img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Flogic-gate-2024-q12.png?alt=media" alt="Logic Gate Diagram"/></div>`,
            options: ["(X+Y)Z", "(X+Y) + Z", "X(X+Y)Z", "XY+Z", "(XY)+Z"],
            correctAnswer: 5,
            relatedNoteId: "note-4-1-0"
        },
        {
            id: "pq-2024-p1-13",
            questionNumber: 13,
            content: `<p>ද්විත්ව ප්‍රතිලෝම (Double complement) සහ ඩි මෝර්ගන්ගේ (De Morgan’s) න්‍යායයන් x̄ + yz ට යෙදවූ විට පහත කවරක් ලැබේ ද?</p>`,
            options: ["xy + z̄", "x̄y + z̄", "x̄(ȳ+z̄)", "x(ȳz̄)", "x̄ȳ + z̄"],
            correctAnswer: 4,
            relatedNoteId: "note-4-2-0"
        },
        {
            id: "pq-2024-p1-14",
            questionNumber: 14,
            content: `<p>දී ඇති කානෝ සිතියම හරහා ලබාගත හැකි සරලතම බූලීය ප්‍රකාශය කුමක් ද?</p><div class="flex justify-center my-4"><img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fk-map-2024-q14.png?alt=media" alt="Karnaugh Map"/></div>`,
            options: ["y", "xz", "x̄z", "z̄", "y + x̄z"],
            correctAnswer: 3,
            relatedNoteId: "note-4-2-0"
        },
        {
            id: "pq-2024-p1-15",
            questionNumber: 15,
            content: `<p>ක්‍රියායන පාලන ඛණ්ඩය (PCB) සම්බන්ධයෙන් පහත කවරක් නිවැරදි වේ ද?</p><p>A – එය ක්‍රියායනයක (process) තොරතුරු කළමනාකරණය කිරීම සඳහා මෙහෙයුම් පද්ධතිය විසින් භාවිත කරනු ලබන දත්ත ව්‍යුහයකි.</p><p>B – එය ක්‍රමලේඛයක් සම්පාදනයේ (compilation) දී සෑදේ.</p><p>C – PCB දෙකක Program Counter අගයන් එක සමාන විය හැකි ය.</p>`,
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
            correctAnswer: 3,
            relatedNoteId: "note-5-3-0"
        },
        {
            id: "pq-2024-p1-16",
            questionNumber: 16,
            content: `<p>අමර බහු-පරිශීලක පරිගණකයක් පණගන්වයි. එය ආරම්භ වූ විට සාමා එම පරිගණකයට ටර්මිනලයකින් පුරාන (login) වී වෙබ් අතරික්සුවක් අරඹයි. මද වේලාවකට පසුව සාමා තම පයිතන් කේතයේ වැඩකටයුතු කිරිම සඳහා පාඨ සංස්කාරකයක් ද (text editor) අරඹයි. ඉන්පසු රාණි ද මෙම පරිගණකයට වෙනත් ටර්මිනලයකින් පුරන වී වෙබ් අතරික්සුවක් අරඹයි. එම පරිගණකයේ සකසනය මත ධාවනය වන්නන්ගේ නිවැරදි අනුපිළිවෙළක් විය හැක්කේ පහත කවරක් ද?</p>`,
            options: ["BIOS → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS -→ සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → ...", "BIOS → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → ...", "BIOS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමිගේ පාඨ සංස්කාරක ක්‍රියායනය → ...", "OS → BIOS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමිගේ පාඨ සංස්කාරක ක‍්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → ...", "OS → BIOS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමාගේ වෙබ් අතරික්සු ක‍්‍රියායනය →..."],
            correctAnswer: 1,
            relatedNoteId: "note-5-3-0"
        },
        {
            id: "pq-2024-p1-17",
            questionNumber: 17,
            content: `<p>ඩිස්කයක කට්ටියක් (block) බයිට 512 ක් වේ. බයිට 1959 ක විශාලත්වයකින් යුත් ගොනුවක් එම ඩිස්කයේ ආචය කළ විට, එම ගොනුවට වෙන් කරන ලද බයිට කොපමණ සංඛ්‍යාවක් අපතේ යනු ඇති ද?</p>`,
            options: ["89", "423", "512", "601", "1447"],
            correctAnswer: 1,
            relatedNoteId: "note-5-2-0"
        },
        {
            id: "pq-2024-p1-18",
            questionNumber: 18,
            content: `<p>පහත රූප දෙක සම්බන්ධයෙන් දී ඇති කවර වගන්ති (I, II, III) නිවැරදි ද? (සැ.යු. V – වෝල්ටීයතාව t - කාලය)</p><div class="flex justify-center my-4"><img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fanalog-digital-2024-q18.png?alt=media" alt="Analog and Digital Waves"/></div><p>I – A ප්‍රතිසම (analog) සංඥාවක් නිරූපණය කරයි.</p><p>II – B අංකිත (digital) සංඥාවක් නිරූපණය කරයි.</p><p>III – B යනු A හි සංඛ්‍යාංකනය (digitize) කළ ස්වරූපයයි.</p>`,
            options: ["I පමණි", "II පමණි", "III පමණි", "II සහ III පමණි", "I, II සහ III යන සියල්ල ම"],
            correctAnswer: 5,
            relatedNoteId: "note-6-3-0"
        },
        {
            id: "pq-2024-p1-19",
            questionNumber: 19,
            content: `<p>සමත්ව (parity) බිටු සම්බන්ධයෙන් පහත කවරක් නිවැරදි ද?</p>`,
            options: ["බිටු සමූහයක සමත්ව බිටුව, එම බිටු සමූහය සන්නිවේදනයෙන් පසුව හරිගැස්සවෙයි.", "බිටු සමූහයක සමත්ව බිටුව තෝරාගැනෙනුයේ එම සමූහයේ මුළු 1-බිටු ගණන ඉරට්ටේ හෝ ඔත්තේ හෝ වන පරිදි ය.", "සන්නිවේදනයක සම්ප්‍රේෂණ වේගය සමත්ව බිටු මගින් වැඩි කෙරේ.", "වැරදි නිවැරදි කිරීමට, සන්නිවේදනයකින් පසුව සමත්ව බිටු එකතු කෙරේ.", "දත්ත සම්ප්‍රේෂණයකට අවශ්‍ය ගුප්ත කේතනය (encryption) සමත්ව බිටු මගින් සැපයේ."],
            correctAnswer: 2,
            relatedNoteId: "note-6-3-0"
        },
        {
            id: "pq-2024-p1-20",
            questionNumber: 20,
            content: `<p>පොදු ස්විච දුරකථන ජාල (PSTN) මඟකින් ප්‍රතිසම (analog) සංඥාවක් ලද විට මොඩමයකින් කුමක් සිදු වේ ද?</p>`,
            options: ["වඩාත් පැහැදිලි ගුණය සඳහා එය සංඥාව විස්තාරණය (amplify) කරයි.", "ආචයනය (storage) සඳහා එය සංඥාව සම්පීඩනය (compress) කරයි.", "එය සංඥාව යළි අංකිත (digital) ස්වරූපයට විමුර්ඡනය (demodulate) කරයි.", "එය ආරක්ෂාව සඳහා සංඥාව ගුප්ත කේතනය (encrypt) කරයි.", "සම්ප්‍රේෂණය සඳහා එය සංඥාව තවදුරටත් මුර්ඡනය (modulate) කරයි."],
            correctAnswer: 3,
            relatedNoteId: "note-6-4-0"
        },
        {
            id: "pq-2024-p1-21",
            questionNumber: 21,
            content: `<p>ජාලයක ඇති ස්විචයක් වඩාත් හොඳින් විස්තර කරන්නේ පහත කුමන ප්‍රකාශයෙන් ද?</p>`,
            options: ["වඩාත් පැහැදිලි සම්ප්‍රේෂණය සඳහා එය දත්ත සංඥා විස්තාරණය (amplify) කරයි.", "එය සැමවිටම පිටතින් එන සියලු දත්ත ජාලයේ ඇති සෑම උපාංගයකටම විකාශය (broadcast) කරයි.", "වඩාත් කාර්යක්ෂම සම්ප්‍රේෂණය සඳහා එය දත්ත සම්පීඩනය (compress) කරයි.", "දත්ත අපේක්ෂිත උපාංගයට පමණක් එය දත්ත යොමු කරයි.", "අනාගත සැකසුම් (processing) සඳහා එය දත්ත ආචය (store) කරයි."],
            correctAnswer: 4,
            relatedNoteId: "note-6-7-0"
        },
        {
            id: "pq-2024-p1-22",
            questionNumber: 22,
            content: `<p>192.168.100.0/27 IP යොමු කාණ්ඩයේ භාවිතයට ගත හැකි සත්කාරක යොමු කොපමණ පවතී ද?</p>`,
            options: ["16", "30", "32", "62", "64"],
            correctAnswer: 2,
            relatedNoteId: "note-6-7-0"
        },
        {
            id: "pq-2024-p1-23",
            questionNumber: 23,
            content: `<p>සම්ප්‍රේෂණ පාලන නියමාවලියේ (TCP) ගුණාංග පහත ඒවායින් කවරක් ද?</p><p>A – සන්නිවේදනයක දෝෂ ඇත්නම් ඒවා හඳුනාගැනීම හා නිවැරදි කිරීම</p><p>B – දත්ත පැකට්ටුවක් ලැබුණු බව ලබන්නා (receiver) එවන්නාට (sender) දැන්විම</p><p>C – දත්ත පැකට්ටු පිළිවෙළින් ලැබෙන බවට සහතික වීම</p>`,
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
            correctAnswer: 5,
            relatedNoteId: "note-6-8-0"
        },
        {
            id: "pq-2024-p1-24",
            questionNumber: 24,
            content: `<p>නව පද්ධතියක් නිශ්චිත දිනයක දී සේවාලාභියාට මුදා හැරිය යුතු ය. අර්ධ මුදා හැරීම් (partial deliveries) නොතිබිය යුතු ය. තවද කේතනය (coding) ඇරඹීමට පෙර, පද්ධති නිර්මිතය (system architecture) හා සැලසුම (design) සම්පූර්ණයෙන් නියම කර තිබිය යුතු ය. මෙම පද්ධතිය සංවර්ධනයට සුදුසු ආකෘති පහත ඒවායින් මොනවා ද?</p><p>A – දියඇලි (waterfall)</p><p>B – සර්පිල (spiral)</p><p>C – සුචල්‍ය (agile)</p>`,
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
            correctAnswer: 1,
            relatedNoteId: "note-7-3-0"
        },
        {
            id: "pq-2024-p1-25",
            questionNumber: 25,
            content: `<p>මෘදුකාංග සංවර්ධන ව්‍යාපෘතියක ශක්‍යතා විශ්ලේෂණයේදී හඳුනාගැනුනේ මෘදුකාංගය සංවර්ධනය කිරීමට සංවර්ධන කණ්ඩායමට දැනුම සහ කුසලතා නොමැති බව ය. ශක්‍යතා අධ්‍යයනයේ කුමන සංරචකය එම කරුණ හඳුනාගන්නට ඇති ද?</p>`,
            options: ["ආර්ථික ශක්‍යතාව", "නීතිමය ශක්‍යතාව", "මෙහෙයුම් ශක්‍යතාව", "කාල (schedule) ශක්‍යතාව", "තාක්ෂණික ශක්‍යතාව"],
            correctAnswer: 5,
            relatedNoteId: "note-7-5-0"
        }
      ]
    }
  };
