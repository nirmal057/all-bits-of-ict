
import type { Paper } from "../../types";

export const paper2023: Paper = {
    id: "past-paper-2023",
    title: "2023 A/L ICT Paper I",
    year: 2023,
    subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
    subjectCode: 20,
    time: "පැය දෙකයි",
    confidentiality: "රහස්‍යයි",
    content: {
      title: "Paper I",
      instructions: "* මෙම ප්‍රශ්න පත්‍රයේ සියලුම ප්‍රශ්නවලට පිළිතුරු සපයන්න.\n* පිළිතුරු පත්‍රයෙහි නියමිත ස්ථානයේ ඔබගේ විභාග අංකය ලියන්න.\n* පිළිතුරු පත්‍රයේ පිටුපස ඇති උපදෙස් ද කියවා බලන්න. එම උපදෙස් ප්‍රවේශමෙන් පිළිපදින්න.\n* 1 සිට 50 දක්වා එක් එක් ප්‍රශ්නය සඳහා, (1), (2), (3), (4), (5) යන විකල්ප අතුරින් නිවැරදි හෝ වඩාත් සුදුසු පිළිතුර තෝරා පිළිතුරු පත්‍රයේ පිටුපස ඇති උපදෙස් අනුව, ඔබේ පිළිතුර (x) ලකුණකින් සලකුණු කරන්න.\n* ගණක යන්ත්‍ර භාවිතය තහනම්.",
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
          options: ["සංඛ්‍යාංකකයක් (digitizer)", "බාහිර (external) දෘඪ තැටියක් භාවිත කිරීම", "ස්පර්ශක (touch) තිරයක් භාවිත කිරීම", "චුම්භක තීරු (magnetic stripe) කියවනයක් භාවිත කිරීම", "තීරු කේත (bar code) තාක්ෂණය භාවිත කිරීම"],
          correctAnswer: 5,
          relatedNoteId: "note-1-3-1"
        },
        {
            id: "pq-2023-p1-42",
            questionNumber: 42,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් ද?</p>[CODE:python]def myfunc(text):\n  x = text.split()\n  return x[0], x[-1]\n\nmytext = \"An apple a day keeps the doctor away\"\ny, z = myfunc(mytext)\nprint(y, \"-\", z)[/CODE]",
            options: ["An - away", "An - day", "away - An", "apple - doctor", "day - An"],
            correctAnswer: 1,
            relatedNoteId: "note-9-10-0",
        },
        {
            id: "pq-2023-p1-43",
            questionNumber: 43,
            content: "<p>පහත දැක්වෙන පයිතන් කේත ඛණ්ඩයේ ප්‍රතිදානය කුමක් ද?</p>[CODE:python]list1 = [5, 1, 8, 9, 2]\ni = 0\nwhile True:\n  if list1[i] % 2 == 0:\n    break\n  print(list1[i], end = ' ')\n  i += 1[/CODE]",
            options: ["5 1", "5 1 8", "5 1 9", "5 1 8 9 2", "No output"],
            correctAnswer: 1,
            relatedNoteId: "note-9-8-7",
        },
        {
            id: "pq-2023-p1-44",
            questionNumber: 44,
            content: "<p>පහත දැක්වෙන පයිතන් කේතය ක්‍රියාත්මක කළ විට එහි ප්‍රතිදානය කුමක් ද?</p>[CODE:python]data = {1:\"A\", 2:\"B\", 3:\"C\"}\nvalue = data.pop(2)\nprint(value, len(data))[/CODE]",
            options: ["A 2", "A 3", "B 2", "B 3", "C 2"],
            correctAnswer: 3,
            relatedNoteId: "note-9-10-0",
        },
        {
            id: "pq-2023-p1-45",
            questionNumber: 45,
            content: "<p>පහත දැක්වෙන පයිතන් කේතයේ ප්‍රතිදානය කුමක් ද?</p>[CODE:python]count = 1\nfor i in range(1, 4):\n  for j in range(1, 4):\n    if i == j:\n      continue\n    count += 1\nprint(count)[/CODE]",
            options: ["1", "4", "6", "7", "10"],
            correctAnswer: 4,
            relatedNoteId: "note-9-8-7",
        }
      ]
    }
  };
    


    
