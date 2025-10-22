import type { Paper } from "../../types";

export const paper2023_p2: Paper = {
    id: "past-paper-2023-p2",
    title: "2023 A/L ICT Paper II (2024)",
    year: 2023,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper II",
      partA: {
        title: "Part A - ව්‍යුහගත රචනා",
        instructions: "ප්‍රශ්න හතරටම පිළිතුරු මෙම පත්‍රයේම සපයන්න.",
        questions: [
            {
                id: "pq-2023-p2-1a",
                questionNumber: "1(a)",
                content: `<p>පහත සඳහන් HTML කේත ඛණ්ඩය වෙබ් අතරික්සුවක් (web browser) මගින් විදැහු (render) විට අපේක්ෂිත ප්‍රතිදානය අඳින්න.</p><pre><code>&lt;html&gt;\n&lt;body&gt;\n&lt;ul style="list-style-type:none;"&gt;\n    &lt;li&gt;Cricket&lt;/li&gt;\n    &lt;li&gt;Football&lt;/li&gt;\n    &lt;li&gt;Hockey&lt;/li&gt;\n&lt;/ul&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><p>සටහන: පහත කඩ ඉරිවලින් දක්වා ඇති කොටුව වෙබ් අතරික්සුවේ ප්‍රදර්ශන අවකාශය (display area) ලෙස සලකන්න.</p><div class="border-2 border-dashed rounded-lg p-4 mt-2 font-sans">Cricket<br>Football<br>Hockey</div>`,
                totalMarks: 2,
            },
            {
                id: "pq-2023-p2-1b",
                questionNumber: "1(b)",
                content: `<p>කථික තරගයක් සඳහා ලියාපදිංචිවීමේ පෝරමයක් (registration form) සහ එහි ලේබල කරන ලද HTML ප්‍රභවය (source) රූපය 1.1 සහ රූපය 1.2 මගින් පිළිවෙළින් දක්වා ඇත.</p>
                <div class="border rounded-lg p-4 my-4">
                  <h4 class="font-bold text-center">රූපය 1.1</h4>
                  <div class="max-w-md mx-auto border rounded-lg p-4 bg-background shadow-md mt-2">
                    <h1 class="text-xl font-bold text-center">Back to the nature!</h1>
                    <h2 class="text-lg text-center text-muted-foreground">Speech Competition</h2>
                    <h3 class="text-md font-semibold mt-4 mb-2">Registration form</h3>
                    <form class="space-y-4 text-sm">
                      <div><label>Name:</label> <input type="text" class="border rounded px-2 py-1 w-full bg-muted/50"/></div>
                      <div><label>Gender:</label> <input type="radio" /> Male <input type="radio" /> Female</div>
                      <div><label>District:</label> <select class="border rounded px-2 py-1 bg-muted/50 w-full"><option>Colombo</option></select></div>
                      <div><label>Email:</label> <input type="text" class="border rounded px-2 py-1 w-full bg-muted/50"/></div>
                      <div><input type="checkbox" /> Subscribe for newsletter?</div>
                      <div><button type="button" class="bg-gray-200 text-black px-4 py-1 rounded">Submit</button></div>
                    </form>
                    <div class="flex items-center gap-2 mt-4"><img src="https://picsum.photos/seed/wpe/50/60" alt="WPE Logo" class="h-12 w-10 object-cover" data-ai-hint="environment logo"/><span>Western Province Environment</span></div>
                  </div>
                </div>
                <p>1.2 රූපයෙන් දැක්වෙන HTML කේතයේ A සිට N තෙක් වූ එක් එක් ලේබලය සඳහා සුදුසු ආදේශකය, දී ඇති ලැයිස්තුවෙන් තෝරාගන්න. එක් එක් ලේබලයට අදාළ ආදේශකයේ අංකය පිළිතුරු වගුවේ ලියා දක්වන්න.</p>
                <p><b>ලැයිස්තුව:</b> {1: action, 2: a href, 3: caption, 4: checkbox, 5: district, 6: font, 7: h1, 8: h2, 9: h3, 10: head, 11: img src, 12: More details, 13: name, 14: post, 15: radio, 16: select, 17: submit, 18: text, 19: th, 20: WPE logo}</p>
                <p><b>පිළිතුරු:</b> A: 7, B: 8, C: 14, D: 1, E: 18, F: 15, G: 5, H: 16, I: 4, J: 17, K: 11, L: 20, M: 2, N: 12</p>`,
                totalMarks: 3
            },
            {
                id: "pq-2023-p2-1c",
                questionNumber: "1(c)",
                content: `<p>කේතයේ (1.2 රූපය) සඳහන් action_page.php ගොනුව පහත දක්වා ඇත...P කොටසේ අරමුණ සහ Q කොටසේ අරමුණ ලියා දක්වන්න.</p><pre><code>&lt;?php
$servername = "localhost"; $username = "root"; $password = "";
$dbname = "environment";
// Create a connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Section P
$name = $_POST['name']; $gender = $_POST['gender']; $district = $_POST['district']; $email = $_POST['email']; $newsletter = $_POST['newsletter'];
// section P end

// Section Q
$sql = "INSERT INTO applicants (name, gender, district, email, newsletter) VALUES ('$name', '$gender', '$district', '$email', '$newsletter')";
// section Q end

if ($conn->query($sql) === TRUE) {
    echo "Data inserted successfully!";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}
// Close the connection
mysqli_close($conn);
?&gt;</code></pre><p><b>P:</b> HTML පෝරමයෙන් POST ක්‍රමය හරහා එවන ලද දත්ත ලබාගෙන PHP විචල්‍යයන්ට පැවරීම.</p><p><b>Q:</b> ලබාගත් දත්ත 'applicants' නම් දත්ත සමුදා වගුවට ඇතුළත් කිරීම සඳහා SQL විමසුමක් (query) සකස් කිරීම.</p>`,
                totalMarks: 2
            },
            {
                id: "pq-2023-p2-2a",
                questionNumber: "2(a)",
                content: `<p>සරල ලෙස සහ ඉහළ මට්ටමකින් දත්ත ජීවන චක්‍රය (data life cycle) බැලූ විට, එය පියවර තුනකින් සමන්විත වේ. එහි දෙවන හා තෙවන පියවර ලියා දක්වන්න.<br/>පළමු පියවර වන්නේ දත්ත නිර්මාණයයි.</p><p><b>දෙවන පියවර:</b> දත්ත ගබඩා කිරීම, නඩත්තු කිරීම සහ භාවිතය.</p><p><b>තෙවන පියවර:</b> දත්ත සංරක්ෂණය කිරීම හෝ විනාශ කිරීම.</p>`,
                totalMarks: 2,
                relatedNoteId: "note-1-1-4"
            },
             {
                id: "pq-2023-p2-2b",
                questionNumber: "2(b)",
                content: `<p>(i) නවීන කෘත්‍රිම බුද්ධිය, වලාකුළු (cloud) පාදක ආචයන (storage) විසඳුම් හරහා බොහෝ විට කළමනාකරණය කෙරෙන විශාල දත්ත ප්‍රමාණයන් මත යැපේ. මෙහිදී භාවිත වන වලාකුළු පරිගණක සේවා ආකෘතිය (cloud computing service model) කුමක් ද?</p><p><b>පිළිතුර:</b> යටිතල පහසුකම් සේවාවක් ලෙස (Infrastructure as a Service - IaaS)</p><p>(ii) ක්වොන්ටම් (quantum) පරිගණක...දැරිය හැකි මිලකට සහ තම අවශ්‍යතාවන්ට ගැළපෙන ලෙසින් ක්වොන්ටම් පරිගණකවල පරිගණන බලය ජනතාවට ලබාදීම සඳහා තාක්ෂණික යෝජනාවක් කරන්න.</p><p><b>පිළිතුර:</b> ක්වොන්ටම් පරිගණනය සේවාවක් ලෙස (Quantum Computing as a Service - QCaaS) වලාකුළු පරිගණකකරණය හරහා ලබා දීම.</p>`,
                totalMarks: 2,
            },
            {
                id: "pq-2023-p2-2c",
                questionNumber: "2(c)",
                content: `<p>පහත එක් එක් ප්‍රකාශයේ ඇති කොටුවට සුදුසු ආදේශකය දී ඇති ලැයිස්තුවෙන් තෝරා, එම ආදේශකයේ අංකය කොටුව තුළ ලියන්න.</p><p><b>ලැයිස්තුව:</b> {1 – B2B, 2 – C2B, 3 – G2C, 4 – ගෙවීම් ද්වාර (payment gateway), 5 – ප්‍රතිවෙන්දේසි (reverse auction), 6 – අතථ්‍ය වෙළඳ ප්‍රදර්ශනාගාර (virtual storefront), 7 – වෙබ් ද්වාර (web portal), 8 – මාර්ගගත වෙන්දේසි (online auction), 9 – මාර්ගගත වෙළඳපළ (online marketplace)}</p><p>(i) විවිධ මූලාශ්‍රවලින් සැපයෙන තොරතුරු පරාසයකට එක් තැනකින් ප්‍රවේශවීමට ඉඩ සලසන වෙබ් පාදක වේදිකාවක්, [ 7 ] ක් ලෙසින් හැඳින්වේ.</p><p>(ii) යමකු තම වාහන ආදායම් බලපත්‍රය අලුත් කිරීමට නිල වෙබ් අඩවියෙන් ඉල්ලුම් කර ඒ සඳහා මාර්ගගතව මුදල් ගෙවන විට ඔහු/ඇය [ 3 ] ඉ-වාණිජ්‍යය ව්‍යාපාර ගනුදෙනු වර්ගය සිදු කරයි.</p><p>(iii) ABC ඉ-වාණිජ්‍යය සමාගම, වෙනත් විකුණුම්කරුවන්ගේ නිෂ්පාදන තම වෙබ් අඩවිය හරහා සෝදිසි කිරීමට තම ගැනුම්කරුවන්ට ඉඩ නොදෙයි. ABC වෙබ් අඩවිය [ 6 ] ක් ලෙස ක්‍රියාකරයි.</p><p>(iv) [ 5 ] යකදී ගැනුම්කරුවෝ යම් භාණ්ඩයක් හෝ සේවාවක් හෝ මිලදී ගැනීමට තමන් කැමති මිල සඳහා ලංසු ලබාදෙති.</p><p>(v) මාර්ගගත සාප්පු වෙබ් අඩවියක්, [ 4 ] ක් සමග සම්බන්ධ වීම යෝග්‍ය වේ.</p>`,
                totalMarks: 5
            },
            {
                id: "pq-2023-p2-3a",
                questionNumber: "3(a)",
                content: `<p>පළමු ඉරට්ටේ සංඛ්‍යා දහයේ එකතුව ගණනය කර ප්‍රදර්ශනය කිරීම සඳහා ඇඳ ඇති පහත දැක්වෙන ගැලීම් සටහනේ A සිට G තෙක් ලේබල සඳහා වඩාත් සුදුසු ආදේශක ලියා දක්වන්න.</p><div class="my-4 p-4 border rounded-lg flex justify-center"><img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fflowchart-2023-p2-3a.png?alt=media" alt="Flowchart for sum of first 10 even numbers" data-ai-hint="flowchart algorithm"/></div><p><b>පිළිතුරු:</b><br/>A: count < 10<br/>B: ඔව්<br/>C: නැත<br/>D: count = count + 1<br/>E: ඉරට්ටේ ද?<br/>F: sum = sum + count<br/>G: sum අගය පෙන්වන්න</p>`,
                totalMarks: 3,
                relatedNoteId: "note-9-3-0"
            },
            {
                id: "pq-2023-p2-3b",
                questionNumber: "3(b)",
                content: `<p>(i) පහත පයිතන් කේතයේ ප්‍රතිදානය කුමක් ද?</p><pre><code>def func(n):\n    MyNumber=[]\n    for i in range(4,n+1):\n        if i%2==0:\n            MyNumber.append(i)\n    print(MyNumber)\nfunc(30)</code></pre><p><b>පිළිතුර:</b> [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30]</p><p>(ii) ඉහත පයිතන් කේතයේ if i%2==0: කොන්දේසිය if i%2 != 0: ලෙස වෙනස් කළ විට ප්‍රතිදානය ලියා දක්වන්න.</p><p><b>පිළිතුර:</b> [5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29]</p>`,
                totalMarks: 4,
            },
            {
                id: "pq-2023-p2-3c",
                questionNumber: "3(c)",
                content: `<p>නිඛිල සමූහයක විශාලතම නිඛිලය සෙවීමට ලියා ඇති පහත පයිතන් කේතයේ ලේබල සඳහා ආදේශක ලියා දක්වන්න.</p><pre><code>def findlargest(myList):\n    largest = A\n    for i in B:\n        if i > C:\n            largest = D\n    print("largest value is", E)\nlist1=[4,6,24,12,8,94,22]\nfindlargest(F)</code></pre><p><b>පිළිතුරු:</b><br/>A: myList[0]<br/>B: myList<br/>C: largest<br/>D: i<br/>E: largest<br/>F: list1</p>`,
                totalMarks: 3
            },
            {
                id: "pq-2023-p2-4a",
                questionNumber: "4(a)",
                content: `<p>පාසල් විද්‍යාගාරයේ පරිගණක වෙන් කර ගැනීමට සිසුන්ට උදව්වන මෘදුකාංගයක් සංවර්ධනය කරන ලෙස පාසල් IT සංගමයේ කණ්ඩායමකින් ඉල්ලීමක් කර ඇත... පද්ධතිය සඳහා සංවර්ධන කණ්ඩායම විසින් සකස් කරන ලද දත්ත ගැලීම් සටහන පහත දැක්වේ... ලේබල P - W සඳහා සුදුසු ආදේශක ලැයිස්තුවෙන් තෝරා ලියන්න.</p><div class="my-4 p-4 border rounded-lg flex justify-center"><img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fdfd-2023-p2-4a.png?alt=media" alt="DFD for lab reservation system" data-ai-hint="data flow diagram"/></div><p><b>ලැයිස්තුව:</b> {1 – පරිපාලක, 2 – ඉල්ලීම හැසිරවීම, 3 – වෙන් කිරීම්, 4 – ඉල්ලීම් විස්තර, 5 – සිසුවා, 6 – සිසුන්, 7 – සිසුවාගේ විස්තර, 8 – සිසු විස්තර යාවත්කාලීන කිරීම}</p><p><b>පිළිතුරු:</b> P:5, Q:4, R:2, S:3, T:6, U:8, W:1</p>`,
                totalMarks: 3,
                relatedNoteId: "note-7-6-0"
            },
            {
                id: "pq-2023-p2-4b",
                questionNumber: "4(b)",
                content: `<p>සතිඅන්ත දිනවල පෙ.ව. 8 සහ ප.ව. 5 අතර පමණක්, මිනිත්තු 30 ක කාලච්ඡේදවලට සිසුන්ට පරිගණක ලබා දෙනු ඇත. එක් සති අන්තයකට, උපරිම වශයෙන් මිනිත්තු 30 කාලච්ඡේද දෙකක් එක් සිසුවෙකුට වෙන් කළ හැකි ය. පරිගණක වෙන් කිරීමට අදාළ එක් කාර්යබද්ධ අවශ්‍යතාවක් (functional requirement) ලියා දක්වන්න.</p><p><b>පිළිතුර:</b> පද්ධතිය මගින් එක් සති අන්තයකදී එක් සිසුවෙකුට මිනිත්තු 30ක කාලච්ඡේද දෙකකට වඩා වෙන් කරගැනීමට ඉඩ නොදිය යුතුය.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4c",
                questionNumber: "4(c)",
                content: `<p>මෙම ව්‍යාපෘතියේ තාක්ෂණික ශක්‍යතා (technical feasibility) අධ්‍යයනය සිදු කරන විට, සංවර්ධන කණ්ඩායම විසින් පරීක්ෂා කළ යුතු එක් තාක්ෂණික අංගයක් ලියා දක්වන්න.</p><p><b>පිළිතුර:</b> සංවර්ධන කණ්ඩායමට පවතින දෘඪාංග, මෘදුකාංග සහ ජාල සම්පත් මෙම මෘදුකාංගය නිර්මාණය කිරීමට සහ ක්‍රියාත්මක කිරීමට ප්‍රමාණවත් ද යන්න.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4d",
                questionNumber: "4(d)",
                content: `<p>ඉහත සංවර්ධනය සඳහා දියඇලි ආකෘතිය (waterfall model) යෝජිත ය. මෙම ව්‍යාපෘතිය නියමිත දිනට නිම කිරීම සඳහා, නිරවද්‍ය අවශ්‍යතා විශ්ලේෂණයක් ඉතා වැදගත් වන්නේ ඇයි?</p><p><b>පිළිතුර:</b> දියඇලි ආකෘතියේදී, එක් අදියරක් අවසන් වූ පසු නැවත පෙර අදියරකට යාම අපහසු සහ වියදම් සහිත බැවින්, ආරම්භයේදීම අවශ්‍යතා නිවැරදිව හඳුනා නොගතහොත් ව්‍යාපෘතිය අවසානයේදී නිවැරදි නිෂ්පාදනයක් නොලැබී යා හැකි අතර එය නිවැරදි කිරීමට විශාල කාලයක් සහ පිරිවැයක් දැරීමට සිදුවේ.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4e",
                questionNumber: "4(e)",
                content: `<p>වෙන් කිරීමේ මොඩියුලය, සිසු විස්තර යාවත්කාලීන කිරීමේ මොඩියුලය සහ සිසුන් කළමනාකරණ මොඩියුලය සිසුන් තිදෙනෙකු විසින් වෙන වෙනම සංවර්ධනය කෙරේ. IT ගුරුතුමිය විසින් විවිධ මෘදුකාංග පරීක්ෂා කිරීම් (testing) වර්ග උගන්වා ඇත. මෙම පද්ධතියේ අනුකලන පරීක්ෂාව (integration testing) යන්නෙන් කුමක් අදහස් වේ ද?</p><p><b>පිළිතුර:</b> වෙන වෙනම සංවර්ධනය කරන ලද මොඩියුල (වෙන් කිරීම, යාවත්කාලීන කිරීම, කළමනාකරණය) එකට එක් කර ඒවා එකිනෙක සමග නිවැරදිව ක්‍රියා කරන්නේදැයි සහ දත්ත නිවැරදිව හුවමාරු වන්නේදැයි පරීක්ෂා කිරීම.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4f",
                questionNumber: "4(f)",
                content: `<p>IT ගුරුතුමිය මෙම මෘදුකාංගය සෘජු ස්ථාපනය (direct deployment) කිරීමට කණ්ඩායමට යෝජනා කරයි. ඇය සමාන්තර ස්ථාපනය (parallel deployment) යෝජනා නොකිරීමට එක් හේතුවක් දක්වන්න.</p><p><b>පිළිතුර:</b> මෙය පාසලක් තුළ භාවිත වන අඩු අවදානම් සහිත පද්ධතියක් නිසාත්, සමාන්තර ස්ථාපනය සඳහා අමතර දෘඪාංග සහ සම්පත් අවශ්‍ය වීමත්, පද්ධති දෙකක් එකවර නඩත්තු කිරීමේ සංකීර්ණත්වයත් නිසා විය හැකිය.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4g",
                questionNumber: "4(g)",
                content: `<p>මෙම පද්ධතිය සංවර්ධනය නොකර, ඒ වෙනුවට වාණිජ පෙර නිමි පැකේජයක (COTS) භාවිතය සලකා බැලීමට IT සංගමයේ එක් සාමාජිකයෙක් යෝජනා කරයි. එම යෝජනාව සංවර්ධන කණ්ඩායම විසින් පිළිනොගැනීමට එක් හේතුවක් ලියා දක්වන්න.</p><p><b>පිළිතුර:</b> වාණිජ මෘදුකාංගය පාසලේ විශේෂිත සහ අද්විතීය අවශ්‍යතාවන්ට (උදා: සති අන්තයේ කාලච්ඡේද දෙකක් පමණක් වෙන් කිරීම) සම්පූර්ණයෙන්ම නොගැළපීමට ඉඩ ඇති නිසා.</p>`,
                totalMarks: 1
            }
        ]
      },
      partB: {
        title: "Part B - Essay",
        instructions: "Answer any four questions only.",
        questions: []
      }
    }
  };
