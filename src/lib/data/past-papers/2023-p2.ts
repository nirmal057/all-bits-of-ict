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
                content: `<p>පහත සඳහන් HTML කේත ඛණ්ඩය වෙබ් අතරික්සුවක් (web browser) මගින් විදැහු (render) විට අපේක්ෂිත ප්‍රතිදානය අඳින්න.</p>
                <pre><code>&lt;html&gt;
&lt;body&gt;
&lt;ul style="list-style-type:none;"&gt;
    &lt;li&gt;Cricket&lt;/li&gt;
    &lt;li&gt;Football&lt;/li&gt;
    &lt;li&gt;Hockey&lt;/li&gt;
&lt;/ul&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                <p>සටහන: පහත කඩ ඉරිවලින් දක්වා ඇති කොටුව වෙබ් අතරික්සුවේ ප්‍රදර්ශන අවකාශය (display area) ලෙස සලකන්න.</p>`,
                totalMarks: 2,
            },
            {
                id: "pq-2023-p2-1b",
                questionNumber: "1(b)",
                content: `<p>කථික තරගයක් සඳහා ලියාපදිංචිවීමේ පෝරමයක් (registration form) සහ එහි ලේබල කරන ලද HTML ප්‍රභවය (source) රූපය 1.1 සහ රූපය 1.2 මගින් පිළිවෙළින් දක්වා ඇත.</p>
                <p><b>රූපය 1.1</b></p>
                <div class="border rounded-lg p-4 my-4"><h4 class="font-bold text-center">A web page form is shown. At the top, a heading says "Back to the nature!". Below it, a smaller heading says "Speech Competition", and an h3 heading says "Registration form". The form contains fields for Name (text input), Gender (Male and Female radio buttons), District (a dropdown with Colombo selected), and Email (text input). There is a checkbox for "Subscribe for newsletter?". A "Submit" button is at the bottom. Below the button, there is an image logo with the text "Western Province Environment" next to it.</h4></div>
                <p><b>රූපය 1.2</b></p>
                <pre><code>&lt;html&gt;
    &lt;A&gt;Back to the nature!&lt;/A&gt;
    &lt;B&gt;Speech Competition&lt;/B&gt;
    &lt;h3&gt;Registration form&lt;/h3&gt;
    &lt;form method="C" D="./action_page.php"&gt;
        &lt;label for="name"&gt;Name:&lt;/label&gt;
        &lt;input type="E" name="name"&gt;&lt;br&gt;&lt;br&gt;
        &lt;label for="gender"&gt;Gender:&lt;/label&gt;
        &lt;input type="F" name="gender" id="male" value="male"&gt;
        &lt;label for="male"&gt;Male&lt;/label&gt;
        &lt;input type="F" name="gender" id="female" value="female"&gt;
        &lt;label for="female"&gt;Female&lt;/label&gt; &lt;br&gt;&lt;br&gt;
        &lt;label for="G"&gt;District: &lt;/label&gt;
        &lt;H name="district" id="district"&gt;
            &lt;option value="colombo"&gt;Colombo&lt;/option&gt;
            &lt;option value="gampaha"&gt;Gampaha&lt;/option&gt;
            &lt;option value="kalutara"&gt;Kalutara&lt;/option&gt;
        &lt;/H&gt;&lt;br&gt;&lt;br&gt;
        &lt;label for="email"&gt;Email:&lt;/label&gt;
        &lt;input type="email" name="email"&gt;&lt;br&gt;&lt;br&gt;
        &lt;input type="I" name="newsletter" id="newsletter"&gt;
        &lt;label for="newsletter"&gt;Subscribe for newsletter?&lt;/label&gt;&lt;br&gt;&lt;br&gt;
        &lt;input type="J" value="Submit"&gt;
    &lt;/form&gt;
    &lt;br&gt;
    &lt;K="wpeLogo.jpg" alt="L" width="50" height="60"&gt;
    &lt;M="https://www.wpe.lk" title="N"&gt;Western Province Environment&lt;/a&gt;
&lt;/html&gt;</code></pre>
                <p>1.2 රූපයෙන් දැක්වෙන HTML කේතයේ A සිට N තෙක් වූ එක් එක් ලේබලය සඳහා සුදුසු ආදේශකය, දී ඇති ලැයිස්තුවෙන් තෝරාගන්න. එක් එක් ලේබලයට අදාළ ආදේශකයේ අංකය පිළිතුරු වගුවේ ලියා දක්වන්න.</p>
                <p><b>ලැයිස්තුව:</b> {1: action, 2: a href, 3: caption, 4: checkbox, 5: district, 6: font, 7: h1, 8: h2, 9: h3, 10: head, 11: img src, 12: More details, 13: name, 14: post, 15: radio, 16: select, 17: submit, 18: text, 19: th, 20: WPE logo}</p>`,
                totalMarks: 3
            },
            {
                id: "pq-2023-p2-1c",
                questionNumber: "1(c)",
                content: `<p>කේතයේ (1.2 රූපය) සඳහන් action_page.php ගොනුව පහත දක්වා ඇත...P කොටසේ අරමුණ සහ Q කොටසේ අරමුණ ලියා දක්වන්න.</p>
                <pre><code>&lt;?php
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
?&gt;</code></pre>`,
                totalMarks: 2
            },
            {
                id: "pq-2023-p2-2a",
                questionNumber: "2(a)",
                content: `<p>සරල ලෙස සහ ඉහළ මට්ටමකින් දත්ත ජීවන චක්‍රය (data life cycle) බැලූ විට, එය පියවර තුනකින් සමන්විත වේ. එහි දෙවන හා තෙවන පියවර ලියා දක්වන්න.<br/>පළමු පියවර වන්නේ දත්ත නිර්මාණයයි.</p>`,
                totalMarks: 2,
                relatedNoteId: "note-1-1-4"
            },
             {
                id: "pq-2023-p2-2b",
                questionNumber: "2(b)",
                content: `<ol class="list-[lower-roman] list-inside">
                <li>නවීන කෘත්‍රිම බුද්ධිය, වලාකුළු (cloud) පාදක ආචයන (storage) විසඳුම් හරහා බොහෝ විට කළමනාකරණය කෙරෙන විශාල දත්ත ප්‍රමාණයන් මත යැපේ. මෙහිදී භාවිත වන වලාකුළු පරිගණක සේවා ආකෘතිය (cloud computing service model) කුමක් ද?</li>
                <li>ක්වන්ටම් (quantum) පරිගණක...දැරිය හැකි මිලකට සහ තම අවශ්‍යතාවන්ට ගැළපෙන ලෙසින් ක්වොන්ටම් පරිගණකවල පරිගණන බලය ජනතාවට ලබාදීම සඳහා තාක්ෂණික යෝජනාවක් කරන්න.</li>
                </ol>`,
                totalMarks: 2,
            },
            {
                id: "pq-2023-p2-2c",
                questionNumber: "2(c)",
                content: `<p>පහත එක් එක් ප්‍රකාශයේ ඇති කොටුවට සුදුසු ආදේශකය දී ඇති ලැයිස්තුවෙන් තෝරා, එම ආදේශකයේ අංකය කොටුව තුළ ලියන්න.</p>
                <p><b>ලැයිස්තුව:</b> {1 – B2B, 2 – C2B, 3 – G2C, 4 – ගෙවීම් ද්වාර (payment gateway), 5 – ප්‍රතිවෙන්දේසි (reverse auction), 6 – අතථ්‍ය වෙළඳ ප්‍රදර්ශනාගාර (virtual storefront), 7 – වෙබ් ද්වාර (web portal), 8 – මාර්ගගත වෙන්දේසි (online auction), 9 – මාර්ගගත වෙළඳපළ (online marketplace)}</p>
                <ol class="list-[lower-roman] list-inside space-y-2">
                <li>විවිධ මූලාශ්‍රවලින් සැපයෙන තොරතුරු පරාසයකට එක් තැනකින් ප්‍රවේශවීමට ඉඩ සලසන වෙබ් පාදක වේදිකාවක්, [ &nbsp; ] ක් ලෙසින් හැඳින්වේ.</li>
                <li>යමකු තම වාහන ආදායම් බලපත්‍රය අලුත් කිරීමට නිල වෙබ් අඩවියෙන් ඉල්ලුම් කර ඒ සඳහා මාර්ගගතව මුදල් ගෙවන විට ඔහු/ඇය [ &nbsp; ] ඉ-වාණිජ්‍යය ව්‍යාපාර ගනුදෙනු වර්ගය සිදු කරයි.</li>
                <li>ABC ඉ-වාණිජ්‍යය සමාගම, වෙනත් විකුණුම්කරුවන්ගේ නිෂ්පාදන තම වෙබ් අඩවිය හරහා සෝදිසි කිරීමට තම ගැනුම්කරුවන්ට ඉඩ නොදෙයි. ABC වෙබ් අඩවිය [ &nbsp; ] ක් ලෙස ක්‍රියාකරයි.</li>
                <li>[ &nbsp; ] යකදී ගැනුම්කරුවෝ යම් භාණ්ඩයක් හෝ සේවාවක් හෝ මිලදී ගැනීමට තමන් කැමති මිල සඳහා ලංසු ලබාදෙති.</li>
                <li>මාර්ගගත සාප්පු වෙබ් අඩවියක්, [ &nbsp; ] ක් සමග සම්බන්ධ වීම යෝග්‍ය වේ.</li>
                </ol>`,
                totalMarks: 5
            },
            {
                id: "pq-2023-p2-3a",
                questionNumber: "3(a)",
                content: `<p>පළමු ඉරට්ටේ සංඛ්‍යා දහයේ එකතුව ගණනය කර ප්‍රදර්ශනය කිරීම සඳහා ඇඳ ඇති පහත දැක්වෙන ගැලීම් සටහනේ A සිට G තෙක් ලේබල සඳහා වඩාත් සුදුසු ආදේශක ලියා දක්වන්න.</p>
                <div class="my-4 p-4 border rounded-lg flex justify-center"><p class="text-sm text-muted-foreground">A Flowchart for calculating the sum of the first 10 even numbers is depicted here. It contains labels A through G pointing to specific parts of the diagram that need to be filled in.</p></div>`,
                totalMarks: 3,
                relatedNoteId: "note-9-3-0"
            },
            {
                id: "pq-2023-p2-3b",
                questionNumber: "3(b)",
                content: `<ol class="list-[lower-roman] list-inside space-y-4">
                <li><p>පහත පයිතන් කේතයේ ප්‍රතිදානය කුමක් ද?</p><pre><code>def func(n):
    MyNumber=[]
    for i in range(4,n+1):
        if i%2==0:
            MyNumber.append(i)
    print(MyNumber)
func(30)</code></pre></li>
                <li><p>ඉහත පයිතන් කේතයේ if i%2==0: කොන්දේසිය if i%2 != 0: ලෙස වෙනස් කළ විට ප්‍රතිදානය ලියා දක්වන්න.</p></li>
                </ol>`,
                totalMarks: 4,
            },
            {
                id: "pq-2023-p2-3c",
                questionNumber: "3(c)",
                content: `<p>නිඛිල සමූහයක විශාලතම නිඛිලය සෙවීමට ලියා ඇති පහත පයිතන් කේතයේ ලේබල සඳහා ආදේශක ලියා දක්වන්න.</p>
                <pre><code>def findlargest(myList):
    largest = A
    for i in B:
        if i > C:
            largest = D
    print("largest value is", E)
list1=[4,6,24,12,8,94,22]
findlargest(F)</code></pre>`,
                totalMarks: 3
            },
            {
                id: "pq-2023-p2-4a",
                questionNumber: "4(a)",
                content: `<p>පාසල් විද්‍යාගාරයේ පරිගණක වෙන් කර ගැනීමට සිසුන්ට උදව්වන මෘදුකාංගයක් සංවර්ධනය කරන ලෙස පාසල් IT සංගමයේ කණ්ඩායමකින් ඉල්ලීමක් කර ඇත. එහිදී තම තොරතුරු යාවත්කාලීන කිරීමේ පහසුකම සිසුන්ට ලබාදිය යුතු ය. පද්ධතියට සිසුන් ඇතුළත් කිරීමට සහ ඉන් සිසුන් ඉවත් කිරීමට පහසුකම පරිපාලකට දිය යුතු ය.<br/>ඉහත පද්ධතිය සඳහා සංවර්ධන කණ්ඩායම විසින් සකස් කරන ලද දත්ත ගැලීම් සටහන පහත දැක්වේ.</p>
                <div class="my-4 p-4 border rounded-lg flex justify-center"><p class="text-sm text-muted-foreground">A level 0 Data Flow Diagram for a lab reservation system is shown with labels P through W that need to be identified.</p></div>
                <p>ලේබල P - W සඳහා සුදුසු ආදේශක පහත අංක දමන ලද ලැයිස්තුවේ දැක්වේ. ඉහත එක් එක් ලේබලය සඳහා වඩාත් සුදුසු ආදේශකයේ අංකය අදාළ කොටුවේ ලියන්න.</p>
                <p><b>ලැයිස්තුව:</b> {1 – පරිපාලක, 2 – ඉල්ලීම හැසිරවීම, 3 – වෙන් කිරීම්, 4 – ඉල්ලීම් විස්තර, 5 – සිසුවා, 6 – සිසුන්, 7 – සිසුවාගේ විස්තර, 8 – සිසු විස්තර යාවත්කාලීන කිරීම}</p>`,
                totalMarks: 3,
                relatedNoteId: "note-7-6-0"
            },
            {
                id: "pq-2023-p2-4b",
                questionNumber: "4(b)",
                content: `<p>සතිඅන්ත දිනවල පෙ.ව. 8 සහ ප.ව. 5 අතර පමණක්, මිනිත්තු 30 ක කාලච්ඡේදවලට සිසුන්ට පරිගණක ලබා දෙනු ඇත. එක් සති අන්තයකට, උපරිම වශයෙන් මිනිත්තු 30 කාලච්ඡේද දෙකක් එක් සිසුවෙකුට වෙන් කළ හැකි ය.<br/>පරිගණක වෙන් කිරීමට අදාළ එක් කාර්යබද්ධ අවශ්‍යතාවක් (functional requirement) ලියා දක්වන්න.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4c",
                questionNumber: "4(c)",
                content: `<p>මෙම ව්‍යාපෘතියේ තාක්ෂණික ශක්‍යතා (technical feasibility) අධ්‍යයනය සිදු කරන විට, සංවර්ධන කණ්ඩායම විසින් පරීක්ෂා කළ යුතු එක් තාක්ෂණික අංගයක් ලියා දක්වන්න.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4d",
                questionNumber: "4(d)",
                content: `<p>ඉහත සංවර්ධනය සඳහා දියඇලි ආකෘතිය (waterfall model) යෝජිත ය. මෙම ව්‍යාපෘතිය නියමිත දිනට නිම කිරීම සඳහා, නිරවද්‍ය අවශ්‍යතා විශ්ලේෂණයක් ඉතා වැදගත් වන්නේ ඇයි?</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4e",
                questionNumber: "4(e)",
                content: `<p>වෙන් කිරීමේ මොඩියුලය, සිසු විස්තර යාවත්කාලීන කිරීමේ මොඩියුලය සහ සිසුන් කළමනාකරණ මොඩියුලය සිසුන් තිදෙනෙකු විසින් වෙන වෙනම සංවර්ධනය කෙරේ. IT ගුරුතුමිය විසින් විවිධ මෘදුකාංග පරීක්ෂා කිරීම් (testing) වර්ග උගන්වා ඇත. මෙම පද්ධතියේ අනුකලන පරීක්ෂාව (integration testing) යන්නෙන් කුමක් අදහස් වේ ද?</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4f",
                questionNumber: "4(f)",
                content: `<p>IT ගුරුතුමිය මෙම මෘදුකාංගය සෘජු ස්ථාපනය (direct deployment) කිරීමට කණ්ඩායමට යෝජනා කරයි. ඇය සමාන්තර ස්ථාපනය (parallel deployment) යෝජනා නොකිරීමට එක් හේතුවක් දක්වන්න.</p>`,
                totalMarks: 1
            },
             {
                id: "pq-2023-p2-4g",
                questionNumber: "4(g)",
                content: `<p>මෙම පද්ධතිය සංවර්ධනය නොකර, ඒ වෙනුවට වාණිජ පෙර නිමි පැකේජයක (COTS) භාවිතය සලකා බැලීමට IT සංගමයේ එක් සාමාජිකයෙක් යෝජනා කරයි. එම යෝජනාව සංවර්ධන කණ්ඩායම විසින් පිළිනොගැනීමට එක් හේතුවක් ලියා දක්වන්න.</p>`,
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
