
import type { Note } from "../../types";

export const note_1_1_1: Note = {
    id: "note-1-1-1",
    title: "දත්ත සහ තොරතුරු (Data and Information)",
    type: "html",
    content: `
      <h2>දත්ත සහ තොරතුරු (Data and Information)</h2>
      <p>තොරතුරු තාක්ෂණයේදී, දත්ත සහ තොරතුරු යනු නිතර හමුවන වචන දෙකක් වුවත්, ඒ දෙකෙහි පැහැදිලි වෙනසක් ඇත. සරලවම කිවහොත්, දත්ත යනු අමුද්‍රව්‍ය නම්, තොරතුරු යනු එම අමුද්‍රව්‍ය සැකසීමෙන් ලබාගන්නා ප්‍රයෝජනවත් ප්‍රතිඵලයයි. මෙම පරිවර්තනය තොරතුරු පද්ධතියක මූලිකම කාර්යයයි.</p>

        <div class="my-6 p-4 border rounded-lg bg-muted/30 flex justify-center">
            <svg viewBox="0 0 400 100" class="w-full max-w-md h-auto">
                <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" class="fill-foreground" />
                    </marker>
                </defs>

                <!-- Data Box -->
                <rect x="10" y="30" width="120" height="40" rx="5" class="fill-card stroke-foreground" stroke-width="1.5" />
                <text x="70" y="55" text-anchor="middle" class="font-semibold fill-foreground">දත්ත (Data)</text>
                
                <!-- Arrow -->
                <line x1="135" y1="50" x2="245" y2="50" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)" />
                <text x="190" y="45" text-anchor="middle" font-size="12" class="fill-muted-foreground">සැකසීම (Process)</text>

                <!-- Information Box -->
                <rect x="270" y="30" width="120" height="40" rx="5" class="fill-primary/20 stroke-primary" stroke-width="1.5" />
                <text x="330" y="55" text-anchor="middle" class="font-semibold fill-primary-foreground">තොරතුරු (Info)</text>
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
        
        <Activity id="activity-data-vs-info-quiz" />
    `,
    tags: ["data", "information", "knowledge", "DIKW pyramid"],
    relatedQuestions: []
};
