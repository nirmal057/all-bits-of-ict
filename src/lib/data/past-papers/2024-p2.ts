import type { Paper, StructuredQuestion } from "../../types";

const partA: StructuredQuestion[] = [
    {
        id: "pq-2024-p2-1a",
        questionNumber: "1.(a)",
        content: `
(i) වෙබ් අතරික්සුවක (browser) පෙන්වන, දී ඇති HTML කේතයේ ප්‍රතිදානය පහත කොටුවේ අඳින්න.
[CODE:html]
<html>
    <head><title>My Web Page</title></head>
    <body>
        <table border="1" style="width:100%">
            <caption><b>Student Marks</b></caption>
            <tr><th>Student Name</th><th>Marks</th></tr>
            <tr><td>Kamal</td><td>80</td></tr>
            <tr><td>Nimal</td><td>95</td></tr>
        </table>
    </body>
</html>
[/CODE]
(ii) ඉහත (i) හි HTML කේතයේ, වගුවේ මායිම් (borders) නොපෙන්වීමට අවශ්‍ය වෙනස්කම ලියන්න.`,
        totalMarks: 2
    },
    {
        id: "pq-2024-p2-1b",
        questionNumber: "1.(b)",
        content: `
(i) HTML පෝරමයක (form), ‘password’ වර්ගයේ ආදාන පාලකයක් (input control) භාවිතයේ වාසිය කුමක් ද?
(ii) පහත කේතය මගින් නිපදවෙන පෝරමය අඳින්න.
[CODE:html]
<form>
    <input type="radio" id="CSharp" name="fav_language" value="CSharp">
    <label for="CSharp">CSharp</label><br>
    <input type="radio" id="Java" name="fav_language" value="Java">
    <label for="Java">Java</label><br>
    <input type="radio" id="Python" name="fav_language" value="Python">
    <label for="Python">Python</label>
</form> 
[/CODE]`,
        totalMarks: 3
    },
    {
        id: "pq-2024-p2-1c",
        questionNumber: "1.(c)",
        content: `<p>P, Q, R සහ S ලේබල සඳහා සුදුසු ආදේශක දී ඇති ලැයිස්තුවෙන් තෝරා ලියන්න.</p>
        <p><b>ලැයිස්තුව:</b> { file, line, break, continue, 0, 1, 2, 3 }</p>
        [CODE:python]
P = open('exports_imports.txt','r')
while True:
  Q = P.readline()
  if not Q:
    R
  item = Q.split()
  if item[S] == "E":
    print(item[0],":",item[2])
P.close()
[/CODE]`,
        totalMarks: 2
    },
    {
        id: "pq-2024-p2-2d",
        questionNumber: "2.(d)",
        content: `පහත සඳහන් දෑ සලකන්න.
A - ජංගම දුරකථන අංකයක්
B - පුද්ගලයකුගේ ඇඟිලි සලකුණ
C - වාහනයක චැසි අංකය
ඉහත සඳහන් ඒවා අතුරින්, ජෛවමිතික (biometric) සත්‍යාපනය සඳහා භාවිත කළ හැක්කේ කවරක් ද?`,
        totalMarks: 1,
        relatedNoteId: "note-1-7-2"
    },
    {
        id: "pq-2024-p2-2e",
        questionNumber: "2.(e)",
        content: `පහත සඳහන් දෑ සලකා බලන්න.
A - මෘදුකාංග චෞරත්වය (piracy)
B - ග්‍රන්ථ චෞරත්වය (plagiarism)
C - තතුබෑම (phishing)
ඉහත සඳහන් ඒවා අතුරින්, බුද්ධිමය දේපළවලට අදාළ නීතිමය සහ සදාචාරාත්මක ගැටලුවලට අයත් වන්නේ කවරක් ද?`,
        totalMarks: 1,
        relatedNoteId: "note-1-7-2"
    }
];

export const paper2024_p2: Paper = {
    id: "past-paper-2024-p2",
    title: "A/L ICT Paper II - 2024",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2024,
    subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
    subjectCode: 20,
    time: {
        sinhala: "පැය තුනයි",
        tamil: "மூன்று மணித்தியாலம்",
        english: "Three hours"
    },
    content: {
      title: "Paper II",
      partA: {
        title: "Part A - ව්‍යුහගත රචනා",
        instructions: "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න.",
        questions: partA
      },
      partB: {
        title: "Part B - රචනා",
        instructions: "ඕනෑම ප්‍රශ්න හතරකට පමණක් පිළිතුරු සපයන්න.",
        questions: [
            {
                id: "pq-2024-p2-5",
                questionNumber: "5",
                content: `
(a) පහත පරිපථය සඳහා සම්පූර්ණ සත්‍යතා වගුව අඳින්න.
[DIAGRAM:2024-p2-q5a]
(b) පහත බූලීය ප්‍රකාශය එහි සරලතම ආකාරයෙන් ලියා දක්වන්න.
(A + B) • (A + B̅) + AB̅
(c) A, B සහ C නම් වූ ආදාන තුනකින් යුත් පරිපථයක ආදාන දෙකක් හෝ තුනක් හෝ, ඉන් එක එකක් 1 විට, Z ප්‍රතිදානය 1 විය යුතු ය. කිසිම ආදානයක් 1 නොවන විට සහ ආදාන එකක් පමණක් 1 විට, ප්‍රතිදානය 0 විය යුතු ය.
(i) ඉහත පරිපථය සඳහා සම්පූර්ණ සත්‍යතා වගුව අඳින්න.
(ii) ඉහත පරිපථයට අදාල කානෝ සිතියම පහත ආකෘතිය පරිදි සම්පූර්ණ කරන්න.
[DIAGRAM:2024-p2-q5c-ii]
(iii) Z ප්‍රතිදානය සඳහා ගුණිතවල එකතුවෙහි (sum-of-products) වඩාත් සරලතම ප්‍රකාශය කානෝ සිතියම භාවිතයෙන් ව්‍යුත්පන්න කරන්න. ලූප (loops) පැහැදිලිව කානෝ සිතියමේ පෙන්වන්න.
(iv) ඉහත (iii) හි ලබා ගත් සරලතම ප්‍රකාශය සඳහා, AND, NOT සහ OR ද්වාර පමණක් භාවිත කෙරෙන තාර්කික පරිපථයක් ඇඳ දක්වන්න.
(d) (i) අංකිත පරිපථවල අර්ධාකලකයේ (half adder) භාවිතය පහදන්න.
(ii) අංකිත පරිපථවල මතක මූලයක් (memory element) ලෙස පිළිපොළක් (flip-flop) ක්‍රියා කරන අයුරු විස්තර කරන්න. එය සංයෝජන (combinational) තර්කන ද්වාරවලින් වෙනස් වන අයුරු පහදන්න.
(iii) පූර්ණාකලක (full adder) පරිපථයක සත්‍යතා වගුව අඳින්න.`,
                totalMarks: 15
            }
        ]
      }
    }
  };