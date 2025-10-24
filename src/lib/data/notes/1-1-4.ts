
import type { Note } from "../../types";

export const note_1_1_4: Note = {
    id: "note-1-1-4",
    title: "දත්ත ජීවන චක්‍රය: හැඳින්වීම",
    type: "html",
    content: `
      <h2>දත්ත ජීවන චක්‍රය (Data Life Cycle)</h2>
      <p>දත්ත, එහි නිර්මාණයේ සිට යල් පැන ගොස් ඉවත් කරන තෙක් ගමන් කරන අනුක්‍රමික අදියර සමූහය "දත්ත ජීවන චක්‍රය" ලෙස හැඳින්වේ. මෙම චක්‍රය අවබෝධ කර ගැනීමෙන්, දත්ත නිවැරදිව, ආරක්ෂිතව, සහ කාර්යක්ෂමව කළමනාකරණය කිරීමට ආයතනවලට හැකි වේ. මෙය හරියට බීජයක් සිටුවා, ගසක් වැඩී, පල දී, අවසානයේ වියළී යන ස්වභාවික චක්‍රයක් වැනිය.</p>
      
      <p>මෙම චක්‍රය ප්‍රධාන අදියර 3 කට බෙදිය හැක. ඊළඟ සටහන් වලදී අපි මෙම එක් එක් අදියර පිළිබඳව විස්තරාත්මකව ඉගෙන ගනිමු.</p>
      <ol class="list-decimal list-inside space-y-2 mt-4">
        <li><b>දත්ත නිර්මාණය/එකතු කිරීම (Data Creation/Collection):</b> දත්ත පද්ධතියට ඇතුළු වන මූලිකම අදියර.</li>
        <li><b>දත්ත කළමනාකරණය සහ භාවිතය (Data Management and Usage):</b> දත්ත ගබඩා කිරීම, සැකසීම සහ ප්‍රයෝජනයට ගැනීම.</li>
        <li><b>අභාවිත දත්ත ඉවත් කිරීම (Data Disposal):</b> තවදුරටත් අවශ්‍ය නොවන දත්ත ආරක්ෂිතව ඉවත් කිරීම.</li>
      </ol>
      
      <div class="my-6 p-4 border rounded-lg bg-muted/30 flex justify-center">
            <svg viewBox="0 0 600 120" class="w-full max-w-2xl h-auto">
                <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" class="fill-foreground" />
                    </marker>
                </defs>
                <!-- Creation Box -->
                <rect x="10" y="30" width="150" height="60" rx="5" class="fill-card stroke-foreground" stroke-width="1.5" />
                <text x="85" y="65" text-anchor="middle" class="font-semibold fill-foreground">දත්ත නිර්මාණය</text>
                
                <!-- Arrow 1 -->
                <line x1="165" y1="60" x2="215" y2="60" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)" />
                
                <!-- Management Box -->
                <rect x="225" y="30" width="150" height="60" rx="5" class="fill-card stroke-foreground" stroke-width="1.5" />
                <text x="300" y="65" text-anchor="middle" class="font-semibold fill-foreground">කළමනාකරණය</text>
                
                 <!-- Arrow 2 -->
                <line x1="380" y1="60" x2="430" y2="60" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)" />

                <!-- Disposal Box -->
                <rect x="440" y="30" width="150" height="60" rx="5" class="fill-card stroke-foreground" stroke-width="1.5" />
                <text x="515" y="65" text-anchor="middle" class="font-semibold fill-foreground">ඉවත් කිරීම</text>
            </svg>
        </div>
    `,
    tags: ["data", "lifecycle", "creation", "storage", "archiving", "destruction"],
    relatedQuestions: ["pq-2023-p2-2a"],
};

    