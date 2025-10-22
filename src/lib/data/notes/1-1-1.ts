
import type { Note } from "../../types";

export const note_1_1_1: Note = {
    id: "note-1-1-1",
    title: "දත්ත, තොරතුරු, සහ දැනුම",
    type: "html",
    content: `
      <h2>දත්ත, තොරතුරු, සහ දැනුම (DIK ආකෘතිය)</h2>
      <p>තොරතුරු තාක්ෂණයේදී, දත්ත සහ තොරතුරු යනු නිතර හමුවන වචන දෙකක් වුවත්, ඒ දෙකෙහි පැහැදිලි වෙනසක් ඇත. සරලවම කිවහොත්, දත්ත යනු අමුද්‍රව්‍ය නම්, තොරතුරු යනු එම අමුද්‍රව්‍ය සැකසීමෙන් ලබාගන්නා ප්‍රයෝජනවත් ප්‍රතිඵලයයි. මෙම සංකල්ප තවදුරටත් දැනුම දක්වා විහිදෙන පිරමීඩයක් (DIK Pyramid) ලෙස දැක්විය හැක.</p>

        <div class="my-6 p-4 border rounded-lg bg-muted/30 flex justify-center">
            <svg viewBox="0 0 300 200" class="w-full max-w-sm h-auto">
                <defs>
                    <linearGradient id="pyramid-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color:hsl(var(--primary));stop-opacity:0.6" />
                        <stop offset="100%" style="stop-color:hsl(var(--primary));stop-opacity:0.1" />
                    </linearGradient>
                </defs>
                
                <polygon points="150,20 290,200 10,200" style="fill:url(#pyramid-gradient);" />
                
                <line x1="10" y1="200" x2="290" y2="200" class="stroke-border" stroke-width="1"/>
                
                <text x="150" y="180" text-anchor="middle" class="font-bold text-lg fill-foreground">දත්ත (Data)</text>
                <text x="150" y="195" text-anchor="middle" class="text-xs fill-muted-foreground">අමු කරුණු</text>
                
                <line x1="65" y1="135" x2="235" y2="135" class="stroke-border" stroke-dasharray="2 2" />
                <text x="150" y="115" text-anchor="middle" class="font-bold text-lg fill-foreground">තොරතුරු (Information)</text>
                <text x="150" y="130" text-anchor="middle" class="text-xs fill-muted-foreground">සන්දර්භගත කළ දත්ත</text>
                
                <line x1="105" y1="70" x2="195" y2="70" class="stroke-border" stroke-dasharray="2 2" />
                <text x="150" y="50" text-anchor="middle" class="font-bold text-lg fill-foreground">දැනුම (Knowledge)</text>
                <text x="150" y="65" text-anchor="middle" class="text-xs fill-muted-foreground">ක්‍රියාවට නැංවිය හැකි තොරතුරු</text>

            </svg>
        </div>

        <h3>දත්ත (Data)</h3>
        <p>දත්ත යනු කිසිදු සැකසීමකට ලක් නොකළ, සංවිධානය නොවූ අමු කරුණු, සංඛ්‍යා, හෝ සංකේත වේ. දත්ත වලට තනිවම පැහැදිලි අර්ථයක් හෝ සන්දර්භයක් නොමැත.</p>
        <p><b>උදාහරණ:</b></p>
        <ul class="list-disc pl-5">
            <li>78, 90, 65 (සංඛ්‍යා සමූහයක්)</li>
            <li>"නිමල්", "කොළඹ" (වචන කිහිපයක්)</li>
            <li>2025/10/17 (දිනයක්)</li>
            <li>රතු (වර්ණයක්)</li>
        </ul>
        <p>මෙම උදාහරණ දෙස බැලූ විට, '78' යනු කුමක්ද? එය ලකුණු ද, බස් රථ අංකයක් ද, නැතහොත් වයස ද යන්න අපට කිව නොහැක. එබැවින් එය හුදෙක් දත්තයකි.</p>

        <h3>තොරතුරු (Information)</h3>
        <p>තොරතුරු යනු අර්ථයක් ලබා දීම සඳහා සකස් කරන ලද, සංවිධානය කරන ලද සහ ව්‍යුහගත කරන ලද දත්ත වේ. තොරතුරු, තීරණ ගැනීම සඳහා ප්‍රයෝජනවත් වන අතර යම් සන්දර්භයක් තුළ අර්ථවත් වේ.</p>
        <p><b>උදාහරණ:</b></p>
        <ul class="list-disc pl-5">
            <li>"නිමල්ගේ තොරතුරු තාක්ෂණ විෂය සඳහා ලකුණු 78කි." (මෙහි '78' යන දත්තයට අර්ථයක් ලැබී ඇත)</li>
            <li>"2025 ඔක්තෝබර් 17 වන දින, නිමල් කොළඹ සිට පැමිණියේය."</li>
        </ul>

        <h3>දැනුම (Knowledge)</h3>
        <p>දැනුම යනු තොරතුරු, අත්දැකීම්, සහ නීති රීති සමග සම්බන්ධ කර, ගැටලුවක් විසඳීමට හෝ යමක් තේරුම් ගැනීමට භාවිතා කිරීමයි.</p>
        <p><b>උදාහරණය:</b></p>
        <ul class="list-disc pl-5">
            <li><b>තොරතුර:</b> "නිමල්ගේ ලකුණු 78යි. විභාගයේ සමත් වීමට ලකුණු 50ක් අවශ්‍යයි."</li>
            <li><b>දැනුම:</b> "නිමල්ගේ ලකුණු (78) සමත් වීමේ ලකුණට (50) වඩා වැඩි නිසා, නිමල් විභාගය සමත් වී ඇත."</li>
        </ul>
        
        <Activity id="activity-data-vs-info-quiz" />
    `,
    tags: ["data", "information", "knowledge", "DIKW pyramid"],
    relatedQuestions: []
};
