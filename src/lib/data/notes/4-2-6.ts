
import type { Note } from "../../types";

export const note_4_2_6: Note = {
    id: "note-4-2-6",
    title: "'Don't Care' කොන්දේසි",
    type: "html",
    content: `
      <h2>'Don't Care' කොන්දේසි ('X')</h2>
      <p>සමහර තාර්කික පරිපථ වලදී, ඇතැම් ආදාන සංයෝජන කිසි විටෙකත් සිදු නොවිය හැක, නැතහොත් එම ආදාන සංයෝජනය සඳහා ලැබෙන ප්‍රතිදානය කුමක් වුවත් කමක් නැත. මෙම අවස්ථා "Don't Care" කොන්දේසි ලෙස හැඳින්වෙන අතර, කානෝ සිතියමේ 'X' ලකුණින් දැක්වේ.</p>
      
      <h3>'Don't Care' කොන්දේසි භාවිතයේ වාසිය</h3>
      <p>'X' කොටුවක්, කාණ්ඩයක් සෑදීමේදී '1' කොටුවක් ලෙස සැලකිය හැක, නමුත් එය කාණ්ඩයකට ඇතුළත් කිරීම අනිවාර්ය නොවේ. මෙහි ප්‍රධාන වාසිය නම්, 'X' කොටු උපායශීලීව භාවිතා කර, <b>හැකි විශාලතම කාණ්ඩ</b> සෑදීමට හැකි වීමයි. විශාල කාණ්ඩ වලින් ලැබෙන පද වල විචල්‍යයන් අඩු බැවින්, අවසාන බූලීය ප්‍රකාශනය වඩාත් සරල වේ.</p>

      <div class="my-6 p-4 border rounded-lg bg-background">
        <h4 class="font-bold text-lg mb-2">උදාහරණය</h4>
        <p>පහත K-map එක සලකා බලන්න.</p>
        <div class="flex justify-center my-4">
          <svg viewBox="0 0 260 160" class="w-full max-w-sm h-auto">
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
            <!-- Values -->
            <text x="75" y="110" class="text-lg font-bold">1</text>
            <text x="125" y="110" class="text-lg font-bold">1</text>
            <text x="175" y="110" class="text-lg font-bold text-red-500">X</text>
            <text x="225" y="110" class="text-lg font-bold text-red-500">X</text>
            <text x="175" y="70" class="text-lg font-bold">1</text>
            <!-- Grouping -->
            <rect x="55" y="95" width="190" height="40" rx="5" class="fill-blue-500/20" stroke="hsl(var(--primary))" stroke-width="2" />
            <rect x="155" y="55" width="40" height="90" rx="5" class="fill-green-500/20" stroke="hsl(var(--chart-2))" stroke-width="2" />
          </svg>
        </div>
        <p><b>පැහැදිලි කිරීම:</b></p>
        <ul class="text-sm list-disc pl-5">
            <li>'X' නොමැතිව කාණ්ඩ කළේ නම්, අපට '1' කොටු දෙකකින් යුත් කාණ්ඩ දෙකක් ලැබේ (<code>AB'</code> සහ <code>AC'</code>).</li>
            <li>නමුත්, 'X' කොටු '1' ලෙස සලකා, අපට '1' කොටු හතරකින් යුත් විශාල කාණ්ඩයක් (නිල් පාට) සහ '1' කොටු දෙකකින් යුත් තවත් කාණ්ඩයක් (කොළ පාට) සෑදිය හැක.</li>
            <li><b>නිල් කාණ්ඩය (පේළිය):</b> මෙම කාණ්ඩය පුරා A=1 වෙනස් නොවේ. B සහ C වෙනස් වේ. එබැවින් පදය <b>A</b> වේ.</li>
            <li><b>කොළ කාණ්ඩය (සිරස්):</b> මෙම කාණ්ඩය පුරා B=1, C=1 වෙනස් නොවේ. A වෙනස් වේ. එබැවින් පදය <b>BC</b> වේ.</li>
        </ul>
         <p class="font-bold text-center mt-2">සුළු කළ ප්‍රකාශනය: Z = A + BC</p>
         <p class="text-sm mt-2">මෙය 'X' නොමැතිව ලබාගත් <code>AB' + AC'</code> ප්‍රකාශනයට වඩා සරල බව පෙනේ.</p>
      </div>
    `,
    tags: ["k-map", "boolean algebra", "don't care", "x conditions", "simplification"],
    relatedQuestions: [],
};
