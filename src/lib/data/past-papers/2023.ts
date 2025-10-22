import type { Paper } from "../../types";

export const paper2023: Paper = {
    id: "past-paper-2023",
    title: "2023 A/L ICT Paper I (2024)",
    year: 2023,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper I",
      instructions: "* Answer all the questions.\\n* Write your Index Number in the space provided in the answer sheet.\\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\\n* Use of calculators is not allowed.",
      questions: [
        {
          id: "pq-2023-p1-1",
          questionNumber: 1,
          content: "<p>පහත කවර ප්‍රකාශ නිවැරදි වේ ද?</p><p>A – වදන් සැකසුම් සහ පැතුරුම්පත් මෘදුකාංග, උපයෝගිතා (utility) මෘදුකාංග ප්‍රවර්ගයට අයත් වේ.</p><p>B – සම්පාදකයක් (compiler), ක්‍රමලේඛ පරිවර්තකයකට උදාහරණයකි.</p><p>C – හිමිකම් සහිත (proprietary) මෘදුකාංගයක් එහි බලපත්‍රය රහිතව භාවිත කිරීම නීති විරෝධී වේ.</p>",
          options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි"],
          correctAnswer: 5,
          relatedNoteId: "note-1-3-2",
        },
        {
          id: "pq-2023-p1-2",
          questionNumber: 2,
          content: "<p>ශිෂ්‍ය තොරතුරු පද්ධතියකට සිසුන්ගේ පෞද්ගලික තොරතුරු සහ ඔවුන්ගේ විභාග ලකුණු ආදානය කෙරේ. විෂයක ලකුණු පරාසය 0 සිට 100 තෙක් වේ. සිසුවකු අනිවාර්ය සහ වෛකල්පිත (තෝරාගත හැකි) විෂයන් එකතුවක් හදාරා අදාළ විභාගයන්ට පෙනී සිටිය යුතු ය. පහත කවරක් ඉහත පද්ධතියට සුදුසු දත්ත වලංගු කිරීම් (validations) වේද?</p><p>A – සිසුවකු පෙනී සිටි/නොසිටි සෑම විෂයකම ලකුණු සඳහා තථ්‍යතා පරීක්ෂාවක් (Presence Check)</p><p>B – ආදානය කළ විභාග ලකුණක් 0 සිට 100 තෙක් දැයි සෙවීමට පරාස පරීක්ෂාවක් (Range Check)</p><p>C – සිසුවාගේ දුරකථන අංකය සඳහා කළ ආදානයේ ඉලක්කම් පමණක් ඇති බව සහතික කිරීමට දත්ත වර්ගය පරීක්ෂාවක් (Data Type Check)</p>",
          options: ["A පමණි", "B පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි"],
          correctAnswer: 5,
          relatedNoteId: "note-1-2-4",
        },
        {
          id: "pq-2023-p1-3",
          questionNumber: 3,
          content: "<p>පාසල් පුස්තකාලයක දැනට පවතින ග්‍රන්ථ කළමනාකරණ පද්ධතිය පරිගණකයක්, මොනිටරයක්, යතුරු පුවරුවක් සහ මූසිකයක් යොදා ගෙන භාවිත වේ. පොත් බැහැරදීමට/ආපසු භාර ගැනීමට දැනට ගතවන කාලය අවම කිරීමට පාසල් කළමනාකාරීත්වයට අවශ්‍ය වේ. මෙම අවශ්‍යතාව සඳහා පහත කවරක් වඩාත් උචිත වේද?</p>",
          options: ["සංඛ්‍යාංකකයක් (digitizer) භාවිත කිරීම", "බාහිර (external) දෘඪ තැටියක් භාවිත කිරීම", "ස්පර්ශක (touch) තිරයක් භාවිත කිරීම", "චුම්භක තීරු (magnetic stripe) කියවනයක් භාවිත කිරීම", "තීරු කේත (bar code) තාක්ෂණය භාවිත කිරීම"],
          correctAnswer: 5,
          relatedNoteId: "note-1-3-1"
        },
        {
            id: "pq-2023-p1-4",
            questionNumber: 4,
            content: "<p>මුද්‍රක තුනක අභ්‍යන්තර ක්‍රියාවලි පහත වාක්‍ය ඛණ්ඩ මගින් ලැයිස්තුගත කර දැක්වේ.</p><p>A – චලනය වන මුද්‍රණ හිසක් මගින් තීන්ත ආලේපිත පටියක් මුද්‍රණ කඩදාසියේ වැද්දවීම</p><p>B – සිලින්ඩරයක මුද්‍රණය වන දෙයට ටෝනර ආකර්ෂණය වී ඒවා පසුව කඩදාසියට මාරු වීම</p><p>C – තුඩු (nozzles) මගින් කඩදාසියට තීන්ත ඉසීම</p><p>ඉහත වාක්‍ය ඛණ්ඩ සමග තිත් න්‍යාස (dot matrix), තීන්ත විදුම් (inkjet) සහ ලේසර් මුද්‍රක නිවැරදිව ගළපා ඇත්තේ පහත කවරක ද?</p>",
            options: ["A – තිත් න්‍යාස, B – ලේසර්, C – තීන්ත විදුම්", "A – තිත් න්‍යාස, B – තීන්ත විදුම්, C – ලේසර්", "A – තීන්ත විදුම්, B – තිත් න්‍යාස, C – ලේසර්", "A – ලේසර්, B – තිත් න්‍යාස, C – තීන්ත විදුම්", "A – ලේසර්, B – තීන්ත විදුම්, C – තිත් න්‍යාස"],
            correctAnswer: 1,
            relatedNoteId: "note-1-3-1"
        },
        {
            id: "pq-2023-p1-5",
            questionNumber: 5,
            content: "<p>මධ්‍ය සැකසුම් ඒකකයට (CPU) වෙනත් උපදෙස් (instructions) සමූහයක් ක්‍රියාත්මක කිරීම සඳහා පහත කවරක් හේතු වේද?</p><p>A - සන්ධර්භ ස්විචයක් (context switch)</p><p>B - අතුරුබිඳුමක් (an interrupt)</p><p>C - පරිශීලකයා පරිගණකයේ ක්‍රියාවිරහිත කිරීමේ විකල්පය (shutdown) ක්‍රියාත්මක කිරීමක්</p>",
            options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "A, B සහ C යන සියල්ලම"],
            correctAnswer: 4,
            relatedNoteId: "note-5-3-0"
        },
        {
            id: "pq-2023-p1-6",
            questionNumber: 6,
            content: "<p>ක්‍රමලේඛයක් වේගයෙන්ම ක්‍රියාත්මක වන්නේ එයට අවශ්‍ය දත්ත,</p>",
            options: ["දෘඪ තැටියේ තිබෙන විට ය.", "L1 නිහිත (cache) මතකයේ තිබෙන විට ය.", "L2 නිහිත මතකයේ තිබෙන විට ය.", "චුම්භක පටියේ (magnetic tape) තිබෙන විට ය.", "ප්‍රධාන මතකයේ (main memory) තිබෙන විට ය."],
            correctAnswer: 2,
            relatedNoteId: "note-2-4-0"
        },
        {
            id: "pq-2023-p1-7",
            questionNumber: 7,
            content: "<p>දශමය 13.125₁₀ ට තුල්‍ය වන නිවැරදි ද්විමය සංඛ්‍යාව කුමක් ද?</p>",
            options: ["1100.001₂", "1100.100₂", "1101.001₂", "1101.100₂", "1101.101₂"],
            correctAnswer: 3,
            relatedNoteId: "note-3-1-2"
        },
        {
            id: "pq-2023-p1-8",
            questionNumber: 8,
            content: "<p>පහත කවරක් අෂ්ඨමය 674₈ ට තුල්‍ය වේද?</p><p>A - 110 111 100₂</p><p>B - 444₁₀</p><p>C - 1BC₁₆</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ලම"],
            correctAnswer: 5,
            relatedNoteId: "note-3-1-2"
        },
        {
            id: "pq-2023-p1-9",
            questionNumber: 9,
            content: "<p>උපදෙසක යොමුව (address) ෂඩ්රශමය 5A1₁₆ ලෙස දැක්විණි. එම යොමුව දශමය ආකාරයට කුමක් වේද?</p>",
            options: ["41", "1441", "1457", "2641", "23056"],
            correctAnswer: 2,
            relatedNoteId: "note-3-1-2"
        },
        {
            id: "pq-2023-p1-10",
            questionNumber: 10,
            content: "<p>ඉඩ (space) සහ පේළි යැවුම් (line break) ද සමග ලේඛනයක් අනුලක්ෂණ 2048 කින් සමන්විත වේ. සමතා (parity) බිටු ද භාවිත කරමින් මෙම ලේඛනය ASCII වලින් ආකේතනය කිරීමට බිටු කොපමණ අවශ්‍ය වේද?</p>",
            options: ["2048", "2048 × 2", "2048 × 7", "2048 × 8", "2048/8"],
            correctAnswer: 4,
            relatedNoteId: "note-3-2-1"
        },
        {
            id: "pq-2023-p1-11",
            questionNumber: 11,
            content: "<p>බිටු 8 භාවිතයෙන් දශමය −49₁₀ හි නිවැරදි 2 හි අනුපූරක ද්විමය (2’s complement) නියෝජනය කුමක් ද?</p>",
            options: ["00110001", "01100010", "10011110", "11001111", "11100010"],
            correctAnswer: 4,
            relatedNoteId: "note-3-1-3"
        },
        {
            id: "pq-2023-p1-12",
            questionNumber: 12,
            content: `<p>ආදාන දෙකක් සහිත තාර්කික ද්වාරයක් X මගින් දැක්වෙන පහත තර්කන පරිපථය සලකන්න.</p><p>[DIAGRAM:2024-p1-q12]</p><p>A = 0 සහ B = 1 වන විට C ප්‍රතිදානය 0 වීමට X පහත කවරක් විය යුතු ද?</p><p>I – NAND ද්වාරයක්</p><p>II – NOR ද්වාරයක්</p><p>III – XOR ද්වාරයක්</p>`,
            options: ["I පමණි", "I සහ II පමණි", "I සහ III පමණි", "II සහ III පමණි", "I, II සහ III යන සියල්ලම"],
            correctAnswer: 2,
            relatedNoteId: "note-4-1-0"
        },
        {
            id: "pq-2023-p1-13",
            questionNumber: 13,
            content: "<p>X(X+Y) බූලීය ප්‍රකාශයේ සරල ආකාරය පහත කුමක්ද?</p>",
            options: ["X", "Y", "XY", "X̅Y", "X+Y"],
            correctAnswer: 1,
            relatedNoteId: "note-4-2-0"
        },
        {
            id: "pq-2023-p1-14",
            questionNumber: 14,
            content: "<p>දී ඇති කානෝ සිතියම හරහා ලබාගත හැකි සරලතම බූලීය ප්‍රකාශය කුමක් ද?</p><p>[DIAGRAM:2024-p1-q14]</p>",
            options: ["y", "xz", "x̄z", "z̄", "y + x̄z"],
            correctAnswer: 3,
            relatedNoteId: "note-4-2-0"
        },
        {
            id: "pq-2023-p1-15",
            questionNumber: 15,
            content: "<p>ක්‍රියායන පාලන ඛණ්ඩය (PCB) සම්බන්ධයෙන් පහත කවරක් නිවැරදි වේ ද?</p><p>A – එය ක්‍රියායනයක (process) තොරතුරු කළමනාකරණය කිරීම සඳහා මෙහෙයුම් පද්ධතිය විසින් භාවිත කරනු ලබන දත්ත ව්‍යුහයකි.</p><p>B – එය ක්‍රමලේඛයක් සම්පාදනයේ (compilation) දී සෑදේ.</p><p>C – PCB දෙකක Program Counter අගයන් එක සමාන විය හැකි ය.</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
            correctAnswer: 3,
            relatedNoteId: "note-5-3-0"
        },
        {
            id: "pq-2023-p1-16",
            questionNumber: 16,
            content: "<p>අමර බහු-පරිශීලක පරිගණකයක් පණගන්වයි. එය ආරම්භ වූ විට සාමා එම පරිගණකයට ටර්මිනලයකින් පුරාන (login) වී වෙබ් අතරික්සුවක් අරඹයි. මද වේලාවකට පසුව සාමා තම පයිතන් කේතයේ වැඩකටයුතු කිරිම සඳහා පාඨ සංස්කාරකයක් ද (text editor) අරඹයි. ඉන්පසු රාණි ද මෙම පරිගණකයට වෙනත් ටර්මිනලයකින් පුරන වී වෙබ් අතරික්සුවක් අරඹයි. එම පරිගණකයේ සකසනය මත ධාවනය වන්නන්ගේ නිවැරදි අනුපිළිවෙළක් විය හැක්කේ පහත කවරක් ද?</p>",
            options: ["BIOS → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS -→ සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → ...", "BIOS → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → ...", "BIOS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමිගේ පාඨ සංස්කාරක ක්‍රියායනය → ...", "OS → BIOS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමිගේ පාඨ සංස්කාරක ක‍්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → ...", "OS → BIOS → සාමාගේ වෙබ් අතරික්සු ක්‍රියායනය → සාමගේ පාඨ සංස්කාරක ක්‍රියායනය → OS → රාණිගේ වෙබ් අතරික්සු ක්‍රියායනය → OS → සාමාගේ වෙබ් අතරික්සු ක‍්‍රියායනය →..."],
            correctAnswer: 1,
            relatedNoteId: "note-5-3-0"
        },
        {
            id: "pq-2023-p1-17",
            questionNumber: 17,
            content: "<p>ඩිස්කයක කට්ටියක් (block) බයිට 512 ක් වේ. බයිට 1959 ක විශාලත්වයකින් යුත් ගොනුවක් එම ඩිස්කයේ ආචය කළ විට, එම ගොනුවට වෙන් කරන ලද බයිට කොපමණ සංඛ්‍යාවක් අපතේ යනු ඇති ද?</p>",
            options: ["89", "423", "512", "601", "1447"],
            correctAnswer: 1,
            relatedNoteId: "note-5-2-0"
        },
        {
            id: "pq-2023-p1-18",
            questionNumber: 18,
            content: `<p>පහත රූප දෙක සම්බන්ධයෙන් දී ඇති කවර වගන්ති (I, II, III) නිවැරදි ද? (සැ.යු. V – වෝල්ටීයතාව t - කාලය)</p><p>[DIAGRAM:2024-p1-q18]</p><p>I – A ප්‍රතිසම (analog) සංඥාවක් නිරූපණය කරයි.</p><p>II – B අංකිත (digital) සංඥාවක් නිරූපණය කරයි.</p><p>III – B යනු A හි සංඛ්‍යාංකනය (digitize) කළ ස්වරූපයයි.</p>`,
            options: ["I පමණි", "II පමණි", "III පමණි", "II සහ III පමණි", "I, II සහ III යන සියල්ල ම"],
            correctAnswer: 5,
            relatedNoteId: "note-6-3-0"
        },
        {
            id: "pq-2023-p1-19",
            questionNumber: 19,
            content: "<p>සමත්ව (parity) බිටු සම්බන්ධයෙන් පහත කවරක් නිවැරදි ද?</p>",
            options: ["බිටු සමූහයක සමත්ව බිටුව, එම බිටු සමූහය සන්නිවේදනයෙන් පසුව හරිගැස්සවෙයි.", "බිටු සමූහයක සමත්ව බිටුව තෝරාගැනෙනුයේ එම සමූහයේ මුළු 1-බිටු ගණන ඉරට්ටේ හෝ ඔත්තේ හෝ වන පරිදි ය.", "සන්නිවේදනයක සම්ප්‍රේෂණ වේගය සමත්ව බිටු මගින් වැඩි කෙරේ.", "වැරදි නිවැරදි කිරීමට, සන්නිවේදනයකින් පසුව සමත්ව බිටු එකතු කෙරේ.", "දත්ත සම්ප්‍රේෂණයකට අවශ්‍ය ගුප්ත කේතනය (encryption) සමත්ව බිටු මගින් සැපයේ."],
            correctAnswer: 2,
            relatedNoteId: "note-6-3-0"
        },
        {
            id: "pq-2023-p1-20",
            questionNumber: 20,
            content: "<p>පොදු ස්විච දුරකථන ජාල (PSTN) මඟකින් ප්‍රතිසම (analog) සංඥාවක් ලද විට මොඩමයකින් කුමක් සිදු වේ ද?</p>",
            options: ["වඩාත් පැහැදිලි ගුණය සඳහා එය සංඥාව විස්තාරණය (amplify) කරයි.", "ආචයනය (storage) සඳහා එය සංඥාව සම්පීඩනය (compress) කරයි.", "එය සංඥාව යළි අංකිත (digital) ස්වරූපයට විමුර්ඡනය (demodulate) කරයි.", "එය ආරක්ෂාව සඳහා සංඥාව ගුප්ත කේතනය (encrypt) කරයි.", "සම්ප්‍රේෂණය සඳහා එය සංඥාව තවදුරටත් මුර්ඡනය (modulate) කරයි."],
            correctAnswer: 3,
            relatedNoteId: "note-6-4-0"
        },
        {
            id: "pq-2023-p1-21",
            questionNumber: 21,
            content: "<p>ජාලයක ඇති ස්විචයක් වඩාත් හොඳින් විස්තර කරන්නේ පහත කුමන ප්‍රකාශයෙන් ද?</p>",
            options: ["වඩාත් පැහැදිලි සම්ප්‍රේෂණය සඳහා එය දත්ත සංඥා විස්තාරණය (amplify) කරයි.", "එය සැමවිටම පිටතින් එන සියලු දත්ත ජාලයේ ඇති සෑම උපාංගයකටම විකාශය (broadcast) කරයි.", "වඩාත් කාර්යක්ෂම සම්ප්‍රේෂණය සඳහා එය දත්ත සම්පීඩනය (compress) කරයි.", "දත්ත අපේක්ෂිත උපාංගයට පමණක් එය දත්ත යොමු කරයි.", "අනාගත සැකසුම් (processing) සඳහා එය දත්ත ආචය (store) කරයි."],
            correctAnswer: 4,
            relatedNoteId: "note-6-7-0"
        },
        {
            id: "pq-2023-p1-22",
            questionNumber: 22,
            content: "<p>192.168.100.0/27 IP යොමු කාණ්ඩයේ භාවිතයට ගත හැකි සත්කාරක යොමු කොපමණ පවතී ද?</p>",
            options: ["16", "30", "32", "62", "64"],
            correctAnswer: 2,
            relatedNoteId: "note-6-7-0"
        },
        {
            id: "pq-2023-p1-23",
            questionNumber: 23,
            content: "<p>සම්ප්‍රේෂණ පාලන නියමාවලියේ (TCP) ගුණාංග පහත ඒවායින් කවරක් ද?</p><p>A – සන්නිවේදනයක දෝෂ ඇත්නම් ඒවා හඳුනාගැනීම හා නිවැරදි කිරීම</p><p>B – දත්ත පැකට්ටුවක් ලැබුණු බව ලබන්නා (receiver) එවන්නාට (sender) දැන්විම</p><p>C – දත්ත පැකට්ටු පිළිවෙළින් ලැබෙන බවට සහතික වීම</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
            correctAnswer: 5,
            relatedNoteId: "note-6-8-0"
        },
        {
            id: "pq-2023-p1-24",
            questionNumber: 24,
            content: "<p>නව පද්ධතියක් නිශ්චිත දිනයක දී සේවාලාභියාට මුදා හැරිය යුතු ය. අර්ධ මුදා හැරීම් (partial deliveries) නොතිබිය යුතු ය. තවද කේතනය (coding) ඇරඹීමට පෙර, පද්ධති නිර්මිතය (system architecture) හා සැලසුම (design) සම්පූර්ණයෙන් නියම කර තිබිය යුතු ය. මෙම පද්ධතිය සංවර්ධනයට සුදුසු ආකෘති පහත ඒවායින් මොනවා ද?</p><p>A – දියඇලි (waterfall)</p><p>B – සර්පිල (spiral)</p><p>C – සුචල්‍ය (agile)</p>",
            options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ල ම"],
            correctAnswer: 1,
            relatedNoteId: "note-7-3-0"
        },
        {
            id: "pq-2023-p1-25",
            questionNumber: 25,
            content: "<p>මෘදුකාංග සංවර්ධන ව්‍යාපෘතියක ශක්‍යතා විශ්ලේෂණයේදී හඳුනාගැනුනේ මෘදුකාංගය සංවර්ධනය කිරීමට සංවර්ධන කණ්ඩායමට දැනුම සහ කුසලතා නොමැති බව ය. ශක්‍යතා අධ්‍යයනයේ කුමන සංරචකය එම කරුණ හඳුනාගන්නට ඇති ද?</p>",
            options: ["ආර්ථික ශක්‍යතාව", "නීතිමය ශක්‍යතාව", "මෙහෙයුම් ශක්‍යතාව", "කාල (schedule) ශක්‍යතාව", "තාක්ෂණික ශක්‍යතාව"],
            correctAnswer: 5,
            relatedNoteId: "note-7-5-0"
        },
        {
          id: "pq-2023-p1-26",
          questionNumber: 26,
          content: "<p>යෙදුමක සංවර්ධකයින් විසින් එය ස්ථාපනය කිරීමට බලාපොරොත්තුවන දෘඪාංග, මෘදුකාංග සහ ජාල වින්‍යාස පරිසරයට වඩාත් සමීප පරිසරයක සිදු කරන පරීක්ෂාව පහත කවරක් ද?</p>",
          options: ["ප්‍රතිග්‍රහණ (acceptance) පරීක්ෂාව", "ඒකාබද්ධ (integration) පරීක්ෂාව", "සමාන්තර පරීක්ෂාව", "පද්ධති (system) පරීක්ෂාව", "ඒකක (unit) පරීක්ෂාව"],
          correctAnswer: 4,
          relatedNoteId: "note-7-8-0"
      },
      {
          id: "pq-2023-p1-27",
          questionNumber: 27,
          content: "<p>තම භාවිතය සඳහා මෘදුකාංග යෙදුමක් සංවර්ධනය කිරීමට සමාගමක් සලකා බලයි. අභ්‍යන්තර ක්‍රියාවලි සුසංවිධිත කිරීම, සහයෝගීතාව වැඩිදියුණු කිරීම සහ ඵලදායීතාව වැඩි දියුණු කිරීම එම යෙදුමෙන් බලාපොරොත්තු වේ. එහෙත් ශක්‍යතා විශ්ලේෂණයේදී හඳුනාගැනුණේ දැනට පවතින ක්‍රියාවලිවලට හුරු වී ඇති සේවකයන්ගේ ප්‍රතිරෝධයක් නව මෘදුකාංගයට ඇති විය හැකි බව ය. ශක්‍යතා අධ්‍යයනයේ කුමන සංරචකය එම තොරතුර ලබා ගැනීමට ඉවහල් වී ඇති ද?</p>",
          options: ["ආර්ථික ශක්‍යතාව", "නීතිමය ශක්‍යතාව", "මෙහෙයුම් ශක්‍යතාව", "කාල (schedule) ශක්‍යතාව", "තාක්ෂණික ශක්‍යතාව"],
          correctAnswer: 3,
          relatedNoteId: "note-7-5-0"
      },
      {
          id: "pq-2023-p1-28",
          questionNumber: 28,
          content: "<p>පුස්තකාල කළමනාකරණ පද්ධතියකට අදාළ පහත දත්ත ගැලීම් සටහනේ (P) සිට (S) තෙක් ලේබල සඳහා සුදුසු ආදේශක සහිත වරණය තෝරන්න.</p><p>[DIAGRAM:2023-p1-q28]</p>",
          options: ["(P) – මූලපදය (keyword), (Q) – සාමාජික අංකය, (R) – පොත් විස්තර, (S) – පොත් විස්තර", "(P) – මූලපදය, (Q) – මූලපදය, (R) – පොත් විස්තර, (S) – සාමාජික අංකය", "(P) – මූලපදය, (Q) – මූලපදය, (R) – පොත් විස්තර, (S) – මූලපදය", "(P) – සාමාජික අංකය, (Q) – මූලපදය, (R) – සාමාජික අංකය, (S) – සාමාජික අංකය", "(P) – සාමාජික අංකය, (Q) – සාමාජික අංකය, (R) – පොත් විස්තර, (S) – පොත් විස්තර"],
          correctAnswer: 2,
          relatedNoteId: "note-7-6-0"
      },
      {
          id: "pq-2023-p1-29",
          questionNumber: 29,
          content: "<p>මෘදුකාංග ගොඩනැගීමට අදාළ දියඇලි (waterfall) ආකෘතිය සම්බන්ධයෙන් අසත්‍ය වන්නේ පහත කවරක් ද?</p>",
          options: ["සංවර්ධකයන්ට ව්‍යාපෘතිය පුරාවටම අවශ්‍යතා එකතු කිරීමටත්, ක්‍රියාත්මක කිරීමටත් එය ඉඩ දෙයි.", "එය පුනරාවර්තී (iterative) ආකෘතියක් නොවේ.", "මනාව නිර්ණය කරන ලද අවශ්‍යතා සහිත මෘදුකාංග සඳහා එය සුදුසු වේ.", "ව්‍යාපෘතියක් සඳහා අවශ්‍ය සම්පත් ඇස්තමේන්තු කිරීම පහසු ය.", "ව්‍යාපෘතියේ අවසන් අවධි වන තෙක්, වැඩකරන නිෂ්පාදිතයක් (working product) ලබාගත නොහැක."],
          correctAnswer: 1,
          relatedNoteId: "note-7-3-0"
      },
      {
          id: "pq-2023-p1-30",
          questionNumber: 30,
          content: "<p>රජයේ ආයතනයක්, දිවයින පුරා ක්‍රියාත්මක කිරීම සඳහා වාණිජ පෙර නිමි පැකේජයක් (COTS) තෝරාගැනීමේදී, අවශ්‍ය විශේෂාංගවලට (features) අමතරව පහත කවරක් සැලකිය යුතු ද?</p><p>A – ස්ථාපනය (deploy) කිරීම, නඩත්තු කිරීම, උශ්‍රේණි (upgrade) කිරීම සහ විකරණය (modify) කිරීම සඳහා වන වියදම</p><p>B – දැනට පවතින පද්ධති සමග ඒකාබද්ධ (integrate) කිරීමේ පහසුව</p><p>C – විකුණුම්කරුගේ, මිලදීගැනීමෙන් පසු සේවය</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ලම"],
          correctAnswer: 5,
          relatedNoteId: "note-7-9-0"
      },
      {
          id: "pq-2023-p1-31",
          questionNumber: 31,
          content: `<p>පහත A සිට D තෙක් නම් කර ඇති භූතාර්ථ උපලක්ෂණ (attributes) 1 සිට 4 තෙක් නම් කර ඇති විස්තර සමග ගළපන්න.</p>
          <table class="w-full">
          <tr><td class="w-1/2"><b>භූතාර්ථ උපලක්ෂණය</b><br>A සංයුක්ත (composite) උපලක්ෂණය<br>B සරල (simple) උපලක්ෂණය<br>C බහුඅගය (multivalued) උපලක්ෂණය<br>D ව්‍යුත්පන්න කළ (derived) උපලක්ෂණය</td>
          <td class="w-1/2"><b>විස්තරය</b><br>1 කුඩා සංරචකවලට බෙදිය නොහැකි උපලක්ෂණයකි<br>2 සංරචක කොටස්වලට බෙදිය හැකි උපලක්ෂණයකි<br>3 අදාළ උපලක්ෂණවල අගයන්ගෙන් තම අගය ගණනය කළ හැකි උපලක්ෂණයකි<br>4 අගයන් කිහිපයක් තිබිය හැකි උපලක්ෂණයකි</td></tr>
          </table>`,
          options: ["A-2, B-1, C-3, D-4", "A-2, B-1, C-4, D-3", "A-3, B-4, C-2, D-1", "A-4, B-2, C-3, D-1", "A-4, B-3, C-1, D-2"],
          correctAnswer: 2,
          relatedNoteId: "note-8-2-0"
      },
      {
          id: "pq-2023-p1-32",
          questionNumber: 32,
          content: `<p>පහත Employee වගුව සලකන්න.</p>
          <table class="w-full text-center"><thead><tr><th>Employee_ID</th><th>Employee_Name</th><th>Salary</th></tr></thead><tbody><tr><td>1001</td><td>John</td><td>60000</td></tr><tr><td>1002</td><td>Hari</td><td>55000</td></tr><tr><td>1003</td><td>Mahas</td><td>70000</td></tr><tr><td>1004</td><td>Sarath</td><td>65000</td></tr><tr><td>1005</td><td>Rajah</td><td>75000</td></tr></tbody></table>
          <p>ඉහත Employee වගුව මත පහත SQL විමසුම ක්‍රියාත්මක කළ විට ප්‍රතිදානය කුමක් වේ ද?</p><pre><code>SELECT COUNT(*) FROM Employee WHERE Salary > ANY (SELECT Salary FROM Employee);</code></pre>`,
          options: ["3", "4", "5", "6", "10"],
          correctAnswer: 2,
          relatedNoteId: "note-8-6-0"
      },
      {
          id: "pq-2023-p1-33",
          questionNumber: 33,
          content: `<p>LENDING සහ STUDENT නම් වූ දත්ත සමුදා වගු දෙකක් සෑදීමට අදාළව දී ඇති SQL වගන්ති සලකන්න.</p>
          <pre><code>CREATE TABLE LENDING (BOOK_NUMBER VARCHAR(10) NOTNULL, BOOK_NAME VARCHAR(20) NOTNULL, AUTHOR VARCHAR(25) NOTNULL, DESCRIPTION VARCHAR(75) NOTNULL, ISSUED_DATE DATE, STUDENT_ID CHAR(5) NOTNULL, PRIMARY KEY(BOOK_NUMBER));</code></pre>
          <pre><code>CREATE TABLE STUDENT (STUDENT_ID CHAR(5) NOTNULL, NAME VARCHAR(25) NOTNULL, BIRTHDAY DATE NOTNULL, ADDRESS VARCHAR(25) NOTNULL, PROVINCE CHAR(10), PRIMARY KEY(STUDENT_ID));</code></pre>
          <p>පහත කවර වගන්ති නිවැරදි වේ ද?</p><p>A – STUDENT_ID යන්න LENDING වගුවේ ආගන්තුක (foreign) යතුරකි.</p><p>B – වගු දෙකෙහිම DATE දත්ත වර්ගයේ ක්ෂේත්‍රවලට දත්ත ආදානය කිරීම අනිවාර්ය වේ.</p><p>C – STUDENT_ID හි ඉංග්‍රීසි අක්ෂර පහක් පමණක් පැවතිය හැකි ය.</p>`,
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ලම"],
          correctAnswer: 3,
          relatedNoteId: "note-8-6-0"
      },
      {
          id: "pq-2023-p1-34",
          questionNumber: 34,
          content: "<p>රූපයේ Employee භූතාර්ථය දත්ත සමුදායක නිරූපණය කිරීමේදී පහත කවරක් ඇතුළත් නොකළ යුතු ද?</p><p>[DIAGRAM:2023-p1-q34]</p>",
          options: ["Date_of_Birth", "Designation", "Employee_Name", "Employee_Number", "Qualifications"],
          correctAnswer: 1, 
          relatedNoteId: "note-8-2-0"
      },
      {
          id: "pq-2023-p1-35",
          questionNumber: 35,
          content: "<p>පහත ER රූපසටහන, සම්බන්ධක ආකෘතියට (relational model) නිවැරදිව අනුරූපණය (map) කළ විට දී ලැයිස්තුගත කර ඇති කවර සම්බන්ධතා ලැබේ ද?</p><p>[DIAGRAM:2023-p1-q35]</p><p>A – Lecturer(NIC, LecturerName, DOB, Address)</p><p>B – Lecturer(NIC, LecturerName, DOB, Address, CourseId)</p><p>C – Teaches(NIC, CourseId, Hours)</p><p>D – Course(CourseId, CourseName, Hours, NIC)</p>",
          options: ["A සහ B පමණි", "A සහ C පමණි", "A සහ D පමණි", "B සහ C පමණි", "A, C සහ D පමණි"],
          correctAnswer: 3,
          relatedNoteId: "note-8-4-0"
      },
      {
          id: "pq-2023-p1-36",
          questionNumber: 36,
          content: "<p>පහත ER රූපසටහන් සංරචක සහ සම්බන්ධක (relational) ආකෘතිය අතර නිවැරදි ගැළපීම කුමක්ද?</p>",
          options: ["භූතාර්ථය → ක්ෂේත්‍රය (field), උපලක්ෂණය (attribute) → වගුව (table), අනන්‍ය (unique) උපලක්ෂණය → ප්‍රාථමික යතුර, බහුඅගය උපලක්ෂණය (multivalued attribute) → වගුව", "භූතාර්ථය → වගුව, උපලක්ෂණය → ක්ෂේත්‍රය, අනන්‍ය උපලක්ෂණය → ප්‍රාථමික යතුර, බහුඅගය උපලක්ෂණය → වගුව", "භූතාර්ථය → වගුව, උපලක්ෂණය → ක්ෂේත්‍රය, අනන්‍ය උපලක්ෂණය → වගුව, බහුඅගය උපලක්ෂණය → ප්‍රාථමික යතුර", "භූතාර්ථය → වගුව, උපලක්ෂණය → ප්‍රාථමික යතුර, අනන්‍ය උපලක්ෂණය → ප්‍රාථමික යතුර, බහුඅගය උපලක්ෂණය → වගුව", "භූතාර්ථය → වගුව, උපලක්ෂණය → වගුව, අනන්‍ය උපලක්ෂණය → ප්‍රාථමික යතුර, බහුඅගය උපලක්ෂණය → ප්‍රාථමික යතුර"],
          correctAnswer: 2,
          relatedNoteId: "note-8-4-0"
      },
      {
          id: "pq-2023-p1-37",
          questionNumber: 37,
          content: "<p>Questions 37 and 38 are based on the following relations:<br/>adviser (adId, adName, adGender, adNIC, adPhone)<br/>farmer (farmerId, farmerName, farmerAddress, farmerPhone)<br/>task (taskId, taskName, farmerId, startDate, endDate)<br/>advises (adId, taskId, startDate, endDate)<br/>පහත කවර ප්‍රකාශ නිවැරදි වේ ද?</p><p>A – එක් ගොවියෙකුට කාර්ය කිහිපයක් තිබිය හැකි ය.</p><p>B – එක් උපදේශකයෙකුට කාර්ය කිහිපයකට උපදෙස් දිය හැකි ය.</p><p>C – එක් කාර්යක් සඳහා ගොවියෙකුට උපදේශකයන් කිහිපදෙනෙකු සිටිය හැකි ය.</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ලම"],
          correctAnswer: 2,
          relatedNoteId: "note-8-3-0"
      },
      {
          id: "pq-2023-p1-38",
          questionNumber: 38,
          content: "<p>දී ඇති සම්බන්ධතා පිළිබඳව පහත කවර ප්‍රකාශ නිවැරදි ද?</p><p>A – සියලු සම්බන්ධතා තෙවැනි ප්‍රමත අවස්ථාවේ (normal form) පවතී.</p><p>B – task සම්බන්ධතාවයෙහි ඇති startDate උපලක්ෂණය ව්‍යුත්පන්න කළ (derived) උපලක්ෂණයකි.</p><p>C – adviser සම්බන්ධතාවයෙහි ඇති adNIC යන්න අපේක්ෂක (candidate) යතුරකි.</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ලම"],
          correctAnswer: 3,
          relatedNoteId: "note-8-7-0"
      },
      {
          id: "pq-2023-p1-39",
          questionNumber: 39,
          content: `<p>a = 10, b = 4, සහ c = 7 වන විට පහත පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේද?</p><pre><code>ans = a*b+c//(a-b)
print (ans)</code></pre>`,
          options: ["3", "5", "7", "9", "11"],
          correctAnswer: 1, 
          relatedNoteId: "note-9-7-0"
      },
      {
          id: "pq-2023-p1-40",
          questionNumber: 40,
          content: `<p>පහත පයිතන් කේතය ක්‍රියාත්මක කළ පසු 'result' විචල්‍යයේ අගය කුමක් වේද?</p><pre><code>def func1(a,b):
  return a+b
def func2(a,b):
  return a*b
result = func1(3,func2(2,4))</code></pre>`,
          options: ["11", "12", "14", "15", "20"],
          correctAnswer: 1,
          relatedNoteId: "note-9-9-0"
      },
      {
          id: "pq-2023-p1-41",
          questionNumber: 41,
          content: `<p>පහත පයිතන් කේතය ක්‍රියාත්මක කළ විට ප්‍රතිදානය කුමක් වේද?</p><pre><code>def modify_string(input_string):
  input_string += " World"
text = "Hello"
modify_string(text)
print(text)</code></pre>`,
          options: ["Hello", "Hello Hello", "Hello World", "World", "World Hello"],
          correctAnswer: 1,
          relatedNoteId: "note-9-9-0"
      },
      {
          id: "pq-2023-p1-42",
          questionNumber: 42,
          content: `<p>පහත පයිතන් කේතය ක්‍රියාත්මක කළ විට ප්‍රතිදානය කුමක් වේද?</p><pre><code>original_list=[1,2,3,4,5]
new_list=original_list.copy()
new_list.clear()
original_list.append(6)
print(original_list)
print(new_list)</code></pre>`,
          options: ["[1, 2, 3, 4, 5, 6]\n[]", "[1, 2, 3, 4, 5]\n[]", "[]\n[1, 2, 3, 4, 5, 6]", "[]\n[1, 2, 3, 4, 5]", "[]\n[]"],
          correctAnswer: 1,
          relatedNoteId: "note-9-10-0"
      },
      {
          id: "pq-2023-p1-43",
          questionNumber: 43,
          content: `<p>පහත ක්‍රමලේඛය, ‘*’ කොපමණ ප්‍රමාණයක් ප්‍රතිදානය කරයි ද?</p><pre><code>i=7
while i>0:
  i-=3
  print('*')
  if i<=2:
    break
  else:
    print('*')</code></pre>`,
          options: ["1", "3", "5", "7", "9"],
          correctAnswer: 2,
          relatedNoteId: "note-9-8-7"
      },
      {
          id: "pq-2023-p1-44",
          questionNumber: 44,
          content: "<p>අනන්‍ය යතුරු සහිත යතුරු-අගය (key-value) යුගල එකතුවක් ගබඩා කිරීමට පයිතන්හි Dictionary, List සහ Tuple දත්ත ව්‍යුහ අතුරින් කුමක් භාවිත කළ හැකි ද?</p>",
          options: ["Dictionary පමණි", "List පමණි", "Tuple පමණි", "Dictionary සහ List පමණි", "List සහ Tuple පමණි"],
          correctAnswer: 1,
          relatedNoteId: "note-9-10-0"
      },
      {
          id: "pq-2023-p1-45",
          questionNumber: 45,
          content: `<p>පහත පයිතන් කේතයේ ප්‍රතිදානය කුමක් වේද?</p><pre><code>for i in range(1, 4):
  for j in range(1, i + 1):
    print(j * i, end=' ')
  print()</code></pre>`,
          options: ["1\n2 2\n3 3 3", "1\n2 4\n3 6", "1\n2 4\n3 6 9", "1 2 3\n2 4 6\n3 6 9", "1 2\n2 4 6\n3 6 9 12"],
          correctAnswer: 3,
          relatedNoteId: "note-9-8-7"
      },
      {
          id: "pq-2023-p1-46",
          questionNumber: 46,
          content: `<p>HTML ගොනුවක ඇති පහත කේත ඛණ්ඩය සලකන්න.</p><pre><code>&lt;style&gt;
body {
  color: yellow;
  font-family: Arial, Cambria;
}
.highlight {
  color: red;
}
&lt;/style&gt;</code></pre><p>‘highlight’ පන්තිය (class), ඉහත ගොනුවේ &lt;html&gt; සහ &lt;/html&gt; ටැගයන අතර ඇති &lt;div&gt; මූලාංගයකට යෙදවූ විට කුමක් සිදු වේ ද?</p>`,
          options: ["<div> මූලාංගයේ පාඨ (text) රතු පාටට හැරේ.", "<div> මූලාංගයේ පාඨ කහ පාටට හැරේ.", "<div> මූලාංගයේ අකුරුවල ප්‍රමාණය විශාල වේ.", "<div> මූලාංගයේ අකුරු Cambria වර්ගයට හැරේ.", "<div> මූලාංගයේ දාර (border) වර්ණය රතු පාටට හැරේ."],
          correctAnswer: 1,
          relatedNoteId: "note-10-5-0"
      },
      {
          id: "pq-2023-p1-47",
          questionNumber: 47,
          content: "<p>සෙවුම් යන්ත්‍ර සඳහා ප්‍රශස්තකරණය (SEO) සම්බන්ධයෙන් පහත කවර ප්‍රකාශ නිවැරදි වේ ද?</p><p>A – වෙබ් පිටුවල ඇති අභිලේබල (meta tags) SEO සඳහා උදව් වේ.</p><p>B – එය වෙබ් පිටුවක් සෙවුම් යන්ත්‍ර හරහා දෘශ්‍යමාන වීම ඉහළ නංවයි.</p><p>C – SEO සඳහා හිතකර වෙබ් පිටු සෑදීමට ප්‍රබල පරිගණක භාවිත කළ යුතු ය.</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C යන සියල්ලම"],
          correctAnswer: 2,
          relatedNoteId: "note-10-3-0" 
      },
      {
          id: "pq-2023-p1-48",
          questionNumber: 48,
          content: `<p>පෝරමයකට (form) අදාළ පහත HTML කේත පේළිය සලකන්න.</p><pre><code>&lt;form method="post" action="process.php"&gt;</code></pre><p>එහි “action” ගුණාංගය,</p>`,
          options: ["පෝරමයේ දත්ත වර්ගය පැහැදිලිව දක්වයි.", "පෝරමයේ දත්ත හසුරුවන සේවාදායක ගොනුව පැහැදිලිව දක්වයි.", "වෙබ් පිටුව මත පෝරමයේ එකෙල්ල (alignment) කිරීම පාලනය කරයි.", "පෝරමය PHP උපදේශාවලියක් (script) ලෙස ප්‍රකාශ කරයි.", "process.php ගොනුව තිරයේ පෙන්වයි."],
          correctAnswer: 2,
          relatedNoteId: "note-10-7-0"
      },
      {
          id: "pq-2023-p1-49",
          questionNumber: 49,
          content: "<p>සමන්ගේ පියා වඩු කාර්මිකයෙකි. වෙබ් අඩවියක තම පියාගේ නිර්මාණ ප්‍රදර්ශනය කිරීමට සමන් අදහස් කරයි. තමන්ට දැරිය හැකි අඩු වියදමකින් එය කර ගැනීමට සමන් තම වෙබ් අඩවිය පහත කවර ආකාරයට ප්‍රසිද්ධ (host) කළ යුතු ද?</p>",
          options: ["වෙනත් වෙබ් අඩවිද ඉදිරිපත් කෙරෙන සේවාදායකයක (server) හවුලේ ප්‍රසිද්ධ කිරීම (shared hosting)", "අතථ්‍ය පෞද්ගලික සේවාදායකයක (virtual private server) ප්‍රසිද්ධ කිරීම", "සමන්ටම වෙන් වූ සේවාදායකයක ප්‍රසිද්ධ කිරීම (dedicated hosting)", "ඉ-වාණිජ්‍යය වෙබ් අඩවියක් භාවිත කිරීම", "ප්‍රචලිත වළාකුළු සේවාදායක (cloud service) සැපයුම්කරුවකුගේ සේවා භාවිත කිරීම"],
          correctAnswer: 1,
          relatedNoteId: "note-6-9-0"
      },
      {
          id: "pq-2023-p1-50",
          questionNumber: 50,
          content: "<p>සබැඳි ද්‍රව්‍ය අන්තර්ජාල (IoT) සංවේදකයක (sensor) මූලික කාර්ය කුමක් ද?</p>",
          options: ["ප්‍රතිදාන ලබා දී පරිසරයේ තත්වයක් (state) වෙනස් කිරීම", "උපාංගවල අන්‍යෝන්‍ය ක්‍රියාකාරීත්වය සහතික කිරීම", "පරිසරයේ තත්ව වෙනසක් දැනගැනීම", "කලින් නියම කළ නීති මත තීරණ ගැනීම", "පරිශීලක අතුරු මුහුණත සඳහා චිත්‍රක (graphics) ගොඩනැගීම"],
          correctAnswer: 3,
          relatedNoteId: "note-11-2-0"
      }
      ]
    }
  };
    


