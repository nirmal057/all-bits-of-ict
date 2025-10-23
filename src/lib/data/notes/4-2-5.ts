
import type { Note } from "../../types";

export const note_4_2_5: Note = {
    id: "note-4-2-5",
    title: "විචල්‍ය-4 කානෝ සිතියම (4-Variable K-Map)",
    type: "html",
    content: `
      <h2>විචල්‍ය-4 කානෝ සිතියම (4-Variable K-Map)</h2>
      <p>විචල්‍ය හතරක් (උදා: A, B, C, D) සඳහා 4x4 කොටු ජාලයක් භාවිතා කරයි. මෙහි කොටු 16 (2⁴) ක් ඇත. පේළි සහ තීරු දෙකම සඳහා Gray කේත අනුපිළිවෙල භාවිතා වේ.</p>

      <h3>සිතියමේ ව්‍යුහය</h3>
      <p>විචල්‍ය දෙකක් (AB) පේළි සඳහාත්, අනෙක් විචල්‍ය දෙක (CD) තීරු සඳහාත් යොදා ගනී.</p>
      <div class="flex justify-center my-4">
        <svg viewBox="0 0 250 250" class="w-full max-w-xs h-auto">
          <rect x="50" y="50" width="200" height="200" class="fill-none stroke-foreground" stroke-width="1.5" />
          <line x1="50" y1="100" x2="250" y2="100" class="stroke-foreground" />
          <line x1="50" y1="150" x2="250" y2="150" class="stroke-foreground" />
          <line x1="50" y1="200" x2="250" y2="200" class="stroke-foreground" />
          <line x1="100" y1="50" x2="100" y2="250" class="stroke-foreground" />
          <line x1="150" y1="50" x2="150" y2="250" class="stroke-foreground" />
          <line x1="200" y1="50" x2="200" y2="250" class="stroke-foreground" />
          <text x="25" y="75" text-anchor="end">00</text>
          <text x="25" y="125" text-anchor="end">01</text>
          <text x="25" y="175" text-anchor="end">11</text>
          <text x="25" y="225" text-anchor="end">10</text>
          <text x="25" y="150" text-anchor="middle" transform="rotate(-90 25 150)">AB</text>
          <text x="125" y="40" text-anchor="middle">CD</text>
          <text x="75" y="45" text-anchor="middle">00</text>
          <text x="125" y="45" text-anchor="middle">01</text>
          <text x="175" y="45" text-anchor="middle">11</text>
          <text x="225" y="45" text-anchor="middle">10</text>
        </svg>
      </div>

      <h3>වටා එතීම (Wrap-around)</h3>
      <p>4-විචල්‍ය සිතියමක, දාරවල ඇති කොටු ද එකිනෙකට යාබද සේ සැලකේ. එනම්, ඉහළම පේළිය සහ පහළම පේළිය යාබද වන අතර, වම්පසම තීරුව සහ දකුණුපසම තීරුව ද යාබද වේ. මෙය සිලින්ඩරයක් හෝ ටෝරසයක් (torus) මෙන් සිතියම නැමීමකට සමාන වේ. මෙමගින්, දාරවල ඇති '1' කොටු එකට එකතු කර විශාල කාණ්ඩ සෑදිය හැක.</p>

       <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">උදාහරණය: Wrap-around කාණ්ඩ කිරීම</h4>
        <p>Z = A'B'C'D' + A'B'CD' + AB'C'D' + AB'CD' සඳහා සලකන්න.</p>
        <div class="flex justify-center my-4">
            <svg viewBox="0 0 260 260" class="w-full max-w-xs h-auto">
              <rect x="50" y="50" width="200" height="200" class="fill-none stroke-foreground" stroke-width="1.5" />
              <line x1="50" y1="100" x2="250" y2="100" class="stroke-foreground" /><line x1="50" y1="150" x2="250" y2="150" class="stroke-foreground" /><line x1="50" y1="200" x2="250" y2="200" class="stroke-foreground" />
              <line x1="100" y1="50" x2="100" y2="250" class="stroke-foreground" /><line x1="150" y1="50" x2="150" y2="250" class="stroke-foreground" /><line x1="200" y1="50" x2="200" y2="250" class="stroke-foreground" />
              <text x="25" y="75" text-anchor="end">00</text><text x="25" y="125" text-anchor="end">01</text><text x="25" y="175" text-anchor="end">11</text><text x="25" y="225" text-anchor="end">10</text>
              <text x="25" y="150" text-anchor="middle" transform="rotate(-90 25 150)">AB</text>
              <text x="125" y="40" text-anchor="middle">CD</text>
              <text x="75" y="45" text-anchor="middle">00</text><text x="125" y="45" text-anchor="middle">01</text><text x="175" y="45" text-anchor="middle">11</text><text x="225" y="45" text-anchor="middle">10</text>
              <text x="75" y="75" class="font-bold text-lg">1</text><text x="225" y="75" class="font-bold text-lg">1</text>
              <text x="75" y="225" class="font-bold text-lg">1</text><text x="225" y="225" class="font-bold text-lg">1</text>
              <rect x="55" y="55" width="40" height="40" rx="5" class="fill-blue-500/20 stroke-blue-500" stroke-width="2" />
              <rect x="205" y="55" width="40" height="40" rx="5" class="fill-blue-500/20 stroke-blue-500" stroke-width="2" />
              <rect x="55" y="205" width="40" height="40" rx="5" class="fill-blue-500/20 stroke-blue-500" stroke-width="2" />
              <rect x="205" y="205" width="40" height="40" rx="5" class="fill-blue-500/20 stroke-blue-500" stroke-width="2" />
            </svg>
        </div>
        <p>මෙහිදී, සිතියමේ කොන් හතරේ ඇති '1' කොටු හතරම එකට කාණ්ඩ කළ හැක. මෙම කාණ්ඩය පුරා B'=0 (B=0) සහ D'=0 (D=0) වෙනස් නොවේ. A සහ C විචල්‍යයන් වෙනස් වේ. එබැවින්, සුළු කළ ප්‍රකාශනය <b>Z = B'D'</b> වේ.</p>
      </div>
    `,
    tags: ["k-map", "boolean algebra", "4-variable", "simplification", "wrap-around"],
    relatedQuestions: [],
};
`