
import type { Note } from "../../types";

export const note_4_2_5: Note = {
    id: "note-4-2-5",
    title: "විචල්‍ය-4 කානෝ සිතියම (4-Variable K-Map)",
    type: "html",
    content: `
      <h2>විචල්‍ය-4 කානෝ සිතියම (4-Variable K-Map)</h2>
      <p>විචල්‍ය හතරක් (උදා: A, B, C, D) සහිත ප්‍රකාශන සුළු කිරීම සඳහා 4-විචල්‍ය සිතියම භාවිතා වේ. මෙය 4x4 ජාලයකින් සමන්විත වන අතර, මුළු කොටු 16 (2⁴) ක් ඇත. සංකීර්ණ බූලීය ප්‍රකාශන සරල කිරීම සඳහා මෙම සිතියම ඉතා ප්‍රබල මෙවලමකි, නමුත් එහි ඇති "වටා එතීමේ" (wrap-around) යාබදතාවය නිවැරදිව අවබෝධ කර ගැනීම ඉතා වැදගත් වේ.</p>

      <h3>සිතියමේ ව්‍යුහය</h3>
      <p>සිතියම ගොඩනැගීමේදී, විචල්‍ය දෙකක් (උදා: AB) පේළි නිරූපණය කිරීමටත්, අනෙක් විචල්‍ය දෙක (උදා: CD) තීරු නිරූපණය කිරීමටත් යොදා ගනී. 3-විචල්‍ය සිතියමේ මෙන්ම, මෙහිදීද පේළි සහ තීරු දෙකම සඳහා <b>Gray කේත අනුපිළිවෙල (00, 01, 11, 10)</b> භාවිතා කිරීම අත්‍යවශ්‍ය වේ. මෙමගින්, ඕනෑම යාබද පේළි දෙකක් හෝ යාබද තීරු දෙකක් අතර වෙනස් වන්නේ එක් බිටුවක් පමණක් බව සහතික කෙරේ.</p>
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

      <h3>වටා එතීම (Wrap-around Adjacency)</h3>
      <p>4-විචල්‍ය සිතියමක යාබදතාවය තේරුම් ගැනීමට, එය පැතලි ජාලයක් ලෙස නොව, ගෝලයක් හෝ ටෝරසයක් (torus - ඩෝනට් එකක හැඩය) මෙන් සිතිය යුතුය. இதன் பொருள்:</p>
      <ul>
          <li>ඉහළම පේළිය (AB=00) සහ පහළම පේළිය (AB=10) එකිනෙකට යාබද වේ.</li>
          <li>වම්පසම තීරුව (CD=00) සහ දකුණුපසම තීරුව (CD=10) එකිනෙකට යාබද වේ.</li>
      </ul>
      <p>මෙම සංකල්පය නිසා, සිතියමේ දාරවල සහ කොන් වල ඇති '1' කොටු, එකිනෙක සමඟ කාණ්ඩ කර, වඩාත් සරල පද ලබා ගැනීමට ඉඩ සැලසේ. උදාහරණයක් ලෙස, සිතියමේ කොන් හතරේ ඇති '1' කොටු හතරම එකට කාණ්ඩ කළ හැක.</p>

       <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">උදාහරණය: Wrap-around කාණ්ඩ කිරීම</h4>
        <p>Z = A'B'C'D' + A'B'CD' + AB'C'D' + AB'CD' සඳහා සලකා බලන්න. මෙය සිතියමේ කොන් හතරේ '1' හතරක් ලෙස දිස්වේ.</p>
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
        <p>මෙහිදී, සිතියමේ කොන් හතරේ ඇති '1' කොටු හතරම එකට කාණ්ඩ කළ හැක. මෙම කාණ්ඩය තුළ:</p>
        <ul class="text-sm list-disc pl-5">
            <li>A හි අගය 0 සිට 1 ට වෙනස් වේ (එබැවින් A ඉවත් වේ).</li>
            <li>B හි අගය 0 (පේළි 1 සහ 4) සහ 0 (පේළි 1 සහ 4) ලෙස වෙනස් නොවේ. එබැවින් <b>B'</b> ඉතිරි වේ.</li>
            <li>C හි අගය 0 සිට 1 ට වෙනස් වේ (එබැවින් C ඉවත් වේ).</li>
            <li>D හි අගය 0 (තීරු 1 සහ 4) සහ 0 (තීරු 1 සහ 4) ලෙස වෙනස් නොවේ. එබැවින් <b>D'</b> ඉතිරි වේ.</li>
        </ul>
        <p class="font-bold text-center mt-2">එබැවින්, සුළු කළ ප්‍රකාශනය <b>Z = B'D'</b> වේ.</p>
      </div>
    `,
    tags: ["k-map", "boolean algebra", "4-variable", "simplification", "wrap-around"],
    relatedQuestions: [],
};

    