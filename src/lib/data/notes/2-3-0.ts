
import type { Note } from "../../types";

export const note_2_3_0: Note = {
    id: "note-2-3-0",
    title: "වොන් නියුමාන් නිර්මිතය",
    type: "html",
    content: `
      <h2>හැඳින්වීම: නූතන පරිගණකයේ මූල සැලැස්ම (The Master Blueprint)</h2>
      <p>අද අප භාවිතා කරන සෑම ඩිජිටල් පරිගණකයක්ම, ඔබගේ අතේ ඇති ස්මාර්ට් ජංගම දුරකථනයේ සිට ලෝකයේ බලවත්ම සුපිරි පරිගණක දක්වා, එකම මූලික සැලසුමක් මත පදනම් වී ඇත. මෙම විප්ලවීය සැලැස්ම, 1945 දී හංගේරියානු-ඇමරිකානු ගණිතඥයෙකු වූ ජෝන් වොන් නියුමාන් (John von Neumann) සහ ඔහුගේ සගයන් විසින් හඳුන්වා දෙනු ලැබූ අතර, එය "වොන් නියුමාන් නිර්මිතය" (Von Neumann Architecture) ලෙස ඉතිහාසගත විය. මෙම නිර්මිතය, පරිගණක ලෝකයේ හැරවුම් ලක්ෂ්‍යය වූ අතර, අදටත් එහි මූලධර්ම එලෙසම වලංගු වේ.</p>

      <h3>1. විප්ලවීය සංකල්පය: ගබඩා කළ ක්‍රමලේඛන සංකල්පය (The Stored-Program Concept)</h3>
      <p>වොන් නියුමාන් නිර්මිතයේ හදවත සහ එහි ඇති වැදගත්ම සංකල්පය මෙයයි. එහි සරල අර්ථ දැක්වීමක් ඇත:</p>
      <div class="p-4 border-l-4 my-4 bg-muted">
        <p>පරිගණකයට ලබා දෙන උපදෙස් මාලාව (එනම්, ක්‍රමලේඛනය හෝ වැඩසටහන) සහ එම උපදෙස් මගින් සැකසිය යුතු දත්ත යන දෙවර්ගයම, එකම ප්‍රධාන මතකයේ (Main Memory) ද්විමය (Binary) ආකාරයෙන් ගබඩා කර තැබීම.</p>
      </div>
      <h4>මෙය විප්ලවයක් වූයේ ඇයි?</h4>
      <ul>
        <li><b>වොන් නියුමාන්ට පෙර:</b> ENIAC වැනි මුල් කාලීන පරිගණකවලට නව කාර්යයක් ලබා දීමට, එහි පරිපථ සහ වයර් දහස් ගණනක් භෞතිකව ගලවා නැවත සවි කිරීමට (rewiring) සිදු විය. මෙය දින ගණනාවක් ගතවන, ඉංජිනේරුවන් විසින් කළ යුතු ඉතා දුෂ්කර කාර්යයක් විය.</li>
        <li><b>වොන් නියුමාන් සංකල්පය සමග:</b> පරිගණකයේ දෘඪාංග (hardware) වෙනස් කිරීම අවශ්‍ය නැත. නව කාර්යයක් කිරීමට අවශ්‍ය වන්නේ, මතකයේ ඇති පැරණි වැඩසටහන වෙනුවට නව වැඩසටහනක් ඇතුළත් කිරීම පමණි. අද අප ඉතා පහසුවෙන් "මෘදුකාංගයක් ස්ථාපනය (install) කරනවා" හෝ "යෙදුමක් (App) විවෘත කරනවා" යැයි පවසන්නේ මෙම මූලධර්මය නිසාය. මෙමගින් පරිගණක, තනි කාර්යයක් සඳහා පමණක් වූ යන්ත්‍ර වෙනුවට, ඕනෑම කාර්යයක් සඳහා නැවත ක්‍රමලේඛනය කළ හැකි (reprogrammable) විශ්වීය යන්ත්‍ර බවට පත් විය.</li>
      </ul>

      <h3>2. වොන් නියුමාන් නිර්මිතයේ ප්‍රධාන සංරචක (The Main Components)</h3>
      <p>මෙම නිර්මිතය එකිනෙකට සම්බන්ධ වූ, පැහැදිලි කාර්යභාරයන් සහිත ප්‍රධාන කොටස් හතරකින් සමන්විත වේ.</p>
      
      <div class="my-6 flex justify-center">
        <svg viewBox="0 0 400 280" class="max-w-full h-auto bg-background p-4 rounded-lg border">
            <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" class="fill-current text-foreground" />
                </marker>
            </defs>

            <!-- CPU Box -->
            <rect x="100" y="20" width="200" height="120" rx="5" class="fill-card stroke-foreground" stroke-width="1"/>
            <text x="200" y="40" text-anchor="middle" class="font-bold fill-current text-foreground">CPU</text>

            <!-- CU and ALU Boxes -->
            <rect x="110" y="55" width="80" height="75" rx="3" class="fill-background stroke-foreground" stroke-width="0.5"/>
            <text x="150" y="90" text-anchor="middle" class="text-sm font-semibold fill-current text-foreground">Control Unit</text>
            <text x="150" y="105" text-anchor="middle" class="text-sm font-semibold fill-current text-foreground">(CU)</text>

            <rect x="210" y="55" width="80" height="75" rx="3" class="fill-background stroke-foreground" stroke-width="0.5"/>
            <text x="250" y="85" text-anchor="middle" class="text-sm font-semibold fill-current text-foreground">Arithmetic/</text>
            <text x="250" y="100" text-anchor="middle" class="text-sm font-semibold fill-current text-foreground">Logic Unit</text>
            <text x="250" y="115" text-anchor="middle" class="text-sm font-semibold fill-current text-foreground">(ALU)</text>
            
            <!-- Memory Box -->
            <rect x="100" y="200" width="200" height="60" rx="5" class="fill-card stroke-foreground" stroke-width="1"/>
            <text x="200" y="235" text-anchor="middle" class="font-bold fill-current text-foreground">Memory Unit</text>

            <!-- Input/Output Boxes -->
            <rect x="10" y="80" width="60" height="40" rx="5" class="fill-card stroke-foreground" stroke-width="1"/>
            <text x="40" y="105" text-anchor="middle" class="font-bold text-sm fill-current text-foreground">Input</text>

            <rect x="330" y="80" width="60" height="40" rx="5" class="fill-card stroke-foreground" stroke-width="1"/>
            <text x="360" y="105" text-anchor="middle" class="font-bold text-sm fill-current text-foreground">Output</text>

            <!-- System Bus -->
            <path d="M 100 165 L 300 165" class="stroke-current text-foreground" stroke-width="3"/>
            <text x="200" y="158" text-anchor="middle" class="text-xs font-semibold fill-current text-foreground">System Bus</text>

            <!-- Connections -->
            <!-- CPU to Bus -->
            <path d="M 200 140 L 200 165" class="stroke-current text-foreground" stroke-width="1" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
            <!-- Memory to Bus -->
            <path d="M 200 200 L 200 165" class="stroke-current text-foreground" stroke-width="1" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
            
            <!-- Input to Bus -->
            <path d="M 70 100 L 150 100 L 150 165" class="stroke-current text-foreground" stroke-width="1" marker-end="url(#arrow)"/>
            
            <!-- Bus to Output -->
             <path d="M 250 165 L 250 100 L 330 100" class="stroke-current text-foreground" stroke-width="1" marker-end="url(#arrow)"/>

             <!-- Bus Arrows -->
             <text x="180" y="180" text-anchor="middle" class="text-xs fill-current text-foreground" font-weight="bold">⇄ Data Bus</text>
             <path d="M 230 170 L 230 175" class="stroke-current text-foreground" stroke-width="1"/>
             <text x="250" y="172" text-anchor="start" class="text-xs fill-current text-foreground" font-weight="bold">→ Address Bus</text>
             <path d="M 230 178 L 230 183" class="stroke-current text-foreground" stroke-width="1"/>
             <text x="250" y="180" text-anchor="start" class="text-xs fill-current text-foreground" font-weight="bold">→ Control Bus</text>
        </svg>
      </div>
      
      <h4>i. මධ්‍ය සැකසුම් ඒකකය (CPU - Central Processing Unit)</h4>
      <p>පරිගණකයේ "මොළය" ලෙස ක්‍රියා කරයි. මතකයෙන් උපදෙස් ලබාගෙන, ඒවා ක්‍රියාත්මක කර, සමස්ත පද්ධතියම පාලනය කිරීම මෙහි ප්‍රධාන කාර්යයයි. దీనికి ප්‍රධාන උප ඒකක තුනක් ඇත:</p>
      
      <h5>පාලන ඒකකය (CU - Control Unit):</h5>
      <p><b>කාර්යභාරය:</b> මෙය පරිගණකයේ "රථවාහන පාලකයා" හෝ "වාද්‍ය වෘන්දයේ මෙහෙයවන්නා" වැනිය. దీనికి කිසිදු ගණනය කිරීමක් සිදු නොකරයි; එය කරන්නේ පාලනය කිරීම පමණි.</p>
      <p><b>ක්‍රියාවලිය:</b> මතකයෙන් උපදෙස් ලබා ගැනීම (Fetch), ඒවා තේරුම් ගැනීම (Decode), සහ අනෙකුත් සියලුම සංරචක වලට (ALU, මතකය, ආදාන/ප්‍රතිදාන උපාංග) කුමක් කළ යුතුදැයි පවසන විද්‍යුත් පාලන සංඥා (control signals) නිකුත් කරයි. පරිගණකයේ සියලුම මෙහෙයුම් නිවැරදි අනුපිළිවෙලට සිදුවන බවට සහතික වන්නේ CU එක මගිනි.</p>

      <h5>ගණිතමය හා තාර්කික ඒකකය (ALU - Arithmetic and Logic Unit):</h5>
      <p><b>කාර්යභාරය:</b> මෙය පරිගණකයේ "කැල්කියුලේටරය" සහ "තීරකයා" වේ. සියලුම ගණනය කිරීම් සහ සැසඳීම් මෙහිදී සිදුවේ.</p>
      <p><b>ක්‍රියාවලිය:</b></p>
      <ul>
          <li><b>ගණිතමය මෙහෙයුම්:</b> එකතු කිරීම (+), අඩු කිරීම (-), ගුණ කිරීම (*), බෙදීම (/) වැනි සියලුම ගණිත කර්ම සිදු කරයි.</li>
          <li><b>තාර්කික මෙහෙයුම්:</b> දත්ත දෙකක් සංසන්දනය කිරීම (එකිනෙකට වඩා විශාලද [&gt;], කුඩාද [&lt;], සමානද [=]), සහ AND, OR, NOT වැනි තාර්කික මෙහෙයුම් සිදු කරයි. පරිගණකයකට "තීරණ" ගැනීමට හැකියාව ලැබෙන්නේ ALU හි මෙම ක්‍රියාකාරීත්වය නිසාය.</li>
      </ul>

      <h5>රෙජිස්තර (Registers):</h5>
      <p><b>කාර්යභාරය:</b> CPU චිපය තුළම පිහිටා ඇති, ඉතා කුඩා ප්‍රමාණයේ, නමුත් අධිවේගී තාවකාලික මතක ඒකක වේ.</p>
      <p><b>අවශ්‍යතාව:</b> CPU එකේ වේගය, ප්‍රධාන මතකයේ (RAM) වේගයට වඩා බොහෝ වැඩිය. සැමවිටම RAM එක වෙත ගොස් දත්ත ලබා ගැනීමට සිදුවුවහොත්, CPU එකට නිකරුනේ කාලය නාස්ති කිරීමට සිදුවේ. රෙජිස්තර, ప్రస్తుతం ක්‍රියාත්මක වන උපදෙස, අවශ්‍ය දත්ත, හෝ ගණනය කිරීමක අතරමැදි ප්‍රතිඵලයක් වැනි දේ තාවකාලිකව ගබඩා කර ගැනීමෙන්, CPU හි වේගය උපරිමයෙන් පවත්වා ගැනීමට උපකාරී වේ.</p>

      <h4>ii. ප්‍රධාන මතක ඒකකය (Main Memory Unit - උදා: RAM)</h4>
      <p><b>කාර්යභාරය:</b> මෙය පරිගණකයේ "වැඩ කරන මේසය" වැනිය.</p>
      <p><b>ක්‍රියාවලිය:</b> ගබඩා කළ ක්‍රමලේඛන සංකල්පයට අනුව, ప్రస్తుతం ක්‍රියාත්මක වන වැඩසටහන් (උපදෙස්) සහ ඒවාට අවශ්‍ය දත්ත තාවකාලිකව ගබඩා කර තබන ස්ථානයයි. CPU මගින් සෘජුවම සහ වේගවත්ව මෙහි ඇති දත්ත කියවීමට සහ ලිවීමට හැක.</p>
      <p><b>ස්වභාවය:</b> මෙය නශ්‍ය (volatile) මතකයකි. එනම්, පරිගණකයේ විදුලි බලය විසන්ධි කළ විට මෙහි ඇති සියලු දත්ත මැකී යයි.</p>

      <h4>iii. ආදාන සහ ප්‍රතිදාන උපාංග (Input/Output - I/O - Devices)</h4>
      <p><b>කාර්යභාරය:</b> පරිගණකය සහ බාහිර ලෝකය (පරිශීලකයා) අතර "සන්නිවේදන දොරටු" ලෙස ක්‍රියා කරයි.</p>
      <p><b>ක්‍රියාවලිය:</b></p>
      <ul>
          <li><b>ආදාන උපාංග (Input):</b> යතුරුපුවරුව, මූසිකය, ස්කෑනරය වැනි උපාංග හරහා බාහිර ලෝකයෙන් දත්ත සහ උපදෙස් පරිගණකය වෙත ලබා දේ.</li>
          <li><b>ප්‍රතිදාන උපාංග (Output):</b> මොනිටරය, මුද්‍රණ යන්ත්‍රය, ස්පීකර් වැනි උපාංග හරහා සැකසූ තොරතුරු පරිගණකයෙන් පිටතට, පරිශීලකයාට තේරුම් ගත හැකි ආකාරයට ලබා දේ.</li>
      </ul>

      <h4>iv. පද්ධති පථ (System Bus)</h4>
      <p><b>කාර්යභාරය:</b> ඉහත සඳහන් සියලුම සංරචක (CPU, මතකය, I/O) එකිනෙකට සම්බන්ධ කරන "සන්නිවේදන මහා මාර්ග පද්ධතියයි." මෙය දත්ත සහ සංඥා ගමන් කරන විද්‍යුත් රැහැන් සමූහයකි.</p>
      <h5>උප-පථ (Sub-Buses):</h5>
      <ul>
        <li><b>දත්ත පථය (Data Bus):</b> දත්ත සහ උපදෙස්, CPU, මතකය, සහ I/O උපාංග අතර එහා මෙහා රැගෙන යයි. මෙය ද්වි-මාර්ග (bi-directional) පථයකි.</li>
        <li><b>ලිපින පථය (Address Bus):</b> CPU මගින් මතකයේ දත්ත කියවීමට හෝ ලිවීමට අවශ්‍ය නිශ්චිත ස්ථානයේ ලිපිනය (memory location) රැගෙන යයි. මෙය ඒක-මාර්ග (uni-directional) පථයකි (CPU සිට මතකය වෙතට).</li>
        <li><b>පාලන පථය (Control Bus):</b> පාලන ඒකකය (CU) මගින් ජනනය කරන පාලන සංඥා සහ පද්ධතියේ තත්ත්ව සංඥා (timing signals) රැගෙන යයි.</li>
      </ul>

      <h3>3. පරිගණකයේ හද ගැස්ම: තේරීම්-ක්‍රියාත්මක චක්‍රය (The Fetch-Execute Cycle)</h3>
      <p>CPU එක, මතකයේ ඇති වැඩසටහනක උපදෙස් එකින් එක ක්‍රියාත්මක කරන්නේ මෙම මූලික චක්‍රය නැවත නැවත සිදු කිරීමෙනි. එය පරිගණකයේ "හද ගැස්ම" වැනිය. CPU එකක වේගය (උදා: 3.4 GHz) යනු මෙම චක්‍රය තත්පරයට බිලියන 3.4 වාරයක් සිදු කළ හැකි බවයි.</p>
      <h4>චක්‍රයේ මූලික පියවර:</h4>
      <ol>
        <li><b>තේරීම (Fetch):</b> පාලන ඒකකය (CU), මතකයෙන් ඊළඟට ක්‍රියාත්මක කළ යුතු උපදෙස (instruction) ලබාගෙන, එය CPU හි උපදෙස් රෙජිස්ටරයේ (Instruction Register) තැන්පත් කරයි.</li>
        <li><b>විකේතනය (Decode):</b> පාලන ඒකකය, ලබාගත් උපදෙස විශ්ලේෂණය කර එය කුමන ක්‍රියාවක්දැයි (උදා: ALU එකට දත්ත දෙකක් එකතු කිරීමට යැවීම, මතකයෙන් දත්ත ලබා ගැනීම) තේරුම් ගනී.</li>
        <li><b>ක්‍රියාත්මක කිරීම (Execute):</b> උපදෙසට අදාළ ක්‍රියාව සිදු කරනු ලැබේ. CU විසින් අදාළ සංරචක වලට (උදා: ALU) අවශ්‍ය පාලන සංඥා නිකුත් කරයි.</li>
        <li><b>(ගබඩා කිරීම - Store):</b> ක්‍රියාත්මක කිරීමෙන් ලැබුණු ප්‍රතිඵලය රෙජිස්ටරයක හෝ නැවත ප්‍රධාන මතකයේ ගබඩා කරනු ලැබේ.</li>
      </ol>
      <p>මෙම චක්‍රය, වැඩසටහන අවසන් වන තුරු හෝ පරිගණකය ක්‍රියා විරහිත කරන තුරු අඛණ්ඩව සිදුවේ.</p>

      <h3>4. පරිණාමය: බහු-හර සකසන (The Evolution: Multi-Core Processors)</h3>
      <p>මුල් කාලයේදී, පරිගණකයක වේගය වැඩි කළේ තනි CPU එකක (Single Core) වේගය (Clock Speed) ඉහළ නැංවීමෙනි. නමුත් භෞතික සීමාවන් (අධික තාපය ජනනය වීම, විදුලි පරිභෝජනය වැඩි වීම) නිසා, එක් හරයක වේගය තවදුරටත් ඉහළ නැංවීම ප්‍රායෝගික නොවන තත්ත්වයට පත් විය.</p>
      <p><b>විසඳුම:</b> එකම භෞතික සිලිකන් චිපයක් මත, ස්වාධීන සැකසුම් ඒකක (Cores) දෙකක්, හතරක්, අටක් හෝ ඊට වැඩි ගණනක් ඇතුළත් කිරීම. මෙය බහු-හර සකසනයක් (Multi-Core Processor) ලෙස හැඳින්වේ. සෑම හරයක්ම (core) තමන්ගේම CU, ALU, සහ රෙජිස්තර සහිත කුඩා CPU එකක් ලෙස ක්‍රියා කරයි.</p>
      <h4>බහු-හර සකසනයක අවශ්‍යතාව සහ වාසි:</h4>
      <ul>
        <li><b>ඉහළ කාර්ය සාධනය (Increased Performance):</b> එකම වේලාවකදී උපදෙස් කිහිපයක් ක්‍රියාත්මක කළ හැකි නිසා, සමස්ත වේගය නාටකාකාර ලෙස වැඩි වේ.</li>
        <li><b>සමාන්තර සැකසීම (Parallel Processing):</b> විශාල, සංකීර්ණ කාර්යයක් (උදා: වීඩියෝවක් සංස්කරණය කිරීම) කුඩා කොටස් වලට කඩා, එක් එක් කොටස එක් එක් හරය මගින් එකවර සැකසීමට ඉඩ සලසයි. එමගින් කාර්යය නිම කිරීමට ගතවන කාලය බෙහෙවින් අඩු වේ.</li>
        <li><b>වඩා හොඳ බහු-කාර්ය හැකියාව (Better Multitasking):</b> ඔබ එකවර වෙබ් ගවේශකයක්, වදන් සැකසුම් මෘදුකාංගයක්, සහ සංගීත වාදකයක් ක්‍රියාත්මක කරන විට, මෙහෙයුම් පද්ධතියට එක් එක් කාර්යය සඳහා වෙන වෙනම හරයන් යොදා ගත හැක. එම නිසා, පරිගණකය මන්දගාමී නොවී සියලුම යෙදුම් සුමටව ක්‍රියාත්මක වේ.</li>
        <li><b>වැඩි බලශක්ති කාර්යක්ෂමතාව (Improved Energy Efficiency):</b> අධික වේගයෙන් ක්‍රියා කරන තනි හරයකට වඩා, මධ්‍යම වේගයෙන් ක්‍රියා කරන හර කිහිපයක් භාවිතා කිරීමෙන්, අඩු විදුලි බලයකින් වැඩි කාර්යයක් ඉටු කර ගත හැක.</li>
      </ul>
    `,
    tags: ["von neumann", "architecture", "cpu", "memory", "fetch-execute"],
    relatedQuestions: ["pq-2017-p1-1"],
};
