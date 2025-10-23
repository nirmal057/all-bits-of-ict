
import type { Note } from "../../types";

export const note_2_4_0: Note = {
    id: "note-2-4-0",
    title: "පරිගණක මතක ධූරාවලිය",
    type: "html",
    content: `
      <h2>පරිගණක මතක ධූරාවලිය (Computer Memory Hierarchy)</h2>
      <p>පරිගණක පද්ධතියක් කාර්යක්ෂමව ක්‍රියා කිරීමට දත්ත ගබඩා කිරීම අත්‍යවශ්‍ය වේ. නමුත්, සියලුම මතක වර්ග එක සමාන නොවේ. සමහර මතක වර්ග ඉතා වේගවත් නමුත් මිල අධික වන අතර, අනෙක්වා මන්දගාමී නමුත් විශාල දත්ත ප්‍රමාණයක් අඩු වියදමකින් ගබඩා කළ හැක. මෙම වේගය, ධාරිතාව, සහ පිරිවැය අතර ඇති සම්මුතිය (trade-off) කළමනාකරණය කිරීම සඳහා, පරිගණක මතකය ධූරාවලියක් හෙවත් පිරමීඩයක ආකාරයට සකසා ඇත.</p>

      <div class="my-8 flex justify-center p-4">
        <svg viewBox="0 0 600 450" class="w-full max-w-2xl h-auto">
            <defs>
              <marker id="arrowup" markerWidth="8" markerHeight="8" refX="4" refY="0" orient="auto">
                <polygon points="4,0 0,8 8,8" class="fill-foreground" />
              </marker>
              <marker id="arrowdown" markerWidth="8" markerHeight="8" refX="4" refY="8" orient="auto">
                <polygon points="0,0 8,0 4,8" class="fill-foreground" />
              </marker>
            </defs>

            {/* Pyramid */}
            <g transform="translate(200, 50)">
              {/* Level 1 - Registers */}
              <polygon points="100,0 140,60 60,60" fill="hsl(var(--primary) / 0.2)" stroke="hsl(var(--primary))" stroke-width="2"/>
              <text x="100" y="40" text-anchor="middle" font-size="16" font-weight="bold" class="fill-foreground">
                ලේඛණ
              </text>
              
              {/* Level 2 - Cache */}
              <polygon points="140,60 180,130 20,130 60,60" fill="hsl(var(--primary) / 0.3)" stroke="hsl(var(--primary))" stroke-width="2"/>
              <text x="100" y="95" text-anchor="middle" font-size="16" font-weight="bold" class="fill-foreground">
                කෑෂ් මතකය
              </text>
              <text x="100" y="115" text-anchor="middle" font-size="12" class="fill-foreground/80">
                L1, L2, L3
              </text>
              
              {/* Level 3 - RAM */}
              <polygon points="180,130 230,220 -30,220 20,130" fill="hsl(var(--primary) / 0.4)" stroke="hsl(var(--primary))" stroke-width="2"/>
              <text x="100" y="170" text-anchor="middle" font-size="16" font-weight="bold" class="fill-foreground">
                RAM මතකය
              </text>
              
              {/* Level 4 - Secondary Storage */}
              <polygon points="230,220 280,320 -80,320 -30,220" fill="hsl(var(--primary) / 0.5)" stroke="hsl(var(--primary))" stroke-width="2"/>
              <text x="100" y="265" text-anchor="middle" font-size="16" font-weight="bold" class="fill-foreground">
                ද්විතීයික ආචයනය
              </text>
              <text x="100" y="285" text-anchor="middle" font-size="12" class="fill-foreground/80">
                SSD, HDD
              </text>
            </g>

            {/* Left arrow - Speed */}
            <line x1="60" y1="320" x2="60" y2="100" stroke="currentColor" stroke-width="2" marker-end="url(#arrowup)" class="text-foreground"/>
            <text x="45" y="210" text-anchor="middle" font-size="14" font-weight="600" class="fill-muted-foreground" transform="rotate(-90 45 210)">
              වේගය ↑
            </text>

            {/* Right arrow - Capacity */}
            <line x1="540" y1="100" x2="540" y2="320" stroke="currentColor" stroke-width="2" marker-end="url(#arrowdown)" class="text-foreground"/>
            <text x="555" y="210" text-anchor="middle" font-size="14" font-weight="600" class="fill-muted-foreground" transform="rotate(90 555 210)">
              ධාරිතාව ↑
            </text>

            {/* Labels for locations */}
            <text x="120" y="80" text-anchor="end" font-size="13" class="fill-muted-foreground font-semibold">CPU</text>
            <path d="M 130 50 L 130 110" stroke="currentColor" stroke-dasharray="2 2" class="text-muted-foreground" />

            <text x="120" y="200" text-anchor="end" font-size="13" class="fill-muted-foreground font-semibold">Motherboard</text>
            <path d="M 130 120 L 130 220" stroke="currentColor" stroke-dasharray="2 2" class="text-muted-foreground" />
      </svg>
    </div>

       <div class="p-4 my-4 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-md text-sm">
          <h4 class="font-bold">සරල උදාහරණයක්:</h4>
          <p>මෙය, කාර්මිකයෙකුගේ වැඩ බංකුවක් (workbench) මෙන් සිතන්න. නිතරම අවශ්‍ය වන ඉස්කුරුප්පු නියන වැනි මෙවලම් ඔහු අතේම (රෙජිස්තර) තබා ගනී. නිතර දෙවේලේ අවශ්‍ය නමුත් හැමවිටම අතේ තබාගත නොහැකි මෙවලම් (ස්පැනර් සෙට් එක) වැඩ බංකුව මත (නිහිත මතකය) තබා ගනී. අනෙක් මෙවලම්, වැඩ බංකුව අසල ඇති කබඩ් එකක (ප්‍රධාන මතකය) තබා ගන්නා අතර, ඉතා කලාතුරකින් අවශ්‍ය වන විශාල මෙවලම්, වෙනම කාමරයක ඇති ස්ටෝරුවක (ද්විතීයික ආචයනය) තබා ගනී.</p>
      </div>

      <h3>ධූරාවලියේ එක් එක් මට්ටම</h3>
      <ol class="space-y-4">
        <li><b>රෙජිස්තර (Registers):</b>
          <ul class="list-disc pl-5">
            <li><b>ස්ථානය:</b> CPU චිපය තුළම පිහිටා ඇත.</li>
            <li><b>වේගය:</b> වේගවත්ම මතක වර්ගයයි. CPU එකට එකම clock cycle එකක් තුළ ප්‍රවේශ විය හැක.</li>
            <li><b>ධාරිතාව:</b> ඉතා කුඩායි (බයිට කිහිපයක්).</li>
            <li><b>කාර්යය:</b> CPU එක දැනට ක්‍රියාත්මක කරන උපදෙස, දත්ත, සහ ගණනය කිරීමක අතරමැදි ප්‍රතිඵල තාවකාලිකව රඳවා තබා ගැනීම.</li>
          </ul>
        </li>
        <li><b>නිහිත මතකය (Cache Memory):</b>
          <ul class="list-disc pl-5">
            <li><b>ස්ථානය:</b> CPU සහ RAM අතර පිහිටා ඇත (බොහෝ විට CPU චිපය තුළම).</li>
            <li><b>වේගය:</b> රෙජිස්තර වලට වඩා මන්දගාමී නමුත් RAM එකට වඩා බෙහෙවින් වේගවත්ය.</li>
            <li><b>ධාරිතාව:</b> කුඩායි (කිලෝබයිට් (KB) සිට මෙගාබයිට් (MB) කිහිපයක් දක්වා).</li>
            <li><b>කාර්යය:</b> ප්‍රධාන මතකයෙන් (RAM) නිතර ඉල්ලා සිටින දත්ත සහ උපදෙස් වල පිටපතක් තාවකාලිකව ගබඩා කර තබා ගැනීම. මෙමගින් CPU එකට RAM වෙත යාමට ගතවන කාලය අඩු කර, කාර්යසාධනය වැඩි කරයි. L1, L2, L3 ලෙස මට්ටම් කිහිපයක් ඇත.</li>
          </ul>
        </li>
        <li><b>ප්‍රධාන මතකය (Main Memory / RAM):</b>
          <ul class="list-disc pl-5">
            <li><b>ස්ථානය:</b> මවු පුවරුව මත පිහිටා ඇත.</li>
            <li><b>වේගය:</b> නිහිත මතකයට වඩා මන්දගාමී නමුත් ද්විතීයික ආචයනයට වඩා ඉතා වේගවත්ය.</li>
            <li><b>ධාරිතාව:</b> විශාලයි (ගිගාබයිට් (GB) වලින් මනිනු ලැබේ).</li>
            <li><b>කාර්යය:</b> දැනට ක්‍රියාත්මක වන මෙහෙයුම් පද්ධතිය, යෙදුම් වැඩසටහන්, සහ ඒවාට අවශ්‍ය දත්ත තාවකාලිකව ගබඩා කර තබා ගැනීම. මෙය නශ්‍ය (volatile) මතකයකි.</li>
          </ul>
        </li>
        <li><b>ද්විතීයික ආචයනය (Secondary Storage):</b>
          <ul class="list-disc pl-5">
            <li><b>ස්ථානය:</b> වෙනම උපාංග ලෙස පවතී.</li>
            <li><b>වේගය:</b> මතක ධූරාවලියේ මන්දගාමීම කොටසයි.</li>
            <li><b>ධාරිතාව:</b> ඉතා විශාලයි (ගිගාබයිට් (GB) සිට ටෙරාබයිට් (TB) දක්වා).</li>
            <li><b>කාර්යය:</b> දත්ත සහ වැඩසටහන් ස්ථිරව ගබඩා කර තබා ගැනීම. මෙය නශ්‍ය නොවන (non-volatile) මතකයකි. උදා: දෘඪ තැටි (HDD), ඝන-තත්ත්ව ධාවක (SSD), USB ධාවක.</li>
          </ul>
        </li>
      </ol>
      
      <h3>ධූරාවලියේ අවශ්‍යතාවය</h3>
      <p>මධ්‍ය සැකසුම් ඒකකයේ (CPU) වේගය ඉතා ඉහළය. එයට අවශ්‍ය දත්ත සෑම විටම මන්දගාමී මතකයකින් (උදා: HDD) ලබා ගැනීමට සිදුවුවහොත්, CPU එකට බොහෝ වේලාවක් නිකරුනේ බලා සිටීමට (idle) සිදුවේ. මෙය පද්ධතියේ සමස්ත කාර්යසාධනය අඩු කරයි. මතක ධූරාවලිය මගින්, CPU එකට නිතරම අවශ්‍ය වන දත්ත, වේගවත්ම මතක ස්ථරවල (රෙජිස්තර, නිහිත මතකය) තබා ගැනීමෙන් මෙම ගැටලුව විසඳයි.</p>

      <h3>සැසඳීමේ නිර්ණායක</h3>
      <div class="overflow-x-auto"><table class="w-full my-4 border">
          <thead><tr class="bg-muted"><th class="p-2 border">නිර්ණායකය</th><th class="p-2 border">ඉහළ ස්ථර (e.g., Registers)</th><th class="p-2 border">පහළ ස්ථර (e.g., HDD)</th></tr></thead>
          <tbody>
              <tr><td class="p-2 border font-semibold">ප්‍රවේශ කාලය (Access Time)</td><td class="p-2 border">ඉතා අඩුයි (වේගවත්)</td><td class="p-2 border">ඉතා වැඩියි (මන්දගාමී)</td></tr>
              <tr><td class="p-2 border font-semibold">ධාරිතාව (Capacity)</td><td class="p-2 border">ඉතා කුඩායි (KB)</td><td class="p-2 border">ඉතා විශාලයි (TB)</td></tr>
              <tr><td class="p-2 border font-semibold">එක් බිටුවක පිරිවැය (Cost per bit)</td><td class="p-2 border">ඉතා අධිකයි</td><td class="p-2 border">ඉතා අඩුයි</td></tr>
              <tr><td class="p-2 border font-semibold">CPU වෙත සමීපත්වය</td><td class="p-2 border">CPU චිපය තුළම පිහිටයි</td><td class="p-2 border">CPU එකෙන් දුරස්ථව පිහිටයි</td></tr>
          </tbody>
      </table></div>
    `,
    tags: ["memory system", "hierarchy", "cache", "registers", "storage"],
    relatedQuestions: ["pq-2022-p1-3", "pq-2020-p1-1", "pq-2020-p1-2", "pq-2018-p1-12", "pq-2018-p1-13", "pq-2019-p1-1"],
};
