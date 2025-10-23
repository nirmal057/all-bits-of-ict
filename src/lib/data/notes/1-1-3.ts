
import type { Note } from "../../types";

export const note_1_1_3: Note = {
    id: "note-1-1-3",
    title: "දත්ත වර්ග",
    type: "html",
    content: `
      <h2>දත්ත වර්ග (Types of Data)</h2>
      <p>එකතු කරනු ලබන දත්ත ඒවායේ ස්වභාවය අනුව ප්‍රධාන වර්ග දෙකකට බෙදිය හැක.</p>

      <div class="my-6 p-4 border rounded-lg bg-muted/30 text-center not-prose flex flex-col items-center">
        <h3 class="font-bold text-lg mb-4">දත්ත වර්ගීකරණ ධූරාවලිය</h3>
        <svg viewBox="0 0 400 220" class="w-full max-w-lg h-auto">
            <!-- Main Box -->
            <rect x="125" y="10" width="150" height="40" rx="5" class="fill-card stroke-foreground" />
            <text x="200" y="35" text-anchor="middle" class="font-semibold">දත්ත (Data)</text>

            <!-- Lines to main branches -->
            <line x1="200" y1="50" x2="200" y2="70" class="stroke-foreground" />
            <line x1="100" y1="70" x2="300" y2="70" class="stroke-foreground" />
            
            <!-- Qualitative Branch -->
            <line x1="100" y1="70" x2="100" y2="90" class="stroke-foreground" />
            <rect x="25" y="90" width="150" height="40" rx="5" class="fill-card stroke-foreground" />
            <text x="100" y="115" text-anchor="middle">ගුණාත්මක (Qualitative)</text>

            <!-- Quantitative Branch -->
            <line x1="300" y1="70" x2="300" y2="90" class="stroke-foreground" />
            <rect x="225" y="90" width="150" height="40" rx="5" class="fill-card stroke-foreground" />
            <text x="300" y="115" text-anchor="middle">ප්‍රමාණාත්මක (Quantitative)</text>

            <!-- Lines to sub-branches -->
            <line x1="300" y1="130" x2="300" y2="150" class="stroke-foreground" />
            <line x1="250" y1="150" x2="350" y2="150" class="stroke-foreground" />

            <!-- Discrete Branch -->
            <line x1="250" y1="150" x2="250" y2="170" class="stroke-foreground" />
            <rect x="190" y="170" width="120" height="40" rx="5" class="fill-card stroke-foreground" />
            <text x="250" y="195" text-anchor="middle" class="text-sm">විවික්ත (Discrete)</text>

            <!-- Continuous Branch -->
            <line x1="350" y1="150" x2="350" y2="170" class="stroke-foreground" />
            <rect x="290" y="170" width="120" height="40" rx="5" class="fill-card stroke-foreground" />
            <text x="350" y="195" text-anchor="middle" class="text-sm">සන්තතික (Continuous)</text>
        </svg>
    </div>

      <h3>1. ගුණාත්මක දත්ත (Qualitative Data)</h3>
      <p>සංඛ්‍යාත්මකව මැනිය නොහැකි, නමුත් ඒවායේ ගුණාංග, ලක්ෂණ, හෝ වර්ගය අනුව විස්තර කළ හැකි දත්ත වේ. මේවා බොහෝ විට නිරීක්ෂණ, විස්තර, සහ මත පදනම් වේ. "ඇයි?" සහ "කෙසේද?" යන ප්‍රශ්න වලට පිළිතුරු සපයයි.</p>
      <ul>
          <li><b>උදාහරණ:</b>
            <ul class="list-disc pl-5">
              <li>පුද්ගලයෙකුගේ ඇස් වල වර්ණය (උදා: නිල්, දුඹුරු, කළු)</li>
              <li>යම් සේවාවක් පිළිබඳව පාරිභෝගිකයාගේ අදහස (උදා: හොඳයි, නරකයි, මධ්‍යස්ථ)</li>
              <li>මෝටර් රථයක වෙළඳ නාමය (උදා: Toyota, Honda)</li>
              <li>සංවිධානයක යහගුණය (Integrity of an organization)</li>
            </ul>
          </li>
      </ul>

      <h3>2. ප්‍රමාණාත්මක දත්ත (Quantitative Data)</h3>
      <p>සංඛ්‍යාත්මකව නිරූපණය කළ හැකි සහ ගණිතමය ක්‍රියාවලීන්ට භාජනය කළ හැකි දත්ත වේ. මේවා මැනිය හැකි, ගණන් කළ හැකි දේවල් හා සම්බන්ධ වේ. "කොපමණද?" (how much/how many) යන ප්‍රශ්නයට පිළිතුරු සපයයි. මෙය තවදුරටත් කොටස් දෙකකට බෙදිය හැක:</p>
      
      <h4>a) විවික්ත දත්ත (Discrete Data)</h4>
      <p>ගණන් කළ හැකි, පූර්ණ සංඛ්‍යාත්මක අගයන් පමණක් ගන්නා දත්ත වේ. මෙම අගයන් අතර භාගික හෝ දශම අගයන් පැවතිය නොහැක.</p>
       <ul>
          <li><b>උදාහරණ:</b>
            <ul class="list-disc pl-5">
              <li>පන්තියක සිටින සිසුන් ගණන (උදා: 35)</li>
              <li>පවුලක සිටින දරුවන් ගණන (උදා: 3)</li>
              <li>විභාගයකදී ලබාගත් නිවැරදි පිළිතුරු ගණන.</li>
            </ul>
          </li>
      </ul>

      <h4>b) සන්තතික දත්ත (Continuous Data)</h4>
      <p>ඕනෑම පරාසයක් තුළ ඕනෑම අගයක් ගත හැකි, මැනිය හැකි දත්ත වේ. මෙම අගයන් භාගික හෝ දශම විය හැක.</p>
      <ul>
          <li><b>උදාහරණ:</b>
            <ul class="list-disc pl-5">
              <li>පුද්ගලයෙකුගේ උස (උදා: 175.5 cm)</li>
              <li>කාමරයක උෂ්ණත්වය (උදා: 25.8 °C)</li>
              <li>මෝටර් රථයක වේගය (උදා: 60.5 km/h)</li>
            </ul>
          </li>
      </ul>

      <Activity id="activity-qual-vs-quan-quiz" />
    `,
    tags: ["data types", "quantitative", "qualitative", "discrete", "continuous"],
    relatedQuestions: []
};
