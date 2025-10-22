
import type { Note } from "../../types";

export const note_2_4_0: Note = {
    id: "note-2-4-0",
    title: "පරිගණක මතක ධූරාවලිය",
    type: "html",
    content: `
      <h2>පරිගණක මතක ධූරාවලිය (Computer Memory Hierarchy)</h2>
      <p>පරිගණක පද්ධතියක් කාර්යක්ෂමව ක්‍රියා කිරීමට දත්ත ගබඩා කිරීම අත්‍යවශ්‍ය වේ. නමුත්, සියලුම මතක වර්ග එක සමාන නොවේ. සමහර මතක වර්ග ඉතා වේගවත් නමුත් මිල අධික වන අතර, අනෙක්වා මන්දගාමී නමුත් විශාල දත්ත ප්‍රමාණයක් අඩු වියදමකින් ගබඩා කළ හැක. මෙම වේගය, ධාරිතාව, සහ පිරිවැය අතර ඇති සම්මුතිය (trade-off) කළමනාකරණය කිරීම සඳහා, පරිගණක මතකය ධූරාවලියක් හෙවත් පිරමීඩයක ආකාරයට සකසා ඇත.</p>

      <div class="my-6 p-4 border rounded-lg bg-muted/30 flex justify-center">
          <svg viewBox="0 0 300 220" class="w-full max-w-sm h-auto">
              <polygon points="150,10 280,210 20,210" class="fill-background stroke-border" stroke-width="1"/>
              
              <text x="150" y="30" text-anchor="middle" font-size="10" font-weight="bold" fill="hsl(var(--primary))">Registers</text>
              <line x1="60" y1="40" x2="240" y2="40" class="stroke-border" stroke-dasharray="2,2"/>
              
              <text x="150" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="hsl(var(--primary))">Cache (L1, L2, L3)</text>
              <line x1="45" y1="75" x2="255" y2="75" class="stroke-border" stroke-dasharray="2,2"/>
              
              <text x="150" y="100" text-anchor="middle" font-size="10" font-weight="bold" fill="hsl(var(--primary))">Main Memory (RAM)</text>
              <line x1="35" y1="125" x2="265" y2="125" class="stroke-border" stroke-dasharray="2,2"/>
              
              <text x="150" y="160" text-anchor="middle" font-size="10" font-weight="bold" fill="hsl(var(--primary))">Secondary Storage</text>
              <text x="150" y="175" text-anchor="middle" font-size="8" fill="hsl(var(--foreground))">(HDD, SSD, Flash Drives)</text>

              <!-- Arrow for Speed/Cost -->
              <line x1="290" y1="15" x2="290" y2="205" stroke="currentColor" marker-end="url(#arrow)"/>
              <text x="300" y="100" writing-mode="vertical-rl" text-anchor="middle" font-size="8">Speed & Cost per Bit Increase</text>

               <!-- Arrow for Capacity -->
              <line x1="10" y1="205" x2="10" y2="15" stroke="currentColor" marker-end="url(#arrow)"/>
              <text x="0" y="100" writing-mode="vertical-rl" text-anchor="middle" font-size="8">Capacity Increases</text>
              
              <defs><marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" /></marker></defs>
          </svg>
      </div>

      <h3>මතක ධූරාවලියේ අවශ්‍යතාවය</h3>
      <p>මධ්‍ය සැකසුම් ඒකකයේ (CPU) වේගය ඉතා ඉහළය. එයට අවශ්‍ය දත්ත සෑම විටම මන්දගාමී මතකයකින් ලබා ගැනීමට සිදුවුවහොත්, CPU එකට බොහෝ වේලාවක් නිකරුනේ බලා සිටීමට (idle) සිදුවේ. මෙය පද්ධතියේ සමස්ත කාර්යසාධනය අඩු කරයි. මතක ධූරාවලිය මගින්, CPU එකට නිතරම අවශ්‍ය වන දත්ත, වේගවත්ම මතක ස්ථරවල (රෙජිස්තර, නිහිත මතකය) තබා ගැනීමෙන් මෙම ගැටලුව විසඳයි.</p>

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
