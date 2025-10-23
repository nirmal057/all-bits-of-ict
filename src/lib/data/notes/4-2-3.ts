
import type { Note } from "../../types";

export const note_4_2_3: Note = {
    id: "note-4-2-3",
    title: "විචල්‍ය-2 කානෝ සිතියම (2-Variable K-Map)",
    type: "html",
    content: `
      <h2>විචල්‍ය-2 කානෝ සිතියම (2-Variable K-Map)</h2>
      <p>විචල්‍ය දෙකක් (උදා: A සහ B) ඇති බූලීය ශ්‍රිතයක් සඳහා 2x2 කොටු ජාලයක් භාවිතා කරයි. මෙහි කොටු 4 (2²) ක් ඇත.</p>
      
      <h3>සිතියමේ ව්‍යුහය</h3>
      <p>එක් විචල්‍යයක් (A) පේළි සඳහාත්, අනෙක් විචල්‍යය (B) තීරු සඳහාත් යොදා ගනී. එක් එක් කොටුව, සත්‍යතා වගුවේ එක් එක් ආදාන සංයෝජනයට අනුරූප වේ.</p>
      <div class="flex justify-center my-4">
        <svg viewBox="0 0 150 150" class="w-48 h-auto">
          <rect x="50" y="50" width="100" height="100" class="fill-none stroke-foreground" stroke-width="1.5" />
          <line x1="50" y1="100" x2="150" y2="100" class="stroke-foreground" />
          <line x1="100" y1="50" x2="100" y2="150" class="stroke-foreground" />
          <text x="25" y="75" text-anchor="middle">A=0</text>
          <text x="25" y="125" text-anchor="middle">A=1</text>
          <text x="75" y="40" text-anchor="middle">B=0</text>
          <text x="125" y="40" text-anchor="middle">B=1</text>
          <text x="75" y="75" text-anchor="middle" class="fill-muted-foreground">m0</text>
          <text x="125" y="75" text-anchor="middle" class="fill-muted-foreground">m1</text>
          <text x="75" y="125" text-anchor="middle" class="fill-muted-foreground">m2</text>
          <text x="125" y="125" text-anchor="middle" class="fill-muted-foreground">m3</text>
        </svg>
      </div>

      <h3>කාණ්ඩ කිරීමේ නීති (Grouping Rules)</h3>
      <ol>
        <li><b>කාණ්ඩයේ ප්‍රමාණය:</b> යාබද '1' කොටු, දෙකේ බලයන්හි (1, 2, 4) ප්‍රමාණයේ කාණ්ඩ වලට එකතු කරන්න.</li>
        <li><b>කාණ්ඩයේ හැඩය:</b> කාණ්ඩ, සෘජුකෝණාස්‍ර හෝ හතරැස් විය යුතුය.</li>
        <li><b>අතිච්ඡාදනය (Overlapping):</b> විශාලම හැකි කාණ්ඩ සෑදීම සඳහා, කාණ්ඩ එකිනෙක මතින් යාමට (overlap) අවසර ඇත.</li>
        <li><b>සියලු '1' ආවරණය කිරීම:</b> සිතියමේ ඇති සෑම '1' කොටුවක්ම අවම වශයෙන් එක් කාණ්ඩයකට හෝ ඇතුළත් විය යුතුය.</li>
      </ol>

      <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">උදාහරණය: Z = A'B + AB' + AB</h4>
        <p><b>පියවර 1:</b> සත්‍යතා වගුවෙන් හෝ ප්‍රකාශනයෙන් K-map එක පුරවන්න.</p>
        <div class="flex justify-center my-4">
            <svg viewBox="0 0 160 150" class="w-48 h-auto">
              <rect x="50" y="50" width="100" height="100" class="fill-none stroke-foreground" stroke-width="1.5" />
              <line x1="50" y1="100" x2="150" y2="100" class="stroke-foreground" />
              <line x1="100" y1="50" x2="100" y2="150" class="stroke-foreground" />
              <text x="25" y="75" text-anchor="middle">A=0</text>
              <text x="25" y="125" text-anchor="middle">A=1</text>
              <text x="75" y="40" text-anchor="middle">B=0</text>
              <text x="125" y="40" text-anchor="middle">B=1</text>
              <text x="75" y="75" text-anchor="middle" class="text-lg">0</text>
              <text x="125" y="75" text-anchor="middle" class="text-lg font-bold">1</text>
              <text x="75" y="125" text-anchor="middle" class="text-lg font-bold">1</text>
              <text x="125" y="125" text-anchor="middle" class="text-lg font-bold">1</text>
              <!-- Groupings -->
              <rect x="55" y="105" width="90" height="40" rx="5" class="fill-blue-500/20 stroke-blue-500" stroke-width="2" />
              <rect x="105" y="55" width="40" height="90" rx="5" class="fill-green-500/20" stroke-green-500" stroke-width="2" />
            </svg>
        </div>
        <p><b>පියවර 2:</b> යාබද '1' කොටු කාණ්ඩ කරන්න.</p>
        <ul class="text-sm list-disc pl-5">
            <li><b>නිල් කාණ්ඩය (තිරස්):</b> A=1 වන පේළියේ ඇති '1' දෙක. මෙම කාණ්ඩය පුරා A=1 වෙනස් නොවේ, නමුත් B අගය 0 සිට 1 ට වෙනස් වේ. එබැවින් මෙම කාණ්ඩය සඳහා පදය <b>A</b> වේ.</li>
            <li><b>කොළ කාණ්ඩය (සිරස්):</b> B=1 වන තීරුවේ ඇති '1' දෙක. මෙම කාණ්ඩය පුරා B=1 වෙනස් නොවේ, නමුත් A අගය 0 සිට 1 ට වෙනස් වේ. එබැවින් මෙම කාණ්ඩය සඳහා පදය <b>B</b> වේ.</li>
        </ul>
        <p><b>පියවර 3:</b> කාණ්ඩ වලින් ලැබුණු පද එකතු කරන්න.</p>
        <p class="font-bold text-center mt-2">Z = A + B</p>
      </div>
    `,
    tags: ["k-map", "boolean algebra", "2-variable", "simplification"],
    relatedQuestions: [],
};
