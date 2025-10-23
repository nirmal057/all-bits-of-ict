
import type { Note } from "../../types";

export const note_2_1_3: Note = {
    id: "note-2-1-3",
    title: "පරිගණක වර්ගීකරණය",
    type: "html",
    content: `
      <h2>පරිගණක වර්ගීකරණය (Classification of Computers)</h2>
      <p>පරිගණක ඒවායේ තාක්ෂණය, අරමුණ, සහ ප්‍රමාණය වැනි විවිධ නිර්ණායක මත වර්ගීකරණය කළ හැක.</p>
      
      <div class="my-8 p-4 border rounded-lg bg-muted/30 not-prose">
        <h3 class="text-center font-bold mb-4 text-lg font-headline">පරිගණක වර්ගීකරණ සටහන</h3>
        <div class="flex justify-center">
            <div class="text-center">
                <div class="p-2 bg-card border-2 border-primary rounded-lg shadow-md inline-block">පරිගණක (Computers)</div>
                <div class="flex justify-around mt-4">
                    <div class="w-full h-px bg-foreground -translate-y-2"></div>
                </div>
                 <div class="flex justify-around">
                    <div class="w-px h-6 bg-foreground"></div>
                    <div class="w-px h-6 bg-foreground"></div>
                    <div class="w-px h-6 bg-foreground"></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm">
                    <!-- Branch 1: Technology -->
                    <div class="px-2">
                        <div class="p-2 bg-card border rounded-md shadow-sm font-semibold">තාක්ෂණය අනුව</div>
                        <div class="w-px h-4 bg-foreground mx-auto"></div>
                        <div class="space-y-2">
                            <div class="p-1 bg-background border rounded text-xs">ප්‍රතිසම (Analog)</div>
                            <div class="p-1 bg-background border rounded text-xs">අංකිත (Digital)</div>
                            <div class="p-1 bg-background border rounded text-xs">දෙමුහුන් (Hybrid)</div>
                        </div>
                    </div>
                    <!-- Branch 2: Purpose -->
                    <div class="px-2">
                        <div class="p-2 bg-card border rounded-md shadow-sm font-semibold">අරමුණ අනුව</div>
                        <div class="w-px h-4 bg-foreground mx-auto"></div>
                        <div class="space-y-2">
                            <div class="p-1 bg-background border rounded text-xs">විශේෂ කාර්ය (Special Purpose)</div>
                            <div class="p-1 bg-background border rounded text-xs">සාමාන්‍ය කාර්ය (General Purpose)</div>
                        </div>
                    </div>
                    <!-- Branch 3: Size -->
                    <div class="px-2">
                        <div class="p-2 bg-card border rounded-md shadow-sm font-semibold">ප්‍රමාණය අනුව</div>
                         <div class="w-px h-4 bg-foreground mx-auto"></div>
                        <div class="space-y-2">
                            <div class="p-1 bg-background border rounded text-xs">සුපිරි පරිගණක (Supercomputer)</div>
                            <div class="p-1 bg-background border rounded text-xs">මහා පරිගණක (Mainframe)</div>
                            <div class="p-1 bg-background border rounded text-xs">ක්ෂුද්‍ර පරිගණක (Microcomputer)</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <h3>1. තාක්ෂණය අනුව (By Technology)</h3>
      <ul>
        <li><b>ප්‍රතිසම පරිගණක (Analog Computers):</b> උෂ්ණත්වය, පීඩනය වැනි අඛණ්ඩව වෙනස් වන භෞතික රාශීන් මැනීමෙන් දත්ත සකසයි. (උදා: පැරණි වාහනවල වේග මාපකය).</li>
        <li><b>අංකිත පරිගණක (Digital Computers):</b> විවික්ත (discrete) අගයන්, විශේෂයෙන්ම ද්විමය (0 සහ 1) ක්‍රමය භාවිතා කර දත්ත සකසයි. වර්තමානයේ අප භාවිතා කරන සියලුම පරිගණක මෙම වර්ගයට අයත් වේ.</li>
        <li><b>දෙමුහුන් පරිගණක (Hybrid Computers):</b> ප්‍රතිසම සහ අංකිත පරිගණක දෙකෙහිම ලක්ෂණ ඒකාබද්ධ කරයි.</li>
      </ul>

      <h3>2. අරමුණ අනුව (By Purpose)</h3>
      <ul>
        <li><b>විශේෂ කාර්ය පරිගණක (Special Purpose Computers):</b> එක් නිශ්චිත කාර්යයක් හෝ කාර්යයන් කිහිපයක් පමණක් ඉටු කිරීම සඳහා නිර්මාණය කර ඇත. (උදා: රථවාහන පාලන පද්ධතියක්, ATM යන්ත්‍රයක්).</li>
        <li><b>සාමාන්‍ය කාර්ය පරිගණක (General Purpose Computers):</b> විවිධාකාර කාර්යයන් රාශියක් (වදන් සැකසීම, වෙබ් ගවේෂණය, ක්‍රීඩා කිරීම) ඉටු කළ හැකි පරිදි නිර්මාණය කර ඇත. අපගේ පුද්ගලික පරිගණක මීට උදාහරණයකි.</li>
      </ul>

      <h3>3. ප්‍රමාණය, බලය සහ පිරිවැය අනුව (By Size, Power, and Cost)</h3>
      <ul>
        <li>
          <b>සුපිරි පරිගණක (Supercomputers):</b>
          <p>ලෝකයේ ඇති වේගවත්ම සහ බලවත්ම පරිගණක වේ. සංකීර්ණ විද්‍යාත්මක සහ ඉංජිනේරු ගැටලු (කාලගුණ අනාවැකි, න්‍යෂ්ටික පර්යේෂණ) විසඳීමට භාවිතා කරයි. පිරිවැය ඉතා අධිකය.</p>
        </li>
        <li>
          <b>මහා පරිගණක (Mainframe Computers):</b>
          <p>එකවර පරිශීලකයින් දහස් ගණනකට සහාය දැක්විය හැකි, විශාල, බලවත් පරිගණක වේ. බැංකු, ගුවන් සේවා වැනි විශාල ආයතනවල මධ්‍යගත දත්ත සැකසීම සඳහා භාවිතා කරයි. ඒවායේ ඉහළ විශ්වසනීයත්වය (reliability) සහ දීර්ඝකාලීන ක්‍රියාකාරීත්වය සඳහා ප්‍රසිද්ධය.</p>
        </li>
        <li>
          <b>මධ්‍ය පරිගණක (Minicomputers):</b>
          <p>මහා පරිගණක වලට වඩා කුඩා සහ අඩු බලවත්, නමුත් ක්ෂුද්‍ර පරිගණක වලට වඩා බලවත් පරිගණක වේ. (මෙම වර්ගීකරණය වර්තමානයේ අඩු වශයෙන් භාවිතා වේ).</p>
        </li>
        <li>
          <b>ක්ෂුද්‍ර පරිගණක (Microcomputers) / පුද්ගලික පරිගණක (Personal Computers - PCs):</b>
          <p>තනි පුද්ගලයෙකුගේ භාවිතය සඳහා නිර්මාණය කර ඇති, ක්ෂුද්‍ර සකසනයක් මත පදනම් වූ පරිගණක වේ. මේවා තවදුරටත් කොටස් කිහිපයකට බෙදිය හැක:</p>
          <ul>
            <li><b>මේස පරිගණක (Desktop Computers):</b> මේසයක් මත තබා භාවිතා කරන පරිගණක.</li>
            <li><b>සැවුළ පරිගණක (Laptop Computers):</b> පහසුවෙන් ගෙන යා හැකි, බැටරියකින් ක්‍රියා කරන පරිගණක.</li>
            <li><b>අත්ලත පරිගණක (Palmtop Computers):</b> අතේ තබා ගත හැකි කුඩා පරිගණක.</li>
          </ul>
        </li>
        <li>
          <b>ජංගම උපාංග (Mobile Devices):</b>
          <p>මෙය ක්ෂුද්‍ර පරිගණකවලම උප-වර්ගයකි. රැහැන් රහිතව ක්‍රියා කරන, ඉතා කුඩා සහ පහසුවෙන් ගෙන යා හැකි උපාංග වේ.</p>
          <ul>
            <li><b>සුහුරු දුරකථන (Smartphones):</b> දුරකථන ඇමතුම් වලට අමතරව පරිගණකයක බොහෝ කාර්යයන් ඉටු කළ හැකි උපාංග.</li>
            <li><b>ටැබ්ලට් පරිගණක (Tablets):</b> ස්මාර්ට් ෆෝන් වලට වඩා විශාල තිරයක් ඇති, ස්පර්ශක අතුරුමුහුණතක් සහිත උපාංග. (උදා: iPad).</li>
            <li><b>ෆැබ්ලට් (Phablet):</b> ස්මාර්ට් ෆෝනයක සහ ටැබ්ලටයක ලක්ෂණ දෙකම ඇති, විශාල තිර සහිත ස්මාර්ට් ෆෝන්.</li>
          </ul>
        </li>
      </ul>
    `,
    tags: ["classification", "supercomputer", "mainframe", "microcomputer", "mobile devices"],
    relatedQuestions: ["pq-2024-p1-3"]
};

    