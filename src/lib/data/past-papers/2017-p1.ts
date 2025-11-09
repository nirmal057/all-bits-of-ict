
import type { Paper } from "../../types";

export const paper2017_p1: Paper = {
    id: "past-paper-2017-p1",
    title: "A/L ICT Paper I - 2017",
    examName: {
        sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
        tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
        english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2017,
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
        instructions: "* සියලුම ප්‍රශ්නවලට පිළිතුරු සපයන්න.\n* පිළිතුරු පත්‍රයේ නියමිත ස්ථානයේ ඔබේ විභාග අංකය ලියන්න.\n* පිළිතුරු පත්‍රයේ පිටුපස දී ඇති උපදෙස් ද සැලකිල්ලෙන් කියවා පිළිපදින්න.\n* 1 සිට 50 තෙක් එක් එක් ප්‍රශ්නයට (1),(2),(3),(4),(5) යන පිළිතුරුවලින් නිවැරදි හෝ ඉතාමත් ගැළපෙන හෝ පිළිතුර තෝරාගෙන, එය, පිළිතුරු පත්‍රයේ පිටුපස දැක්වෙන උපදෙස් පරිදි කතිරයක් (x) යොදා දක්වන්න.\n* ගණක යන්ත්‍ර භාවිතයට ඉඩ දෙනු නොලැබේ.",
        questions: [
            {
                id: "pq-2017-p1-1",
                questionNumber: 1,
                content: "<p>ආචිත ක්‍රම ලේඛ (stored program) සංකල්පය මුලින් ම යෝජනා කළේ කවුරුන් විසින් ද?</p>",
                options: ["Ada Augusta", "Charles Babbage", "Howard Aiken", "Blaise Pascal", "Von Neumann"],
                correctAnswer: 5,
                relatedNoteId: "note-2-2-1"
            },
            {
                id: "pq-2017-p1-2",
                questionNumber: 2,
                content: "<p>පහත දැක්වෙන උපාංග අතුරෙන් පරිගණකයක මධ්‍යම සැකසුම් ඒකකයට (CPU) පිටතින් සාමාන්‍යයෙන් දැකිය හැක්කේ කුමක් ද?</p>",
                options: ["RAM", "පාලන ඒකකය (Control Unit)", "ALU", "පොදුකාර්ය රෙජිස්තර", "L1 නිහිත මතකය (Cache memory)"],
                correctAnswer: 1,
                relatedNoteId: "note-2-2-2"
            },
            {
                id: "pq-2017-p1-3",
                questionNumber: 3,
                content: "<p>නිඛිලයක්, බිටු 8කින් නිරූපණය කරන්නේ නම්, -45 නිරූපණය කරන 2 හි අනුපූරකය කුමක් ද?</p>",
                options: ["11010011", "10110011", "11001101", "00101111", "00101101"],
                correctAnswer: 4,
                relatedNoteId: "note-3-1-3"
            },
            {
                id: "pq-2017-p1-4",
                questionNumber: 4,
                content: "<p>වෙබ් ප්‍රකාශනය සඳහා තවත් නමක් වන්නේ පහත දැක්වෙන දැ අතුරෙන් කුමක් ද?</p>",
                options: ["මාර්ග අපගත ප්‍රකාශනය", "පරිගණක ප්‍රකාශනය", "මාධ්‍ය ප්‍රකාශනය", "මාර්ගගත ප්‍රකාශනය", "ස්ව ප්‍රකාශනය"],
                correctAnswer: 4,
                relatedNoteId: "note-10-7-0"
            },
            {
                id: "pq-2017-p1-5",
                questionNumber": 5,
                content: "<p>පහත සඳහන් ද්විතීයික ආචයන උපක්‍රම ඇතුරෙන් වේගවත් ම දත්ත ප්‍රවේශය ලබා දෙන උපක්‍රමය ලෙස සාමාන්‍යයෙන් සලකනු ලබන්නේ කුමක් ද?</p>",
                options: ["සුසංහිත තැටිය (Compact Disc)", "අංකිත බහු නිපුන තැටිය (Digital Versatile Disc)", "අභ්‍යන්තර දෘඪ ඩිස්කය (Internal hard disk)", "චුම්බකිත පටිය (Magnetic tape)", "නම්‍ය ඩිස්කය (Floppy disk)"],
                correctAnswer: 3,
                relatedNoteId: "note-2-4-0"
            },
            {
                id: "pq-2017-p1-6",
                questionNumber": 6,
                content: "<p>පුද්ගල පරිගණක බලගැන්වීම (boot-up) සඳහා සාමාන්‍යයෙන් භාවිත කරනුයේ පහත දැක්වෙන දැ අතුරෙන් කවරක් ද?</p>",
                options: ["ස්ථිරාංග (Firmware)", "අනිෂ්ට මෘදුකාංග (Malware)", "වෙළඳ මෘදුකාංග (Adware)", "කප්පම් මෘදුකාංග (Ransomware)", "ජීවාංග (Liveware)"],
                correctAnswer": 1,
                relatedNoteId: "note-1-3-2"
            },
            {
                id: "pq-2017-p1-7",
                questionNumber": 7,
                content: "<p>පුද්ගල පරිගණකයක අනුපූරක ලෝහ ඔක්සයිඩ අර්ධ සන්නායක මතකයේ (CMOS) ප්‍රධාන භාවිතයක් වන්නේ පහත දැක්වෙන දෑ අතුරෙන් කුමක් ද?</p>",
                options: [
                    "සැකසීම සඳහා ආදාන තබා ගැනීම",
                    "මෙහෙයුම් සඳහා උපදෙස් රඳවා ගැනීම",
                    "මෙහෙයුම් පද්ධතිය ප්‍රවේශනය (loading) සඳහා අවකාශ ලබා දීම",
                    "ප්‍රතිදානය සඳහා තොරතුරු තබා ගැනීම",
                    "බල ගැන්වීමේ ක්‍රියාවලිය සඳහා මූලික ආදාන ප්‍රතිදාන පද්ධතියේ (Basic Input Output System) කට්ටල් අංග (settings) තබා ගැනීම"
                ],
                correctAnswer": 5,
                relatedNoteId: "note-2-4-2"
            },
            {
                id: "pq-2017-p1-8",
                questionNumber": 8,
                content: "<p>පුද්ගල පරිගණකයක් තුළ අන්තර් ක්‍රියාකාරී නොවන කාර්ය (non-interactive jobs) අනුක්‍රමයක් පරිශීලකයාට සාපේක්ෂව ක්‍රියාත්මක කිරීම හඳුන්වනු ලබනුයේ,</p>",
                options: ["බහුකාර්ය (multitasking) ලෙස ය.", "බහු පරිශීලක සැකසීම (multiuser processing) ලෙස ය.", "බහු සැකසීම (multiprocessing) ලෙස ය.", "කාණ්ඩ සැකසීම (batch processing) ලෙස ය.", "මාර්ගගත සැකසීම (online processing) ලෙස ය."],
                correctAnswer": 4,
                relatedNoteId: "note-1-5-3-1"
            },
            {
                id: "pq-2017-p1-9",
                questionNumber": 9,
                content: "<p>101111<sub>2</sub> ද්විමය සංඛ්‍යාවට තුල්‍ය වන්නේ පහත දැක්වෙන සංඛ්‍යා අතුරෙන් කවරක් ද?</p>",
                options: ["57<sub>8</sub>", "57<sub>16</sub>", "57<sub>10</sub>", "59<sub>16</sub>", "5F<sub>16</sub>"],
                correctAnswer": 2,
                relatedNoteId: "note-3-1-2"
            },
            {
                id: "pq-2017-p1-10",
                questionNumber": 10,
                content: "<p>5D<sub>16</sub> + 10111<sub>2</sub> =</p>",
                options: ["73<sub>8</sub>", "75<sub>16</sub>", "116<sub>8</sub>", "163<sub>8</sub>", "164<sub>8</sub>"],
                correctAnswer": 2,
                relatedNoteId: "note-3-1-2"
            },
            {
                id: "pq-2017-p1-11",
                questionNumber": 11,
                content: "<p>9.25<sub>10</sub> හි ද්විමය නිරූපණය කුමක් ද?</p>",
                options: ["1110011101", "00001001.01", "0000100101", "1000100101", "10001001.01"],
                correctAnswer": 5,
                relatedNoteId: "note-3-1-2"
            },
            {
                id: "pq-2017-p1-12",
                questionNumber": 12,
                content: "<p>මව් පුවරුව මත ඇති ................... පරිගණකයක ක්‍රියාකාරිත්වය විදැහීම (expand) සඳහා භාවිත කරයි. ඉහත වගන්තියේ හිස්තැන පිරවීම සඳහා වඩාත් සුදුසු වන්නේ පහත සඳහන් කවරක් ද?</p>",
                options: ["බසය (Bus)", "ඔරලෝසුව (Clock)", "RAM", "විවරය (Slot)", "ROM"],
                correctAnswer": 4,
                relatedNoteId: "note-2-2-2"
            },
            {
                id: "pq-2017-p1-13",
                questionNumber": 13,
                content: "<p>පහත දැක්වෙන HTML කේතය සලකන්න:</p>[CODE:html]<html>\n<head>\n  <title>Countries</title>\n</head>\n<body>\n  <p><!-- <h1> Sri Lanka </h1> --></p>\n</body>\n</html>[/CODE]<p>ඉහත කේතය විදැහු කිරීමෙන් ලැඛෙන සංදර්ශනය නිවැරදිව විස්තර කෙරෙනුයේ පහත සඳහන් කවරකින් ද?</p>",
                options: [
                    "“Country” පාඨය මාතෘකා තීරයේ (title bar) හා “Sri Lanka” පාඨය ශීර්ෂයක් (header) ලෙස දිස් වේ.",
                    "“Sri Lanka” පාඨය මාතෘකා තීරයේ හා “Country” පාඨය ශීර්ෂයක් ලෙස දිස් වේ.",
                    "“Country” පාඨය මාතෘකා තීරයෙහි දිස් වේ.",
                    "\"<!--<h1> Sri Lanka </h1>-->” පාඨය මාතෘකා තීරයෙහි දිස් වේ.",
                    "“<!--<h1> Sri Lanka </h1>-->” පාඨය වෙබ් පිටුවේ කයේ (body) දිස් වේ."
                ],
                correctAnswer": 3,
                relatedNoteId: "note-10-3-0"
            },
            {
                id: "pq-2017-p1-14",
                questionNumber": 14,
                content: "<p>පහත දැක්වෙන HTML පෝරමයක ඇති “Submit” බොත්තම සලකා බලන්න:</p><pre>Submit</pre><p>පහත දැක්වෙන කුමන උසුලනය/මූලාංගය ඉහත දැක්වෙන “Submit” ඛොත්තමෙන් බලාපොරොත්තු වන කාර්යය නිවැරදිව ක්‍රියාවට නංවයි ද?</p>",
                options: [
                    "<input type = \"submit\" value = \"Submit\">",
                    "<input type = \"button\" value = \"Submit\">",
                    "<button type = \"button\" >Submit</button>",
                    "<button type = \"submit\"></button>",
                    "<button type = \"submit\" value = \"Submit\"></button>"
                ],
                correctAnswer": 1,
                relatedNoteId: "note-10-3-0"
            },
            {
                id: "pq-2017-p1-15",
                questionNumber": 15,
                content: "<p>පහත දැක්වෙන CSS නීති අතුරෙන් කුමක් “school.png” නම් ගොනුවේ ඇති අනුරුව වෙබ් පිටුවක පසුතලය ලෙස විදැහු කරයි ද?</p>",
                options: [
                    "body { background = \"school.png\"; }",
                    "body { background: url (\"school.png\"): }",
                    "body { background-image = \"school.png\"; }",
                    "body { background-image: \"school.png\"; }",
                    "body { background-image: url (\"school.png\"); }"
                ],
                correctAnswer": 5,
                relatedNoteId: "note-10-5-0"
            },
            {
                id: "pq-2017-p1-16",
                questionNumber": 16,
                content: "<p>විද්‍යුත් තැපැල් පද්ධතිවල තැපැල් සේවාදායකගෙන් පණිවිඩ ලබා ‌ගැනීම සඳහා තැපැල් සේවාග්‍රාහක භාවිත කරන නියමාවලිය වනුයේ,</p>",
                options: ["Simple Mail Transfer Protocol (SMTP).", "File Transfer Protocol (FTP).", "Internet Control Message Protocol (ICMP).", "Internet Message Access Protocol (IMAP).", "Telnet."],
                correctAnswer": 4,
                relatedNoteId: "note-6-9-0"
            },
            {
                id: "pq-2017-p1-17",
                questionNumber": 17,
                content: "<p>User Datagram Protocol (UDP) ජාල ප්‍රොටෝකෝලය ................... සඳහා භාවිත කළ හැකිය. ඉහත වගන්තියේ හිස්තැන පිරවීම සඳහා වඩාත් සුදුසු වන්නේ පහත සඳහන් කවරක් ද?</p>",
                options: [
                    "විශ්වසනීය සන්නිවේදනය (reliable communication)",
                    "සහතික කරන ලද ඛෙදා හැරීම",
                    "සම්බන්ධනාභිමුඛ සන්නිවේදනය (connection oriented communication)",
                    "ක්‍රමානුකූල ඛෙදා හැරීම (ordered delivery)",
                    "මංහසුරු අතර තත්ත්ව තොරතුරු හුවමාරු කිරීම"
                ],
                correctAnswer": 2,
                relatedNoteId: "note-6-8-0"
            },
            {
                id: "pq-2017-p1-18",
                questionNumber": 18,
                content: "<p>MAC ලිපින සම්බන්ධයෙන් පහත දැක්වෙන වගන්ති අතුරෙන් කවරක් නිවැරදි වේ ද?</p>",
                options: [
                    "සෑම ජාල උපාංගයකට ම අනන්‍ය MAC ලිපිනයක් ඇත.",
                    "සෑම ජාල සංග්‍රාහයකට ම (host) අනන්‍ය MAC ලිපිනයක් ඇත.",
                    "සෑම ජාල අතුරුමුහුණතකට ම (interface) අනන්‍ය MAC ලිපිනයක් ඇත.",
                    "එය උපාංගයක් ස්ථාපනය කරන අවස්ථාවේ දී පවරනු ලබයි.",
                    "එය මං හැසිරවීම සඳහා භාවිත කරයි."
                ],
                correctAnswer": 3,
                relatedNoteId: "note-6-6-0"
            },
            {
                id: "pq-2017-p1-19",
                questionNumber": 19,
                content: "<p>උපජාලයක පළමු සහ අවසාන IP ලිපින පිළිවෙළින් 192.192.48.0 සහ 192.192.63.255 වේ. මෙම උපජාලයේ උපජාල ආවරණය වන්නේ පහත දැක්වෙන දැ අතුරෙන් කුමක් ද?</p>",
                options: ["255.255.255.0", "255.255.192.0", "255.255.255.192", "255.255.240.0", "255.240.0.0"],
                correctAnswer": 2,
                relatedNoteId: "note-6-7-1"
            },
            {
                id: "pq-2017-p1-20",
                questionNumber": 20,
                content: "<p>172.16.48.200/24 යනු</p>",
                options: [
                    "B පන්තියේ ජාලයක සංග්‍රාහක ලිපිනයක් වේ.",
                    "C පන්තියේ ජාලයක ජාල ලිපිනයක් වේ.",
                    "172.16.48.0/24 උපජාලය තුළ සංග්‍රාහක ලිපිනයක් වේ.",
                    "සංග්‍රාහක 255 කින් යුත් උපජාලයක ජාල ලිපිනයක් වේ.",
                    "ජාල බිටු 8 කින් යුත් සංග්‍රාහක ලිපිනයක් වේ."
                ],
                correctAnswer": 3,
                relatedNoteId: "note-6-7-1"
            },
            {
                id: "pq-2017-p1-21",
                questionNumber": 21,
                content: "<p>TCP/IP පරිගණක ජාලය තුළ Transport Protocol Data Unit (TPDU) ලෙස සඳහන් වනුයේ,</p>",
                options: ["පැකට්ටුවක් ය.", "රාමුවක් (Frame) ය.", "කොටසක් (Segment) ය.", "කවුළුවක් (Window) ය.", "පණිවිඩයක් (Message) ය."],
                correctAnswer": 3,
                relatedNoteId: "note-6-8-0"
            },
            {
                id: "pq-2017-p1-22",
                questionNumber": 22,
                content: "<p>ස්වයංක්‍රීය ටෙලර් යන්ත්‍රයක ඇත්නම් කදිම (nice to have) කාර්යබද්ධ නොවන අවශ්‍යතාවයක් වඩාත් ම හොඳින් විස්තර කෙරෙන්නේ පහත දැක්වෙන කුමන වගන්තියෙන් ද?</p>",
                options: [
                    "පද්ධතිය පරිශීලකයින්ට මුදල් ආපසු ගැනීමේ පහසුකම ලබා දිය යුතුම ය.",
                    "පද්ධතිය පරිශීලකයින්ට මුදල් තැන්පත් කිරීමට ඉඩ දිය යුතු ය.",
                    "පද්ධතිය සියලු ම සන්නිවේදන සඳහා බිටු 256ක ගුප්ත කේතනය භාවිත කළ යුතුම ය.",
                    "පද්ධතිය ස්පර්ශ තිර (touch screen) අතුරුමුහුණතක් පරිශීලකයින්ට ලබා දිය යුතු ය.",
                    "පද්ධතිය තත්පර 5ක් තුළ දී මුදල් මුදාහැරිය යුතුම ය."
                ],
                correctAnswer": 4,
                relatedNoteId: "note-7-6-0"
            },
            {
                id: "pq-2017-p1-23",
                questionNumber": 23,
                content: "<p>අලෙවි තොරතුරු පද්ධතියක දත්ත ගැලීම් සටහනක දක්වා ඇති පහත සංකේතය ................... අඩංගු වූ ගෙවීම් තොරතුරු නිරූපණය කරයි.</p><pre>T1(M)    Payment</pre><p>ඉහත වගන්තියේ හිස්තැන පිරවීමට වඩාත් ම යෝග්‍ය වන්නේ පහත සඳහන් කවරක් ද?</p>",
                options: [
                    "ගොනු බන්දේසියක (file tray)",
                    "ඝන කඩදාසි ගොනුවක (cardboard file)",
                    "ගොනු කැබිනෙට්ටුවක (file cabinet)",
                    "දෘඪ ඩිස්කයක් තුළ ඇති දත්ත ගොනුවක",
                    "දෘඪ ඩිස්කයක් තුළ ඇති තාවකාලික දත්ත ගොනුවක"
                ],
                correctAnswer": 5,
                relatedNoteId: "note-1-5-5-1"
            },
            {
                id: "pq-2017-p1-24",
                questionNumber": 24,
                content: "<p>පහත දැක්වෙන දත්ත ගැලීම් සටහන් අතුරින් දත්ත ගැලීම් ආකෘතිකරණයෙහි නීතිවලට අනුකූලව නිවැරදි වන්නේ කුමක් ද?</p>[DIAGRAM:2017-p1-q24]<p>devnote: This question shows five different small Data Flow Diagrams (DFDs), each labeled from (1) to (5). The user must select the one that correctly follows DFD modeling rules. Each diagram shows entities (A, B, C) and data stores (M1), connected by data flow arrows. The differences are in the types of connections (e.g., entity to entity, entity to data store, etc.).</p>",
                options: ["(1)", "(2)", "(3)", "(4)", "(5)"],
                correctAnswer": 5,
                relatedNoteId: "note-7-6-0"
            },
            {
                id: "pq-2017-p1-25",
                questionNumber": 25,
                content: "<p>පහත ගැලීම් සටහන සලකන්න:</p>[DIAGRAM:2017-p1-q25]<p>devnote: A flowchart is shown. It starts, reads a value for 'x', then a decision block checks 'x = 0?'. If 'Yes', it prints 'Good' and ends. If 'No', it prints 'Bad' and then goes to a separate 'end' block.</p><p>ඉහත ගැලීම් සටහනේ ඇති දෝෂය කුමක් ද?</p>",
                options: [
                    "එහි ‘end’ සංකේත දෙකක් තිබීම",
                    "‘Print’ යනු වලංගු ඉඟි පදයක් (keyword) නොවීම",
                    "එහි ‘process’ කොටුවක් නොමැති වීම",
                    "එහි ‘Print’ සංකේත දෙකක් තිබීම",
                    "ගැලීම් දිශාවක් නිවැරදි නොවීම"
                ],
                correctAnswer": 1,
                relatedNoteId: "note-9-3-1"
            }
        ]
    }
}

    