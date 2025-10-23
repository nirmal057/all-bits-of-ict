
import type { Note } from "../../types";

export const note_4_2_4: Note = {
    id: "note-4-2-4",
    title: "විචල්‍ය-3 කානෝ සිතියම (3-Variable K-Map)",
    type: "html",
    content: `
      <h2>විචල්‍ය-3 කානෝ සිතියම (3-Variable K-Map)</h2>
      <p>විචල්‍ය තුනක් (උදා: A, B, C) සඳහා 2x4 කොටු ජාලයක් භාවිතා කරයි. මෙහි කොටු 8 (2³) ක් ඇත. Gray කේත අනුපිළිවෙල (00, 01, 11, 10) මෙහිදී අත්‍යවශ්‍ය වේ.</p>
      
      <h3>සිතියමේ ව්‍යුහය</h3>
      <p>එක් විචල්‍යයක් (A) පේළි සඳහාත්, අනෙක් විචල්‍ය දෙක (BC) තීරු සඳහාත් යොදා ගනී.</p>
       <div class="flex justify-center my-4">
        <svg viewBox="0 0 250 150" class="w-full max-w-sm h-auto">
          <rect x="50" y="50" width="200" height="80" class="fill-none stroke-foreground" stroke-width="1.5" />
          <line x1="50" y1="90" x2="250" y2="90" class="stroke-foreground" />
          <line x1="100" y1="50" x2="100" y2="130" class="stroke-foreground" />
          <line x1="150" y1="50" x2="150" y2="130" class="stroke-foreground" />
          <line x1="200" y1="50" x2="200" y2="130" class="stroke-foreground" />
          <text x="35" y="70" text-anchor="end">A=0</text>
          <text x="35" y="110" text-anchor="end">A=1</text>
          <text x="125" y="40" text-anchor="middle">BC</text>
          <text x="75" y="45" text-anchor="middle">00</text>
          <text x="125" y="45" text-anchor="middle">01</text>
          <text x="175" y="45" text-anchor="middle">11</text>
          <text x="225" y="45" text-anchor="middle">10</text>
        </svg>
      </div>

      <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">උදාහරණය: 2024 A/L Paper I, Q14</h4>
        <p>දී ඇති K-map එක සලකා බලන්න:</p>
        <div class="flex justify-center my-4">
           <Component id="diagram-2024-p1-14" />
        </div>
        <p><b>පියවර 1:</b> '1' ඇති කොටු කාණ්ඩ කරන්න. මෙහිදී, x̅yz' (010) සහ x̅yz (011) යනුවෙන් වැරදියට වටහා ගත හැක. නිවැරදි විචල්‍ය නම් y, z, x වේ. K-map එකේ අනුපිළිවෙල අනුව, පේළි y, තීරු xz වේ.</p>
        <ul class="text-sm list-decimal pl-5 mt-2">
            <li>සිතියමේ '1' ඇත්තේ y=0, xz=01 (A'B) සහ y=1, xz=01 (AB) යන කොටු වලය. එනම්, y'x̅z සහ yx̅z.</li>
            <li>මෙම '1' කොටු දෙක සිරස්ව යාබදව පිහිටයි. අපට ඒවා එකට කාණ්ඩ කළ හැක.</li>
        </ul>
        <p><b>පියවර 2:</b> කාණ්ඩය සඳහා සුළු කළ පදය සොයන්න.</p>
        <ul class="text-sm list-disc pl-5">
            <li>මෙම සිරස් කාණ්ඩය පුරා, <b>x=0 සහ z=1</b> යන්න වෙනස් නොවේ.</li>
            <li>නමුත්, y හි අගය 0 සිට 1 දක්වා වෙනස් වේ. එබැවින්, 'y' විචල්‍යය ප්‍රකාශනයෙන් ඉවත් වේ.</li>
            <li>x=0 බැවින් <b>x̅</b> ලෙසත්, z=1 බැවින් <b>z</b> ලෙසත් ගනු ලැබේ.</li>
        </ul>
        <p><b>පියවර 3:</b> අවසාන ප්‍රකාශනය ලියන්න.</p>
        <p class="font-bold text-center mt-2">සරල කළ ප්‍රකාශනය: x̅z</p>
      </div>
    `,
    tags: ["k-map", "boolean algebra", "3-variable", "simplification"],
    relatedQuestions: [{ id: "pq-2024-p1-14" }],
};
