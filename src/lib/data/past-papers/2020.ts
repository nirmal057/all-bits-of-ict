
import type { Paper } from "../../types";

export const paper2020: Paper = {
    id: "past-paper-2020",
    title: "A/L ICT Paper - 2020",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2020,
    issuer: {
      sinhala: "ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව",
      tamil: "இலங்கைப் பரீட்சைத் திணைக்களம்",
      english: "Department of Examinations, Sri Lanka"
    },
    subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
    subjectCode: 20,
    time: {
        sinhala: "පැය දෙකයි",
        tamil: "இரண்டு மணித்தியாலம்",
        english: "Two hours"
    },
    content: {
      title: "Paper I",
      instructions: "* මෙම ප්‍රශ්න පත්‍රයේ සියලුම ප්‍රශ්නවලට පිළිතුරු සපයන්න.\n* පිළිතුරු පත්‍රයෙහි නියමිත ස්ථානයේ ඔබගේ විභාග අංකය ලියන්න.\n* පිළිතුරු පත්‍රයේ පිටුපස ඇති උපදෙස් ද කියවා බලන්න. එම උපදෙස් ප්‍රවේශමෙන් පිළිපදින්න.\n* 1 සිට 50 දක්වා එක් එක් ප්‍රශ්නය සඳහා, (1), (2), (3), (4), (5) යන විකල්ප අතුරින් නිවැරදි හෝ වඩාත් සුදුසු පිළිතුර තෝරා පිළිතුරු පත්‍රයේ පිටුපස ඇති උපදෙස් අනුව, ඔබේ පිළිතුර (x) ලකුණකින් සලකුණු කරන්න.\n* ගණක යන්ත්‍ර භාවිතය තහනම්.",
      questions: [
        {
          id: "pq-2020-p1-1",
          questionNumber: 1,
          content: "<p>පරිගණකයක සකසනය වඩාත්ම වේගයෙන් මෙහෙයවනු ලබන්නේ එයට අවශ්‍ය දත්ත පහත කවරක ඇති විට ද?</p>",
          options: [
            "නිහිත මතකයෙහි",
            "දෘඪ තැටියෙහි",
            "චුම්බක පටියෙහි",
            "ප්‍රධාන මතකයෙහි",
            "ප්‍රකාශ තැටියෙහි"
          ],
          correctAnswer: 1,
          relatedNoteId: "note-2-4-0"
        },
        {
          id: "pq-2020-p1-2",
          questionNumber: 2,
          content: "<p>පරිගණකයකට ලබා දී ඇති විදුලි බලය විසන්ධි කළ විට පහත කුමන දෘඪාංග සංරචකවල ඇති දත්ත අහිමි වේ ද?</p><p>A - රෙජිස්තර</p><p>B - නිහිත මතක</p><p>C - ප්‍රධාන මතකය</p>",
          options: [
            "A හි පමණි",
            "A සහ B හි පමණි",
            "A සහ C හි පමණි",
            "B සහ C හි පමණි",
            "A, B සහ C සියල්ලෙහි ම"
          ],
          correctAnswer: 5,
          relatedNoteId: "note-2-4-1"
        },
        {
          id: "pq-2020-p1-3",
          questionNumber: 3,
          content: "<p>අතීතයේ භාවිත වූ විශාල ප්‍රමාණයේ (main frame) පරිගණකවල සිට වර්තමානයේ භාවිත වන ඉහළ පරිගණන හැකියාව ඇති ප්‍රමාණයෙන් කුඩා සුහුරු (smart) උපක්‍රම දක්වා පරිගණකය පරිණාමනය වී ඇත. පහත කුමන නිපැයුමක් (invention) පරිගණකවල භෞතික ප්‍රමාණය අඩු කිරීමට දායක වූයේ ද?</p>",
          options: [
            "බසය",
            "අනුකලිත පරිපථ",
            "රෙජිස්තර",
            "ඝන තත්ත්ව මතක (solid state memory)",
            "රික්ත නළ"
          ],
          correctAnswer: 2,
          relatedNoteId: "note-2-1-2"
        },
        {
            id: "pq-2020-p1-4",
            questionNumber: 4,
            content: `<p>පරිගණක පද්ධතියක ඇතැම් දෘඪාංග සංරචකවල සම්බන්ධතා පෙන්වන පහත රූපසටහන සලකන්න.</p>[DIAGRAM:computer-architecture-block]<p>ඉහත රූපසටහනෙහි මධ්‍යම සැකසුම් ඒකකය (CPU) තුළ A මගින් දක්වා ඇති දෘඪාංග කොටසෙහි දැනට ධාවනය වෙමින් පවතින ක්‍රියායනයෙහි මතක සංක‍්‍රාන්ති අනුරූපණ සහිත රෙජිස්තර එකතුවක් ඇත. දැනට පවතින ක්‍රියායනයේ අතථ්‍ය යොමුවක් (virtual address) ආදානය කළ විට එමගින් අදාළ භෞතික යොමුව (physical address) (එවැන්නක් පවතී නම්) ප්‍රතිදානය කරයි. ඉහත සටහනෙහි A මගින්</p>`,
            options: [
              "අංකගණිත හා තාර්කික ඒකකය (ALU) දැක්වේ.",
              "පාලන ඒකකය (control unit) දැක්වේ.",
              "පළමු මට්ටමේ (L1) නිහිත මතකය දැක්වේ.",
              "මතක කළමනාකරණ ඒකකය දැක්වේ.",
              "පිටු වගුව දැක්වේ."
            ],
            correctAnswer: 4,
            relatedNoteId: "note-5-4-0"
        },
        {
            id: "pq-2020-p1-5",
            questionNumber: 5,
            content: "<p>P = 10110001 සහ Q = 01001110 වන ද්විමය සංඛ්‍යා දෙක සලකන්න. X = P OR Q සහ Y = P AND Q නම් X සහ Y හි අගයයන් වන්නේ පිළිවෙළින් පහත කවරක් ද?</p>",
            options: [
              "01001110, 10110001",
              "10110001, 00000000",
              "10110001, 11111111",
              "11111111, 00000000",
              "11111111, 10110001"
            ],
            correctAnswer: 5,
            relatedNoteId: "note-3-3-0"
        },
        {
            id: "pq-2020-p1-6",
            questionNumber: 6,
            content: "<p>දශමය -12 හි 2 හි අනුපූරකය කුමක් ද?</p>",
            options: [
              "00001100",
              "00110011",
              "11110011",
              "11110100",
              "11111011"
            ],
            correctAnswer: 4,
            relatedNoteId: "note-3-1-3"
          },
        {
            id: "pq-2020-p1-7",
            questionNumber: 7,
            content: "<p>2 හි අනුපූරකය සම්බන්ධයෙන් පහත කවරක් සත්‍ය වේ ද?</p>",
            options: [
              "ලකුණ (sign) නිරූපණය කිරීමට අමතර බිටුවක් භාවිත කෙරේ.",
              "අංක ගණිත මෙහෙයුම් ඉටු කිරීම සඳහා වඩා වේගවත් මිල අඩු දෘඪාංග නිපදවීමට ඉවහල් වේ.",
              "එකතු කිරීම සහ අඩු කිරීම එකිනෙකට වෙනස් මෙහෙයුම් දෙකක් ලෙස සිදු කෙරේ.",
              "සාමාන්‍යයෙන් ෂඩ් දශම සංඛ්‍යා පද්ධතිය මගින් නිරූපණය කෙරේ.",
              "තාර්කික මෙහෙයුම් සිදු කිරීම සඳහා පළමු පරම්පරාවෙහි පරිගණකවල භාවිත විය."
            ],
            correctAnswer: 2,
            relatedNoteId: "note-3-1-3"
          },
        {
            id: "pq-2020-p1-8",
            content: `<p>පහත වගුව 1 හා වගුව 2 හි ඇති අක්ෂර දැක්වීම් සලකන්න.</p><div class='flex gap-4 my-2'><table class='border'><caption>වගුව 1</caption><thead><tr class='bg-muted'><th class='p-1 border'>අක්ෂරය</th><th class='p-1 border'>Hex</th></tr></thead><tbody><tr><td class='p-1 border'>a</td><td class='p-1 border'>81</td></tr><tr><td class='p-1 border'>b</td><td class='p-1 border'>82</td></tr><tr><td class='p-1 border'>c</td><td class='p-1 border'>83</td></tr></tbody></table><table class='border'><caption>වගුව 2</caption><thead><tr class='bg-muted'><th class='p-1 border'>අක්ෂරය</th><th class='p-1 border'>Hex</th></tr></thead><tbody><tr><td class='p-1 border'>a</td><td class='p-1 border'>61</td></tr><tr><td class='p-1 border'>b</td><td class='p-1 border'>62</td></tr><tr><td class='p-1 border'>c</td><td class='p-1 border'>63</td></tr></tbody></table></div><p>ඉහත වගුව 1 හා වගුව 2 හි අක්ෂර ඉදිරිපත් කරනු ලැබ ඇත්තේ පහත කුමන අක්ෂර කේතන පද්ධතිවලින් ද (character encoding systems)?</p>`,
            questionNumber: 8,
            options: [
              "වගු 1 හා 2 යන දෙකම ASCII කේතයෙනි",
              "වගු 1 හා 2 යන දෙකම UNICODE කේතයෙනි",
              "වගුව 1 : ASCII කේතයෙනි, වගුව 2 : UNICODE කේතයෙනි",
              "වගුව 1: EBCDIC කේතයෙනි, වගුව 2 : ASCII කේතයෙනි",
              "වගුව 1: UNICODE කේතයෙනි, වගුව 2 : ASCII කේතයෙනි"
            ],
            correctAnswer: 4,
            relatedNoteId: "note-3-2-2"
        },
        {
            id: "pq-2020-p1-9",
            questionNumber: 9,
            content: "<p>පහත කවරක් A̅B̅C + B̅C + AB̅C + BC යන ප්‍රකාශනයට තුල්‍ය වන වඩාත්ම සුළු කරන ලද ප්‍රකාශනය ද?</p>",
            options: [
              "AB̅C + A̅B̅C + B",
              "B(AC̅+A̅C) + B",
              "C̅(AB̅+B) + C(A̅B̅ + B)",
              "AC̅ + A̅C + B",
              "A̅C + B"
            ],
            correctAnswer: 5,
            relatedNoteId: "note-4-2-0"
        },
        {
            id: "pq-2020-p1-10",
            content: `<p>එක් කොටසක් A ලෙස ද අනෙක් කොටස B ලෙස ද නම් කර ඇති අනුක‍්‍රමික තාර්කික පරිපථයක කොටු සටහනක් (block diagram) පහත දැක්වේ.</p>[DIAGRAM:2019-p1-q10]<p>ඉහත කොටු සටහන පිළිබඳව පහත කවර ප්‍රකාශ/ය සත්‍ය වේ ද?</p><p>I - A කොටස සංයෝජන (combinational) තාර්කික පරිපථයකි.</p><p>II - B කොටස මතක මූලාංගයකි (memory element).</p><p>III - A කොටස පමණක් තාර්කික ද්වාර භාවිතයෙන් ක්‍රියාවට නැංවිය හැක.</p>`,
            questionNumber: 10,
            options: [
              "I පමණි",
              "II පමණි",
              "I සහ II පමණි",
              "I සහ III පමණි",
              "I, II සහ III සියල්ලම"
            ],
            correctAnswer: 3,
            relatedNoteId: "note-4-4-0"
        },
        {
            id: "pq-2020-p1-11",
            content: `<p>NAND ද්වාරවලින් සමන්විත පහත දැක්වෙන තාර්කික පරිපථය සලකන්න.</p>[DIAGRAM:2019-p1-q11]<p>ඉහත පරිපථයෙහි අපේක්ෂිත ප්‍රතිදානය AB + A̅B̅ + C වන්නේ නම්, X සහ Y ආදාන කවරක් විය යුතු ද?</p>`,
            questionNumber: 11,
            options: [
              "X = B̅ සහ Y = C",
              "X = B සහ Y = C̅",
              "X = B̅ සහ Y = C̅",
              "X = B සහ Y = C",
              "X = C සහ Y = B"
            ],
            correctAnswer: 1,
            relatedNoteId: "note-4-1-0"
        },
        {
            id: "pq-2020-p1-12",
            questionNumber: 12,
            content: "<p>මෙහෙයුම් පද්ධතිය (operating system) යනු විශේෂ වූ වගකීම් සහිතව, පරිගණකයක ධාවනය වන තවත් ක්‍රමලේඛයකි. මතක කළමනාකරණය, ගොනු කළමනාකරණය සහ ආදාන/ප්‍රතිදාන කළමනාකරණය එම වගකීම්වලින් සමහරකි. මෙහෙයුම් පද්ධතියේ තවත් වැදගත් වගකීමක් වන්නේ කුමක්ද?</p>",
            options: [
              "උපස්ථ (backup) කළමනාකරණය",
              "නිහිත මතක (cache memory) කළමනාකරණය",
              "සම්පාදක (compiler) කළමනාකරණය",
              "ක්‍රියායන (process) කළමනාකරණය",
              "පද්ධති ස්පන්දකය (system clock) කළමනාකරණය"
            ],
            correctAnswer: 4,
            relatedNoteId: "note-5-1-0"
        },
        {
            id: "pq-2020-p1-13",
            questionNumber: 13,
            content: "<p>පරිශීලකයකු විසින් තනි සකසනයක් සහිත පරිගණකයක ආරම්භ කර ඇති ක්‍රියායන (processes) සංඛ්‍යාව වැඩි වන විට, ඒ එක් එක් ක්‍රියායනය එම පරිශීලක වෙත ප්‍රතිචාර දැක්වීමේ කාලයට (response time) සහ මෙහෙයුම් පද්ධතියේ මතක කළමනාකරණ ආශ්‍රිත කාර්යවලට පිළිවෙළින් කුමක් සිදු වේ ද?</p>",
            options: [
              "ප්‍රතිචාර දැක්වීමේ කාලය සහ මතක කළමනාකරණය ආශ්‍රිත කාර්යයන් යන දෙකම වැඩිවේ.",
              "ප්‍රතිචාර දැක්වීමේ කාලය අඩු වන අතර මතක කළමනාකරණය ආශ්‍රිත කාර්යයන් වැඩිවේ.",
              "ප්‍රතිචාර දැක්වීමේ කාලය වැඩි වන අතර මතක කළමනාකරණය ආශ්‍රිත කාර්යයන් අඩුවේ.",
              "ප්‍රතිචාර දැක්වීමේ කාලය හා මතක කළමනාකරණය ආශ්‍රිත කාර්යයන් යන දෙකම අඩුවේ.",
              "ඒ දෙකෙහිම වෙනසක් සිදු නොවේ."
            ],
            correctAnswer: 1,
            relatedNoteId: "note-5-3-0"
        },
        {
            id: "pq-2020-p1-14",
            questionNumber: 14,
            content: "<p>පහත කවරක් මෙහෙයුම් පද්ධතියේ වගකීමක් නොවන්නේ ද?</p>",
            options: [
              "ක්‍රියායන සඳහා භෞතික මතකයේ ඉඩ ලබාදීම",
              "කුමන ක්‍රියායනය ධාවනය කළ යුතු දැයි තීරණය කිරීම",
              "දෘඪ තැටියක ඇති සම්පාදනය වූ (compiled) ක්‍රමලේඛ ගොනුවල භාවිතය ගැන සටහන් තබා ගැනීම",
              "භෞතික මතකයේ කුමන කොටස් භාවිත වෙමින් පවතී ද, කුමන කොටස් නිදහස්ව පවතීද යන්න සම්බන්ධව සටහන් තබා ගැනීම",
              "භෞතික මතකය හා දෘඪ තැටිය අතර ක්‍රියායන හුවමාරු කිරීම"
            ],
            correctAnswer: 3,
            relatedNoteId: "note-5-1-0"
        },
        {
            id: "pq-2020-p1-15",
            content: `<p>පරිගණකයක, පරිශීලක ක්‍රමලේඛයක ප්‍රමාණය (size) භෞතික මතකයෙහි ප්‍රමාණය ඉක්මවා යා හැක. තවද, ක්‍රමලේඛවල අවශ්‍ය කොටස් පමණක් භෞතික මතකයෙහි රඳවා ගැනීම සිදු වේ. ඉහත දෑ පහත කවරක ප්‍රතිඵල ද?</p>`,
            questionNumber: 15,
            options: [
              "නිහිත මතකය (cache memory) භාවිතය",
              "යාබද ගොනු විභජනය (contiguous file allocation) භාවිතය",
              "ගොනු විභජන වගුව (FAT) භාවිතය",
              "මතක කළමනාකරණ ඒකකය (MMU) භාවිතය",
              "පිටු (pages), රාමු (frames) හා පිටු වගු (page tables) භාවිතය"
            ],
            correctAnswer: 5,
            relatedNoteId: "note-5-4-0"
        },
        {
            id: "pq-2020-p1-16",
            content: `<p>සම්පාදක (compiler) සහ පරිවර්තක (interpreter) පිළිබඳව පහත කවර ප්‍රකාශ සත්‍ය වේ ද?</p><p>A - සම්පාදකයක්, ඉහළ මට්ටමේ (high level) භාෂාවකින් ලියැවුනු මුළු ක්‍රමලේඛයම යන්ත්‍ර කේතයට හරවයි.</p><p>B - පරිවර්තකයක්, ක්‍රමලේඛයක් ක්‍රියාත්මක කිරීමේ දී (execute/run) ඉහළ මට්ටමේ ක්‍රමලේඛයෙහි එක් එක් වගන්තිය (statement) බැගින් ගෙන, එය අදාළ යන්ත්‍ර කේතයට හරවයි.</p><p>C - සාමාන්‍යයෙන් සම්පාදනය වූ කේත, පරිවර්තනය වූ කේතවලට වඩා වැඩි වේගයකින් ධාවනය වේ.</p>`,
            questionNumber: 16,
            options: [
              "A පමණි",
              "A සහ B පමණි",
              "A සහ C පමණි",
              "B සහ C පමණි",
              "A, B සහ C සියල්ලම"
            ],
            correctAnswer: 5,
            relatedNoteId: "note-9-5-0"
        },
        {
            id: "pq-2020-p1-17",
            content: `<p>නියමු (guided) මාධ්‍ය සහ නියමු නොවන (unguided) මාධ්‍ය සම්බන්ධයෙන් පහත කවර වගන්ති සත්‍ය වේ ද?</p><p>A - නියමු මාධ්‍යවල සම්ප්‍රේෂණය, නියමු නොවන මාධ්‍යවල සම්ප්‍රේෂණයට වඩා ඉහළ දත්ත වේග (data speeds) ලබාගැනීමට ඉවහල් වේ.</p><p>B - නියමු මාධ්‍ය, නියමු නොවන මාධ්‍යවලට වඩා අඩු නිරෝධනයට (interference) බඳුන් වේ.</p><p>C - නියමු නොවන මාධ්‍යවල සම්ප්‍රේෂණය, නියමු මාධ්‍යවල සම්ප්‍රේෂණයට වඩා ආරක්ෂාකාරී වේ.</p><p>D - නියමු නොවන මාධ්‍යවල සම්ප්‍රේෂණය, නියමු මාධ්‍යවල සම්ප්‍රේෂණයට වඩා අඩු කලාප පළලක් (bandwidth) භාවිත කරයි.</p>`,
            questionNumber: 17,
            options: [
              "A, B සහ C පමණි",
              "A, B සහ D පමණි",
              "A, C සහ D පමණි",
              "B, C සහ D පමණි",
              "A, B, C සහ D සියල්ලම"
            ],
            correctAnswer: 2,
            relatedNoteId: "note-6-2-0"
        },
        {
            id: "pq-2020-p1-18",
            questionNumber: 18,
            content: "<p>දත්ත සම්ප්‍රේෂණයෙහි ඇති මූර්ජන තාක්ෂණයේ දී (modulation technique) සිදු කෙරෙන ක‍්‍රියාවලිය කුමක් ද?</p>",
            options: [
              "සම්ප්‍රේෂණය කරන ලද සංඥාවෙහි තොරතුරු කේතනය කිරීම",
              "සම්ප්‍රේෂණය කරන ලද තොරතුරුවල සංඥා කේතනය කිරීම",
              "සම්ප්‍රේෂණය කරන ලද සංඥාවෙන් තොරතුරු ලබා ගැනීම (extraction)",
              "සම්ප්‍රේෂණය කරන ලද තොරතුරුවලින් සංඥාව ලබා ගැනීම",
              "අවම විකෘතියක් (distortion) සහිතව තොරතුරු හුවමාරු කිරීම"
            ],
            correctAnswer: 2,
            relatedNoteId: "note-6-3-0"
        },
        {
            id: "pq-2020-p1-19",
            content: `<p>බස් ස්ඵලකය (bus topology) පිළිබඳ පහත කවර වගන්ති සාවද්‍ය වේ ද?</p><p>A - පරිගණක සහ ජාල උපක්‍රම තනි රැහැනකට (cable) සම්බන්ධ කර ඇත.</p><p>B - සියලුම ගමනාගමන (traffic) දක්ෂිණාවර්තව හෝ වාමාවර්තව හෝ සිදු වේ.</p><p>C - කලාප පළල නෝඩු (nodes) අතර හවුලේ බෙදා ගැනේ.</p><p>D - සෑම නෝඩුවක්ම තමන්ගේ අසල්වැසියන් දෙදෙනාට සම්බන්ධ කර ඇත.</p>`,
            questionNumber: 19,
            options: [
              "A සහ B පමණි",
              "A සහ D පමණි",
              "B සහ C පමණි",
              "B සහ D පමණි",
              "C සහ D පමණි"
            ],
            correctAnswer: 4,
            relatedNoteId: "note-6-5-0"
        },
        {
            id: "pq-2020-p1-20",
            questionNumber: 20,
            content: `<p>මාධ්‍ය ප්‍රවේශ පාලන (Media Access Control-MAC) යොමු සාමාන්‍යයෙන් ............................ අංකවලින් ඉදිරිපත් කෙරේ.</p><p>හිස්තැන පිරවීමට සුදුසු වන්නේ පහත කවරක් ද?</p>`,
            options: [
              "ද්විමය",
              "දශම",
              "ෂඩ් දශම",
              "ස්වභාවික",
              "අෂ්ටක"
            ],
            correctAnswer: 3,
            relatedNoteId: "note-6-6-0"
        },
        {
            id: "pq-2020-p1-21",
            questionNumber: 21,
            content: "<p>ඔබ විසින් C පන්තියෙහි අන්තර්ජාල නියමාවලියක් (IP) සහිත උපජාල 16 ක් නිර්මාණය කළ යුතුව ඇත. මෙම උපජාල නිර්මාණය කිරීම සඳහා පහත දැක්වෙන කුමන උපජාල ආවරණය (subnet mask) සුදුසු වන්නේද?</p>",
            options: [
              "255.255.255.240",
              "255.255.255.248",
              "255.255.255.250",
              "255.255.255.252",
              "255.255.255.224"
            ],
            correctAnswer: 1,
            relatedNoteId: "note-6-7-0"
        },
        {
            id: "pq-2020-p1-22",
            content: `<p>පද්ධතියක හරි වැරදි බැලීම (පරීක්ෂා කිරීම) (testing) සම්බන්ධයෙන් පහත කවර වගන්ති/ය නිවැරදි වේ ද?</p><p>A - කාල මංජුසා පරීක්ෂාවට (black box testing) කේතයෙහි සෑම පේළියක්ම විස්තරාත්මකව පරීක්ෂා කිරීම අඩංගු වේ.</p><p>B - ඒකක පරීක්ෂාව (unit testing) කේතවල දෝෂ අනාවරණය කිරීමට උපකාරී වේ.</p><p>C - ඒකක පරීක්ෂාවට පෙර පද්ධති පරීක්ෂාව සිදු නොකළ යුතු ය.</p>`,
            questionNumber: 22,
            options: [
              "A පමණි",
              "B පමණි",
              "C පමණි",
              "A සහ C පමණි",
              "B සහ C පමණි"
            ],
            correctAnswer: 5,
            relatedNoteId: "note-7-8-0"
        },
        {
            id: "pq-2020-p1-23",
            content: `<p>පහත කවරක් කාර්යබද්ධ අවශ්‍යතා (functional requirements) දක්වයි ද?</p><p>A - පරිශීලකයන්ට තමන්ගේ ලිපින හා දුරකතන අංක යාවත්කාලීන කිරීමට අවස්ථාව ලබා දිය යුතු ය.</p><p>B - ඕනෑම පරිශීලක ඉල්ලීමකටම 2 ms ක කාලයක් තුළ ප්‍රතිචාර දැක්විය යුතු ය.</p><p>C - පද්ධතිය පහසුවෙන් වෙනස් කිරීමට හැකි විය යුතු ය.</p>`,
            questionNumber: 23,
            options: [
              "A පමණි",
              "B පමණි",
              "C පමණි",
              "A සහ C පමණි",
              "A, B සහ C සියල්ලම"
            ],
            correctAnswer: 1,
            relatedNoteId: "note-7-6-0"
        },
        {
            id: "pq-2020-p1-24",
            content: `<p>මෘදුකාංග ව්‍යාපෘතියකට අදාළව පහත විස්තර ලබා දී ඇත.</p><p>A - අවශ්‍යතාවයන් ස්ථීර වේ (මුළු ව්‍යාපෘතිය පුරාවට වෙනස්කම් සඳහා ඉඩ නොලැබේ).</p><p>B - සම්පූර්ණ මෘදුකාංග නිපැයුම එක්වරම ලබා දිය යුතු ය.</p><p>C - එක් එක් ක්‍රියාකාරකම (activity) සඳහා සියලු විස්තර සහ පිරිවිතර ව්‍යාපෘතිය අතරතුර සූදානම් කළ යුතු ය.</p><p>මෙම ව්‍යාපෘතිය සඳහා වඩාත්ම සුදුසු මෘදුකාංග ක්‍රියායන ආකෘතිය (software process model) කුමක් ද?</p>`,
            questionNumber: 24,
            options: [
              "සුචල්‍ය (agile)",
              "මූලාකෘතිකරණය (prototype)",
              "ශීඝ්‍ර යෙදුම් සංවර්ධනය (Rapid Application Development)",
              "සර්පිලාකාර (spiral)",
              "දියඇලි (waterfall)"
            ],
            correctAnswer: 5,
            relatedNoteId: "note-7-3-0"
        },
        {
            id: "pq-2020-p1-25",
            content: "<p>දත්ත ගැලීම් සටහන් (Data Flow Diagram–DFD) පිළිබඳ පහත කවර වගන්තිය සාවද්‍ය වේ ද?</p>",
            questionNumber: 25,
            options: [
              "සන්දර්භ (context) සටහන යනු ඉහළම මට්ටමේ වියුක්තකරණය (abstraction) ඇති දත්ත ගැලීම් සටහනකි.",
              "පද්ධතියෙහි ඇති සියලුම දත්ත ගබඩා (data stores) සන්දර්භ සටහනෙහි නිරූපණය කළ යුතු ය.",
              "DFD හි අනෙකුත් සංරචක සම්බන්ධ කිරීම සඳහා දත්ත ගැලීම් භාවිත කෙරේ.",
              "මූලික ක්‍රියායන (elementary processes) තවදුරටත් විඛණ්ඩනය (decompose) නොකෙරේ.",
              "DFD හි බාහිර භූතාර්ථ (external entities), දත්ත ප්‍රභව (sources) හෝ දත්ත ලබාගන්නා (recepients) අංග ලෙස හෝ ක්‍රියා කෙරේ."
            ],
            correctAnswer: 2,
            relatedNoteId: "note-7-6-0"
        },
        {
          id: "pq-2020-p1-26",
          questionNumber: 26,
          content: "<p>‘ALdb’ ලෙස හැඳින්වෙන දත්ත සමුදාය (database) මකාදැමීම (delete) සඳහා නිවැරදි SQL ප්‍රකාශය කුමක් ද?</p>",
          options: ["delete ALdb;", "delete database ALdb;", "drop ALdb;", "drop database ALdb;", "remove database ALdb;"],
          correctAnswer: 4,
          relatedNoteId: "note-8-6-0",
        },
        {
          id: "pq-2020-p1-27",
          questionNumber: 27,
          content: "<p>දෙවන ප්‍රමතකරණයෙහි (2NF) ඇති සම්බන්ධතාවයක් පිළිබඳව පහත කවර වගන්ති/ය සත්‍ය වේ ද?<br/>A - එයට සංයුක්ත යතුරක් තිබිය හැක.<br/>B - එය පළමු ප්‍රමතකරණයෙහි (1NF) ද පැවතිය යුතු ය.<br/>C - යතුරු නොවන (non-key) සියලු උපලැකි (attributes) ප්‍රාථමික යතුර මත මුළුමනින්ම කාර්යබද්ධව පරායත්ත වේ.</p>",
          options: ["B පමණි", "C පමණි", "A සහ B පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
          correctAnswer: 5,
          relatedNoteId: "note-8-7-0",
        },
        {
          id: "pq-2020-p1-28",
          questionNumber: 28,
          content: "<p>තාර්කික දත්ත සමුදාය ක්‍රමානුරූප (logical database schema) පිළිබඳව පහත කවර වගන්ති සත්‍ය වේ ද?<br/>A - එය දත්ත සමුදායක් සඳහා වන සැලසුමක පිටපතකි (blueprint).<br/>B - එහි දත්ත සහ තොරතුරු අන්තර්ගත වේ.<br/>C - එය දත්ත කෙරෙහි යෙදෙන්නා වූ සියලු සංරෝධක (constraints) විධිමත්ව දක්වයි.</p>",
          options: ["A පමණි", "A සහ B පමණි", "A සහ C පමණි", "B සහ C පමණි", "A, B සහ C සියල්ලම"],
          correctAnswer: 3,
          relatedNoteId: "note-8-3-0",
        },
        {
          id: "pq-2020-p1-29",
          questionNumber: 29,
          content: "<p>පහත දැක්වෙන SQL ප්‍රකාශය සලකන්න.</p><pre><code>Alter table subject add primary key (Subject_Id);</code></pre><p>මෙම SQL ප්‍රකාශය සම්බන්ධව පහත සඳහන් කුමක් සාවද්‍ය වේ ද?</p>",
          options: ["එය subject නම් වන වගුවට ප්‍රාථමික යතුරු සංරෝධකයක් එකතු කරයි.", "subject නමින් වන වගුව මේ වන විට පැවතිය යුතු ය.", "Subject_Id නම් ක්ෂේත්‍රය අභිශුන්‍ය (null) නොවිය යුතු ය.", "එය Subject_Id නම් වූ ප්‍රාථමික යතුරක් සහිත subject නම් වූ වගුවක් නිර්මාණය කරයි.", "subject වගුවෙහි Subject_Id නම් ක්ෂේත්‍රයෙහි ඇති අගයන් පුණර්කරණය (repeat) විය නොහැක."],
          correctAnswer: 4,
          relatedNoteId: "note-8-6-0",
        },
        {
          id: "pq-2020-p1-30",
          content: `<p>ප්‍රශ්න 30 සහ 31 සඳහා පිළිතුරු සැපයීමට ‘කර්තෘවරුන්’ සහ ‘ග්‍රන්ථ’ පිළිබඳ පහත සංසිද්ධිය සලකන්න.<br/>“කර්තෘවරයකුට (author) ග්‍රන්ථ (book) ලිවිය (writes) හැකි ය. ග්‍රන්ථයක් සඳහා නමක් (title) සහ ISBN නමින් අනන්‍ය වූ කේතයක් තිබේ. ග්‍රන්ථයක් එක් කර්තෘවරයකු හෝ කර්තෘවරු කිහිපදෙනකු විසින් හෝ ලිවිය හැකි ය. කර්තෘවරයකුට නමක් (name) සහ අනන්‍ය වූ අංකයක් (ID) තිබේ. කර්තෘවරයකුට කිසියම් ග්‍රන්ථයක් සඳහා ප්‍රධාන කර්තෘ හෝ සමකර්තෘ ලෙස හෝ ප්‍රවර්ගයක් (type ) තිබිය හැකි ය.”<br/>ඉහත සංසිද්ධිය සඳහා වන වඩාත් ම සුදුසු භූතාර්ථ සම්බන්ධතා (ER) නිරූපණය පහත ඒවායින් කවරක් ද?</p>`,
          questionNumber: 30,
          options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
          correctAnswer: 2,
          relatedNoteId: "note-8-2-0",
        },
        {
          id: "pq-2020-p1-31",
          questionNumber: 31,
          content: "<p>ඉහත භූතාර්ථ සම්බන්ධතා (entity relationships), සම්බන්ධතා ක්‍රමානුරූපයකට (relational schema) අනුරූපණය කිරීමේ දී (mapping), ආරම්භක (initial) වශයෙන් වගු කොපමණ සංඛ්‍යාවක් ව්‍යුත්පන්න කළ හැකි ද?</p>",
          options: ["1", "2", "3", "4", "5"],
          correctAnswer: 3,
          relatedNoteId: "note-8-4-0",
        },
        {
          id: "pq-2020-p1-32",
          content: `<p>ප්‍රශ්න 32 සිට 34 තෙක් වන ප්‍රශ්නවලට පහත දැක්වෙන ගැලීම් සටහන මගින් ප්‍රකාශ කෙරෙන ඇල්ගොරිතමය පාදක වේ. ඇල්ගොරිතමය මගින් L නම් අයිතම (item) ලැයිස්තුවක් (list) සහ K නම් අයිතමයක් ආදානය ලෙස ලබාගෙන, L ලැයිස්තුවෙහි ඇති K ට සමාන අයිතම ගණන ප්‍රතිදානය කිරීම අපේක්ෂා කෙරේ. ලැයිස්තුවෙහි සූචිය (index) 0න් ආරම්භ වේ. ගැලීම් සටහනෙහි P සහ Q ලෙස ඇති ලේබල හිස්ව ඇති බව එනම් කිසිවක් නිශ්චිතව දක්වා නොමැති බව සැලකිය යුතු ය.</p>[DIAGRAM:2019-p1-q32]<p>ඇල්ගොරිතමය නිවැරදිව ක්‍රියාත්මක වීම සඳහා P නම් හිස්තැනට කුමක් ඇතුළත් කළ යුතු ද?</p>`,
          questionNumber: 32,
          options: ["n = n-1", "n = n+1", "count = count + 1", "count = count + i", "count = count + n"],
          correctAnswer: 3,
          relatedNoteId: "note-9-3-0",
        },
        {
          id: "pq-2020-p1-33",
          questionNumber: 33,
          content: "<p>ඇල්ගොරිතමය නිවැරදිව ක්‍රියාත්මක වීම සඳහා Q නම් හිස්තැනට කුමක් ඇතුළත් කළ යුතු ද?</p>[DIAGRAM:2019-p1-q32]",
          options: ["i < n ද?", "i = n ද?", "count < n ද?", "count < K ද?", "n > 0 ද?"],
          correctAnswer: 1,
          relatedNoteId: "note-9-3-0",
        },
        {
          id: "pq-2020-p1-34",
          content: `<p>පහත I, II සහ III මගින් දැක්වෙන පයිතන් ක‍්‍රමලේඛ සලකන්න.</p><p>I</p>[CODE:python]L = [int(x) for x in input().split()]
K = int(input())
count = 0
for i in range(len(L)):
  if (L[i]== K):
    count = count + 1
print(count)[/CODE]<p>II</p>[CODE:python]L = input().split()
K = input()
count = 0
n = len(L)
for i in range(n):
  if (L[i]== K):
    count = count + i
print(count)[/CODE]<p>III</p>[CODE:python]L = [int(x) for x in input().split()]
K = int(input())
count = 0
i = 0
while (i < len(L)):
  if (L[i]== K):
    count = count + 1
  i = i + 1
print(count)[/CODE]<p>ඉහත කුමන ක්‍රමලේඛය/ක්‍රමලේඛ මගින් දී ඇති ඇල්ගොරිතමය ක්‍රියාත්මක වන්නේ ද?</p>`,
          questionNumber: 34,
          options: ["I මගින් පමණි", "II මගින් පමණි", "I සහ II මගින් පමණි", "I සහ III මගින් පමණි", "A, B සහ C සියල්ලම මගින්"],
          correctAnswer: 4,
          relatedNoteId: "note-9-3-0",
        },
        {
          id: "pq-2020-p1-35",
          content: `<p>පහත දැක්වෙන පයිතන් කේතයෙහි ආදානය 17 වූ විට ප්‍රතිදානය කුමක් ද?</p>[CODE:python]n = float(input())
m = (n // (n % 5)) ** 3
print(m)[/CODE]`,
          questionNumber: 35,
          options: ["24.0", "25.5", "512.0", "614.125", "දෝෂ පණිවුඩයක්"],
          correctAnswer: 3,
          relatedNoteId: "note-9-7-0",
        },
        {
          id: "pq-2020-p1-36",
          questionNumber: 36,
          content: "<p>යම් පයිතන් ක්‍රමලේඛයක S යනු තන්තුවක් (string) ද, L යනු ලැයිස්තුවක් (list) ද, T යනු උපලැකියනයක් (tuple) ද වේ. ඒ එක එකෙහි දිග (length) 10 කි.<br/>පහත පයිතන් ප්‍රකාශ සලකන්න.<br/>I. S[2] = '2'<br/>II. L[2] = '2'<br/>III. T[2] = '2'<br/>ඉහත ප්‍රකාශ තුනෙන් කවරක් දෝෂයක් ජනනය (generate) කරනු ලබයි ද?</p>",
          options: ["I පමණි", "II පමණි", "I සහ II පමණි", "I සහ III පමණි", "I, II සහ III සියල්ලම"],
          correctAnswer: 4,
          relatedNoteId: "note-9-10-0",
        },
        {
          id: "pq-2020-p1-37",
          content: `<p>පහත දැක්වෙන පයිතන් කේත ඛණ්ඩයෙහි ප්‍රතිදානය කුමක් ද?</p>[CODE:python]S = "corona virus pandemic"
V = "aeiou"
count = 0
for i in range(len(S)):
  if (S[i] in V):
    count = count + 1
print(count)[/CODE]`,
          questionNumber: 37,
          options: ["0", "5", "8", "19", "21"],
          correctAnswer: 3,
          relatedNoteId: "note-9-10-0",
        },
        {
          id: "pq-2020-p1-38",
          content: `<p>පහත දැක්වෙන පයිතන් කේතය ක්‍රියාත්මක කළ විට ප්‍රතිදානය කුමක් වේ ද?</p>[CODE:python]x = 1
def myfunc(p, q):
  global x
  p, q = q, p
  x = x + p
myfunc(x,3)
print(x)[/CODE]`,
          questionNumber: 38,
          options: ["1", "2", "3", "4", "දෝෂ පණිවුඩයක්"],
          correctAnswer: 4,
          relatedNoteId: "note-9-9-0",
        },
        {
          id: "pq-2020-p1-39",
          content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ආදානය 100 විට, ප්‍රතිදානය කුමක්ද?</p>[CODE:python]n = int(input())
if (n > 0):
  m = "Z"
  if (n > 10):
    if (n > 100):
      m = "A"
    elif (n < 50):
      m = "B"
    else:
      m = "C"
  else:
    m = "D"
print(m)[/CODE]`,
          questionNumber: 39,
          options: ["A", "B", "C", "D", "Z"],
          correctAnswer: 3,
          relatedNoteId: "note-9-8-4",
        },
        {
          id: "pq-2020-p1-40",
          content: `<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක්ද?</p>[CODE:python]x = 1
y = 100
while (x < 100):
  y = y - x
  x = x + 1
  if (x + y) < 90:
    break
print(y)[/CODE]`,
          questionNumber: 40,
          options: ["100", "85", "79", "72", "7"],
          correctAnswer: 2,
          relatedNoteId: "note-9-8-5",
        },
        {
          id: "pq-2020-p1-41",
          content: `<p>පහත දැක්වෙන පයිතන් ක්‍රමලේඛය සලකන්න.</p>[CODE:python]f1 = open("inFile.txt", "r")
f2 = open("outFile.txt", "w")
checkString = "No"
for line in f1:
  if (checkString not in line):
    f2.write(line)
f1.close()
f2.close()[/CODE]<p>ඉහත ක්‍රමලේඛය සම්බන්ධයෙන් පහත කවර ප්‍රකාශ සත්‍ය වේ ද?<br/>A - ආදාන ගොනුවේ (inFile.txt) අන්තර්ගතය, වරකට එක පේළිය බැගින්, ලූපයක් තුළ පරීක්ෂාවකට බඳුන් වේ (processed).<br/>B - එක ගොනුවක මුළු අන්තර්ගතය, තවත් ගොනුවක ලියැවේ.<br/>C - ගොනු දෙකෙන් එක ගොනුවක් හෝ නොමැති විට, ක්‍රමලේඛය එහි මුල් පේළි දෙක ක්‍රියාත්මක කිරීමේදී නතර වී ඉවත්වීම (stop and exit) සිදු වේ.</p>`,
          questionNumber: 41,
          options: ["A පමණි", "B පමණි", "A සහ B පමණි", "A සහ C පමණි", "A, B සහ C සියල්ලම"],
          correctAnswer: 4,
          relatedNoteId: "note-9-11-0",
        },
        {
          id: "pq-2020-p1-42",
          questionNumber: 42,
          content: "<p>පහත කවර HTML උසුලන, නිර්වචන ලැයිස්තුවක් (definition list) අර්ථ දැක්වීමට භාවිත වේ ද?</p>",
          options: ["<dl>, <dd>, <li>", "<dl>, <dt>, <dd>", "<dl>, <td>, <dd>", "<dl>, <th>, <dd>", "<dl>, <th>, <td>"],
          correctAnswer: 2,
          relatedNoteId: "note-10-4-0",
        },
        {
          id: "pq-2020-p1-43",
          questionNumber: 43,
          content: "<p>පෝරමයක fieldset කාණ්ඩයක මාතෘකාව (caption) දැක්වීම සඳහා පහත කවර HTML උසුලනය භාවිත වේ ද?</p>",
          options: ["<caption>", "<head>", "<label>", "<legend>", "<title>"],
          correctAnswer: 4,
          relatedNoteId: "note-10-3-0",
        },
        {
          id: "pq-2020-p1-44",
          content: `<p>පහත PHP කේත කොටසෙන් බලාපොරොත්තු වන ප්‍රතිදානය කුමක් ද?</p>[CODE:php]<?php
$one = "Welcome";
$two = "2020";
echo $one.$two ;
?>[/CODE]`,
          questionNumber: 44,
          options: ["Welcome.2020", "Welcome2020", "Welcome 2020", "Welcome;2020;", "Welcome.2020;"],
          correctAnswer: 2,
          relatedNoteId: "note-10-7-0",
        },
        {
          id: "pq-2020-p1-45",
          questionNumber: 45,
          content: "<p>වෙබ් පිටුවක බාගත කිරීමේ වේගයට (downloading speed) පහත කවරක් අවම ලෙස බලපායි ද?</p>",
          options: ["වෙබ් අතරික්සුවේ (browser) හැකියාව (capability)", "වෙබ් පිටුවේ ඇති අධිසම්බන්ධක (hyperlinks) ගණන", "වෙබ් පිටුවේ ඇති අනුරූප (image) ගණන සහ ඒවායේ විශාලත්ව", "වෙබ් පිටුව ගබඩා කර ඇති සේවාදායක පරිගණකයේ සැකසීම් බලය", "වෙබ් පිටුව වෙත පිවිසීමට භාවිත කරන අන්තර්ජාල සම්බන්ධතාවයේ කලාප පළල"],
          correctAnswer: 2,
          relatedNoteId: "note-10-7-0",
        },
        {
          id: "pq-2020-p1-46",
          content: `<p>පහත කේතය සම්බන්ධයෙන්, දී ඇති කවර වගන්තියක් සත්‍ය වේ ද?</p>[CODE:html]<style>
.title {
text-align: center;
color: blue;
}
</style>[/CODE]`,
          questionNumber: 46,
          options: ["ඉන් අභ්‍යන්තර විලාසයක් (internal style) අර්ථ දැක්වෙන අතර එය CSS ‘class’ සංකල්පය භාවිත කරයි.", "ඉන් අභ්‍යන්තර විලාසයක් අර්ථ දැක්වෙන අතර එය CSS ‘group’ සංකල්පය භාවිත කරයි.", "ඉන් පේළිගත විලාසයක් (inline style) අර්ථ දැක්වෙන අතර එය CSS ‘group’ සංකල්පය භාවිත කරයි.", "කේතය තුළ දැක්වෙන විලාස, එක් අවයව (element) ප්‍රවර්ගයකට පමණක් භාවිත කළ හැකි ය.", "එය CSS ‘Id’ සංකල්පයට උදාහරණයක් වන අතර Id නාමය ‘title’ වේ."],
          correctAnswer: 1,
          relatedNoteId: "note-10-5-0",
        },
        {
          id: "pq-2020-p1-47",
          content: `<p>පහත HTML කේත පේළිය සලකන්න:<br/><code>&lt;a href="#PartA"&gt; Go to Part A &lt;/a&gt;</code><br/>ඉහත කේත පේළියේ ප්‍රතිඵලය පහත වගුවේ කුමන පේළියෙන් විස්තර කෙරේ ද?</p>`,
          questionNumber: 47,
          options: ["#PartA | \"Go to Part A\" ලෙස නම් කළ නව වෙබ් පිටුවකට", "#PartA | \"Go to Part A\" Id ලෙස නම් කළ එම වෙබ් පිටුවේම වෙනත් කොටසකට", "Go to Part A | \"#PartA\" ලෙස නම් කළ නව වෙබ් පිටුවකට", "Go to Part A | \"#PartA\" Id ලෙස නම් කළ එම වෙබ් පිටුවේම තවත් කොටසකට", "Go to Part A | \"Part A\" Id ලෙස නම් කළ එම වෙබ් පිටුවේම තවත් කොටසකට"],
          correctAnswer: 5,
          relatedNoteId: "note-10-4-0",
        },
        {
          id: "pq-2020-p1-48",
          questionNumber: 48,
          content: "<p>e-වාණිජ්‍යය සම්බන්ධයෙන් පහත කවර වගන්තියක් සත්‍ය වේ ද?<br/>A - කිසියම් භාණ්ඩයක් විවිධ e-වාණිජ්‍යය අඩවිවල විවිධ මිල ගණන්වලට තිබිය හැකි ය.<br/>B - භාණ්ඩ භාරගන්නා අවස්ථාවෙහි මුදල් ගෙවීමට ඉඩ දීමෙන්, පාරිභෝගිකයන්ට e-වාණිජ්‍යය අඩවිය හරහා තමන් මිලදීගත් භාණ්ඩවල තත්ත්වය පරීක්ෂා කළ හැකි ය.<br/>C - සඳහන් වන මිලට අමතරව ප්‍රවාහන හා සේවා ගාස්තු ලෙස අමතර මිලක් ඇතුළත් කළ හැකි ය.</p>",
          options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "A, B සහ C සියල්ලම"],
          correctAnswer: 4,
          relatedNoteId: "note-12-1-0",
        },
        {
          id: "pq-2020-p1-49",
          questionNumber: 49,
          content: "<p>පහත දෑ සලකන්න.<br/>A - අහසෙහි වළාකුළු ඇතිවීම<br/>B - ජීවීන්ගේ පරිණාමය<br/>C - මිනිස් මොළයේ නියුරෝන ක්‍රියාකාරිත්වය<br/>ජෛව ප්‍රේරිත පරිගණනය (bio-inspired computing) සඳහා ඉහත කවරක් භාවිත කළ හැකි ද?</p>",
          options: ["A පමණි", "B පමණි", "C පමණි", "A සහ C පමණි", "B සහ C පමණි"],
          correctAnswer: 5,
          relatedNoteId: "note-13-3-0",
        },
        {
          id: "pq-2020-p1-50",
          questionNumber: 50,
          content: "<p>ක්වොන්ටම් පරිගණනය (quantum computing) සම්බන්ධයෙන් පහත කවරක් නිවැරදි වේ ද?<br/>A - ක්වොන්ටම් පරිගණනයේ දී, ක්වොන්ටම් භෞතික විද්‍යාවේ මූලධර්ම යෙදවේ.<br/>B - ක්වොන්ටම් පරිගණනයේ තොරතුරු ඒකකය ලෙස ක්වොන්ටම් බිටු (qubits) භාවිත වේ.<br/>C - ක්වොන්ටම් පරිගණක මනුෂ්‍ය පරිශීලකයන්ට අහිතකර විකිරණ පිට කරයි.</p>",
          options: ["A පමණි", "B පමණි", "C පමණි", "A සහ B පමණි", "A, B සහ C සියල්ලම"],
          correctAnswer: 4,
          relatedNoteId: "note-13-3-0",
        }
      ]
    }
  };

    
