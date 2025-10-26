
import type { Note } from "../../types";

export const note_9_3_2: Note = {
    id: "note-9-3-2",
    title: "ව්‍යාජ කේත සහ හස්ත රේඛණය",
    type: "html",
    content: `
        <h2>ව්‍යාජ කේත (Pseudocode)</h2>
        <p>ව්‍යාජ කේත යනු ඇල්ගොරිතමයක් නිරූපණය කිරීම සඳහා භාවිතා කරන තවත් ක්‍රමයකි. මෙහිදී ඉංග්‍රීසි භාෂාවේ වචන සහ සරල ක්‍රමලේඛන භාෂාවලට සමාන ව්‍යුහයක් භාවිතා කරමින් ඇල්ගොරිතමයේ පියවර ලියා දක්වයි. මෙය කිසිදු නිශ්චිත ක්‍රමලේඛන භාෂාවකට අයත් නොවන අතර, ක්‍රමලේඛකයාට තර්කනය (logic) පහසුවෙන් තේරුම් ගැනීමට සහ පසුව ඕනෑම ක්‍රමලේඛන භාෂාවකට පරිවර්තනය කිරීමට ඉඩ සලසයි.</p>

        <h3>ව්‍යාජ කේත වල භාවිතා වන මූලික විධාන (Keywords)</h3>
        <div class="overflow-x-auto my-4">
            <table class="w-full border">
                <thead class="bg-muted"><tr class="text-left"><th class="p-2 border">විධානය (Keyword)</th><th class="p-2 border">කාර්යය</th><th class="p-2 border">උදාහරණය</th></tr></thead>
                <tbody>
                    <tr><td class="p-2 border"><code>BEGIN, END</code></td><td class="p-2 border">ඇල්ගොරිතමයේ ආරම්භය සහ අවසානය.</td><td class="p-2 border"><code>BEGIN ... END</code></td></tr>
                    <tr><td class="p-2 border"><code>INPUT, READ, GET</code></td><td class="p-2 border">පරිශීලකයාගෙන් දත්ත ලබාගැනීම.</td><td class="p-2 border"><code>INPUT age</code></td></tr>
                    <tr><td class="p-2 border"><code>PRINT, DISPLAY, OUTPUT</code></td><td class="p-2 border">ප්‍රතිඵල පෙන්වීම.</td><td class="p-2 border"><code>PRINT total</code></td></tr>
                    <tr><td class="p-2 border"><code>PROCESS, CALCULATE, SET</code></td><td class="p-2 border">ගණනය කිරීම් හෝ අගයක් පැවරීම.</td><td class="p-2 border"><code>SET total = mark1 + mark2</code></td></tr>
                    <tr><td class="p-2 border"><code>IF...THEN...ELSE...ENDIF</code></td><td class="p-2 border">කොන්දේසි මත පදනම්ව තීරණ ගැනීම.</td><td class="p-2 border"><code>IF age > 18 THEN ... ELSE ... ENDIF</code></td></tr>
                    <tr><td class="p-2 border"><code>WHILE...ENDWHILE</code></td><td class="p-2 border">කොන්දේසියක් සත්‍ය වන තාක් නැවත නැවත ක්‍රියාත්මක වීම (Loop).</td><td class="p-2 border"><code>WHILE count < 5 ... ENDWHILE</code></td></tr>
                    <tr><td class="p-2 border"><code>FOR...ENDFOR</code></td><td class="p-2 border">නිශ්චිත වාර ගණනක් නැවත නැවත ක්‍රියාත්මක වීම (Loop).</td><td class="p-2 border"><code>FOR i from 1 to 10 ... ENDFOR</code></td></tr>
                </tbody>
            </table>
        </div>
        
        <h3 class="mt-6">ව්‍යාජ කේත සඳහා උදාහරණ</h3>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 1: සංඛ්‍යා දෙකක් එකතු කිරීම</h4>
            <pre><code>BEGIN
    INPUT num1
    INPUT num2
    SET total = num1 + num2
    PRINT "The total is: ", total
END</code></pre>
            <h5 class="font-semibold text-sm mt-2">Hand Trace (num1=5, num2=7)</h5>
            <div class="overflow-x-auto"><table class="w-full my-2 border text-center text-xs">
                <thead class="bg-muted"><tr><th class="p-1 border">num1</th><th class="p-1 border">num2</th><th class="p-1 border">total</th><th class="p-1 border">Output</th></tr></thead>
                <tbody>
                    <tr><td class="p-1 border">5</td><td class="p-1 border">7</td><td class="p-1 border">?</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">5</td><td class="p-1 border">7</td><td class="p-1 border">12</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">5</td><td class="p-1 border">7</td><td class="p-1 border">12</td><td class="p-1 border">The total is: 12</td></tr>
                </tbody>
            </table></div>
            <p class="text-sm mt-1"><b>පැහැදිලි කිරීම:</b> පළමුව `num1` සහ `num2` ලෙස සංඛ්‍යා දෙකක් ආදානය ලෙස ලබා ගනී. ඉන්පසු එම සංඛ්‍යා දෙක එකතු කර `total` විචල්‍යයට එම අගය ලබා දේ. අවසානයේදී, `total` හි ඇති අගය ප්‍රතිදානය කරයි.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 2: සංඛ්‍යා දෙකකින් විශාලතම සංඛ්‍යාව සෙවීම</h4>
            <pre><code>BEGIN
    INPUT num1, num2
    IF num1 > num2 THEN
        PRINT num1, " is the larger number."
    ELSE
        PRINT num2, " is the larger number."
    ENDIF
END</code></pre>
            <h5 class="font-semibold text-sm mt-2">Hand Trace (num1=10, num2=20)</h5>
            <div class="overflow-x-auto"><table class="w-full my-2 border text-center text-xs">
                <thead class="bg-muted"><tr><th class="p-1 border">num1</th><th class="p-1 border">num2</th><th class="p-1 border">num1 > num2?</th><th class="p-1 border">Output</th></tr></thead>
                <tbody>
                    <tr><td class="p-1 border">10</td><td class="p-1 border">20</td><td class="p-1 border">?</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">10</td><td class="p-1 border">20</td><td class="p-1 border">False</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">10</td><td class="p-1 border">20</td><td class="p-1 border">False</td><td class="p-1 border">20 is the larger number.</td></tr>
                </tbody>
            </table></div>
            <p class="text-sm mt-1"><b>පැහැදිලි කිරීම:</b> සංඛ්‍යා දෙකක් ආදානය කර, `IF` විධානය මගින් `num1` `num2` ට වඩා විශාල දැයි පරීක්ෂා කරයි. කොන්දේසිය අසත්‍ය බැවින්, `ELSE` කොටස ක්‍රියාත්මක වී, `num2` විශාල බව මුද්‍රණය කරයි.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 3: 1 සිට 10 දක්වා සංඛ්‍යා මුද්‍රණය කිරීම (WHILE Loop)</h4>
            <pre><code>BEGIN
    SET counter = 1
    WHILE counter <= 10
        PRINT counter
        SET counter = counter + 1
    ENDWHILE
END</code></pre>
            <h5 class="font-semibold text-sm mt-2">Hand Trace</h5>
            <div class="overflow-x-auto"><table class="w-full my-2 border text-center text-xs">
                <thead class="bg-muted"><tr><th class="p-1 border">counter</th><th class="p-1 border">counter <= 10?</th><th class="p-1 border">Output</th></tr></thead>
                <tbody>
                    <tr><td class="p-1 border">1</td><td class="p-1 border">True</td><td class="p-1 border">1</td></tr>
                    <tr><td class="p-1 border">2</td><td class="p-1 border">True</td><td class="p-1 border">2</td></tr>
                    <tr><td class="p-1 border">...</td><td class="p-1 border">...</td><td class="p-1 border">...</td></tr>
                    <tr><td class="p-1 border">10</td><td class="p-1 border">True</td><td class="p-1 border">10</td></tr>
                    <tr><td class="p-1 border">11</td><td class="p-1 border">False</td><td class="p-1 border">(Loop ends)</td></tr>
                </tbody>
            </table></div>
            <p class="text-sm mt-1"><b>පැහැදිලි කිරීම:</b> `counter` නමින් විචල්‍යයක් 1 න් ආරම්භ කරයි. `counter` හි අගය 10 ට වඩා අඩු හෝ සමාන වන තෙක් `WHILE` පුඩුව ක්‍රියාත්මක වේ. සෑම වටයකදීම, `counter` හි අගය මුද්‍රණය කර, එහි අගය 1 කින් වැඩි කරයි. `counter` 11 වූ විට, කොන්දේසිය අසත්‍ය වන අතර, පුඩුව නතර වේ.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 4: විෂයයන් 3ක ලකුණු වල සාමාන්‍යය සෙවීම</h4>
            <pre><code>BEGIN
    INPUT mark1, mark2, mark3
    SET total = mark1 + mark2 + mark3
    SET average = total / 3
    PRINT "Total marks: ", total
    PRINT "Average mark is: ", average
END</code></pre>
             <h5 class="font-semibold text-sm mt-2">Hand Trace (mark1=50, mark2=60, mark3=70)</h5>
            <div class="overflow-x-auto"><table class="w-full my-2 border text-center text-xs">
                <thead class="bg-muted"><tr><th class="p-1 border">mark1</th><th class="p-1 border">mark2</th><th class="p-1 border">mark3</th><th class="p-1 border">total</th><th class="p-1 border">average</th><th class="p-1 border">Output</th></tr></thead>
                <tbody>
                    <tr><td class="p-1 border">50</td><td class="p-1 border">60</td><td class="p-1 border">70</td><td class="p-1 border">?</td><td class="p-1 border">?</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">50</td><td class="p-1 border">60</td><td class="p-1 border">70</td><td class="p-1 border">180</td><td class="p-1 border">?</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">50</td><td class="p-1 border">60</td><td class="p-1 border">70</td><td class="p-1 border">180</td><td class="p-1 border">60</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">50</td><td class="p-1 border">60</td><td class="p-1 border">70</td><td class="p-1 border">180</td><td class="p-1 border">60</td><td class="p-1 border">Total marks: 180<br>Average mark is: 60</td></tr>
                </tbody>
            </table></div>
            <p class="text-sm mt-1"><b>පැහැදිලි කිරීම:</b> විෂයයන් තුනක ලකුණු ආදානය ලෙස ලබාගෙන, ඒවායේ එකතුව `total` ලෙස ගණනය කරයි. ඉන්පසු එම එකතුව 3න් බෙදා `average` (සාමාන්‍යය) සොයා ගනී. අවසානයේදී එකතුව සහ සාමාන්‍යය යන දෙකම ප්‍රතිදානය කරයි.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 5: යම් සංඛ්‍යාවක් ඔත්තේ ද ඉරට්ටේ ද යන්න සෙවීම</h4>
            <pre><code>BEGIN
    INPUT number
    SET remainder = number MOD 2
    IF remainder == 0 THEN
        PRINT number, " is an Even number."
    ELSE
        PRINT number, " is an Odd number."
    ENDIF
END</code></pre>
             <h5 class="font-semibold text-sm mt-2">Hand Trace (number=7)</h5>
            <div class="overflow-x-auto"><table class="w-full my-2 border text-center text-xs">
                <thead class="bg-muted"><tr><th class="p-1 border">number</th><th class="p-1 border">remainder</th><th class="p-1 border">remainder == 0?</th><th class="p-1 border">Output</th></tr></thead>
                <tbody>
                    <tr><td class="p-1 border">7</td><td class="p-1 border">?</td><td class="p-1 border">?</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">7</td><td class="p-1 border">1</td><td class="p-1 border">?</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">7</td><td class="p-1 border">1</td><td class="p-1 border">False</td><td class="p-1 border"></td></tr>
                    <tr><td class="p-1 border">7</td><td class="p-1 border">1</td><td class="p-1 border">False</td><td class="p-1 border">7 is an Odd number.</td></tr>
                </tbody>
            </table></div>
            <p class="text-sm mt-1"><b>පැහැදිලි කිරීම:</b> `MOD` ක්‍රියාකරු මගින් බෙදීමේදී ලැබෙන ශේෂය ලබාදේ. සංඛ්‍යාවක් 2න් බෙදූ විට ශේෂය 0 නම්, එය ඉරට්ටේ සංඛ්‍යාවකි. එසේ නොමැති නම් එය ඔත්තේ සංඛ්‍යාවකි. මෙම ව්‍යාජ කේතය එම තර්කනය ක්‍රියාත්මක කරයි.</p>
        </div>
        
        <hr class="my-8" />
        <h2>හස්ත රේඛණය (Hand Tracing / Dry Run)</h2>
        <p>ඇල්ගොරිතමයක් හෝ ව්‍යාජ කේතයක් ලියා අවසන් වූ පසු, එය නිවැරදිව ක්‍රියා කරන්නේ දැයි පරීක්ෂා කිරීමට අත් අනුරේඛනයක් භාවිතා කරයි. මෙහිදී, විවිධ ආදාන අගයන් සඳහා, වැඩසටහන පේළියෙන් පේළිය ක්‍රියාත්මක වන විට විචල්‍යයන්ගේ අගයන් වෙනස් වන ආකාරය වගුවක සටහන් කරනු ලැබේ. මෙමගින් ක්‍රමලේඛනය කිරීමට පෙරම ඇල්ගොරිතමයේ ඇති තාර්කික දෝෂ හඳුනාගත හැක.</p>
        <p>මෙය ගැටළු විසඳීමේ ක්‍රියාවලියේ "පරීක්ෂා කිරීමේ සහ නිදොස් කිරීමේ" අදියරේදී භාවිතා වන වැදගත් තාක්ෂණයකි.</p>
    `,
    tags: ["algorithms", "pseudocode", "hand tracing", "problem solving", "dry run"],
    relatedQuestions: ["pq-2022-p1-36", "pq-2022-p2-3a"],
};

    