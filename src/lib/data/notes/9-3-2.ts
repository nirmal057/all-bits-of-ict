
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
                    <tr><td class="p-2 border"><code>SET, CALCULATE, PROCESS</code></td><td class="p-2 border">ගණනය කිරීම් හෝ අගයක් පැවරීම.</td><td class="p-2 border"><code>SET total = mark1 + mark2</code></td></tr>
                    <tr><td class="p-2 border"><code>IF...THEN...ELSE...ENDIF</code></td><td class="p-2 border">කොන්දේසි මත පදනම්ව තීරණ ගැනීම.</td><td class="p-2 border"><code>IF age > 18 THEN ... ELSE ... ENDIF</code></td></tr>
                    <tr><td class="p-2 border"><code>WHILE...ENDWHILE</code></td><td class="p-2 border">කොන්දේසියක් සත්‍ය වන තාක් නැවත නැවත ක්‍රියාත්මක වීම (Loop).</td><td class="p-2 border"><code>WHILE count < 5 ... ENDWHILE</code></td></tr>
                    <tr><td class="p-2 border"><code>FOR...ENDFOR</code></td><td class="p-2 border">නිශ්චිත වාර ගණනක් නැවත නැවත ක්‍රියාත්මක වීම (Loop).</td><td class="p-2 border"><code>FOR i from 1 to 10 ... ENDFOR</code></td></tr>
                </tbody>
            </table>
        </div>

        <h3>උදාහරණය: යම් සංඛ්‍යාවක් ඔත්තේ ද ඉරට්ටේ ද යන්න සෙවීම</h3>
        <pre><code>BEGIN
    INPUT number
    SET remainder = number MOD 2
    IF remainder == 0 THEN
        PRINT number, " is an Even number."
    ELSE
        PRINT number, " is an Odd number."
    ENDIF
END</code></pre>
        <p class="text-sm mt-2"><b>පැහැදිලි කිරීම:</b> <code>MOD</code> ක්‍රියාකරු මගින් බෙදීමේදී ලැබෙන ශේෂය ලබාදේ. සංඛ්‍යාවක් 2න් බෙදූ විට ශේෂය 0 නම්, එය ඉරට්ටේ සංඛ්‍යාවකි. එසේ නොමැති නම් එය ඔත්තේ සංඛ්‍යාවකි. මෙම ව්‍යාජ කේතය එම තර්කනය ක්‍රියාත්මක කරයි.</p>

        <hr class="my-8" />
        <h2>හස්ත රේඛණය (Hand Tracing / Dry Run)</h2>
        <p>ඇල්ගොරිතමයක් හෝ ව්‍යාජ කේතයක් ලියා අවසන් වූ පසු, එය නිවැරදිව ක්‍රියා කරන්නේ දැයි පරීක්ෂා කිරීමට අත් අනුරේඛනයක් භාවිතා කරයි. මෙහිදී, විවිධ ආදාන අගයන් සඳහා, වැඩසටහන පේළියෙන් පේළිය ක්‍රියාත්මක වන විට විචල්‍යයන්ගේ අගයන් වෙනස් වන ආකාරය වගුවක සටහන් කරනු ලැබේ. මෙමගින් ක්‍රමලේඛනය කිරීමට පෙරම ඇල්ගොරිතමයේ ඇති තාර්කික දෝෂ හඳුනාගත හැක.</p>
        <p>මෙය ගැටළු විසඳීමේ ක්‍රියාවලියේ "පරීක්ෂා කිරීමේ සහ නිදොස් කිරීමේ" අදියරේදී භාවිතා වන වැදගත් තාක්ෂණයකි.</p>
    `,
    tags: ["algorithms", "pseudocode", "hand tracing", "problem solving", "dry run"],
    relatedQuestions: ["pq-2022-p1-36", "pq-2022-p2-3a"],
};
