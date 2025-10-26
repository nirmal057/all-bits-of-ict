
import type { Note } from "../../types";

export const note_9_3_1: Note = {
    id: "note-9-3-1",
    title: "ගැලීම් සටහන් (Flowcharts)",
    type: "html",
    content: `
        <h2>ගැලීම් සටහන් (Flowcharts)</h2>
        <p>ගැලීම් සටහනක් යනු ඇල්ගොරිතමයක් හෝ ක්‍රියාවලියක් නිරූපණය කිරීමට භාවිතා කරන ප්‍රස්තාරික ක්‍රමයකි. මෙහිදී සම්මත සංකේත භාවිතා කරමින්, ක්‍රියාවලියේ එක් එක් පියවර සහ ඒවා අතර පවතින පාලන ප්‍රවාහය (control flow) දෘශ්‍යමය වශයෙන් පැහැදිලිව දක්වනු ලැබේ. සංකීර්ණ තර්කනයන් සහ තීරණ ගැනීමේ අවස්ථා පහසුවෙන් තේරුම් ගැනීමට මෙය ඉතා ප්‍රයෝජනවත් වේ.</p>

        <h3>ගැලීම් සටහන් වල භාවිතා වන මූලික සංකේත</h3>
        <div class="overflow-x-auto my-4">
            <table class="w-full border">
                <thead class="bg-muted"><tr class="text-left"><th class="p-2 border">සංකේතය</th><th class="p-2 border">නම (සිංහල / English)</th><th class="p-2 border">කාර්යය</th></tr></thead>
                <tbody>
                    <tr><td class="p-2 border text-center"><div class="w-32 h-16 border-2 border-foreground rounded-full mx-auto flex items-center justify-center">ඕවලාකාරය</div></td><td class="p-2 border font-semibold">ආරම්භය / අවසානය (Start / Stop / Terminal)</td><td class="p-2 border">ඇල්ගොරිතමයේ ආරම්භය හෝ අවසානය දක්වයි.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="w-32 h-16 border-2 border-foreground -skew-x-12 mx-auto flex items-center justify-center skew-x-12">සමාන්තරාස්‍රය</div></td><td class="p-2 border font-semibold">ආදානය / ප්‍රතිදානය (Input / Output)</td><td class="p-2 border">දත්ත ආදානය කිරීම (උදා: Read, Input) හෝ ප්‍රතිඵල පෙන්වීම (උදා: Print, Display) සඳහා යොදා ගනී.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="w-32 h-16 border-2 border-foreground mx-auto flex items-center justify-center">සෘජුකෝණාස්‍රය</div></td><td class="p-2 border font-semibold">සැකසීම / ක්‍රියාවලිය (Process)</td><td class="p-2 border">ගණනය කිරීමක්, අගයක් පැවරීමක්, හෝ දත්ත සැකසීමක් වැනි ඕනෑම ක්‍රියාවලියක් නිරූපණය කරයි.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="w-24 h-24 border-2 border-foreground rotate-45 mx-auto flex items-center justify-center"><div class="-rotate-45">දියමන්තිය</div></div></td><td class="p-2 border font-semibold">තීරණය (Decision)</td><td class="p-2 border">යම් කොන්දේසියක් මත පදනම්ව තීරණයක් ගනී. ප්‍රතිඵලය සත්‍ය (Yes/True) හෝ අසත්‍ය (No/False) වන මාර්ග දෙකකට බෙදේ.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="text-4xl font-bold">→</div></td><td class="p-2 border font-semibold">ගැලීම් රේඛාව (Flow Line)</td><td class="p-2 border">පාලනයේ ගැලීම, එනම් පියවර අනුගමනය කළ යුතු දිශාව පෙන්වයි.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="w-16 h-16 border-2 border-foreground rounded-full mx-auto flex items-center justify-center">වෘත්තය</div></td><td class="p-2 border font-semibold">සම්බන්ධකය (Connector)</td><td class="p-2 border">එකම පිටුවක ඇති සංකීර්ණ ගැලීම් සටහනක කොටස් සම්බන්ධ කිරීමට යොදා ගනී.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="p-2 border-2 border-foreground"><div class="w-24 h-12 border-l-2 border-r-2 border-foreground mx-auto flex items-center justify-center"></div></div></td><td class="p-2 border font-semibold">පූර්ව-නිර්වචිත ක්‍රියාවලිය (Pre-defined Process / Sub-routine)</td><td class="p-2 border">වෙනත් තැනක නිර්වචනය කරන ලද උප-ක්‍රියාවලියක් හෝ ශ්‍රිතයක් කැඳවීම නිරූපණය කරයි.</td></tr>
                </tbody>
            </table>
        </div>

        <h3 class="mt-6">ගැලීම් සටහන් සඳහා උදාහරණ</h3>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 1: සංඛ්‍යා දෙකක් එකතු කිරීම</h4>
            <div class="grid md:grid-cols-2 gap-4">
                <div class="flex justify-center my-2 p-2 border rounded-md">
                    <img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F4a0d9b4b-324e-4b77-8c31-7b003a273b06?alt=media&token=c198f7e2-45e0-40e9-b5cd-c2a3e1452445" alt="Flowchart to add two numbers" class="max-w-xs md:max-w-sm" />
                </div>
                <div>
                    <h5 class="font-semibold">Hand Trace</h5>
                    <div class="overflow-x-auto">
                        <table class="w-full my-2 border text-center text-sm">
                            <thead class="bg-muted"><tr><th class="p-2 border">N1</th><th class="p-2 border">N2</th><th class="p-2 border">Total</th><th class="p-2 border">Output</th></tr></thead>
                            <tbody>
                                <tr><td class="p-1 border">10</td><td class="p-1 border">20</td><td class="p-1 border">?</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">10</td><td class="p-1 border">20</td><td class="p-1 border">30</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">10</td><td class="p-1 border">20</td><td class="p-1 border">30</td><td class="p-1 border">30</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <p class="text-sm mt-2"><b>පැහැදිලි කිරීම:</b> මෙම සරල ගැලීම් සටහන අනුක්‍රමික (sequential) ප්‍රවාහයක් පෙන්වයි. පළමුව, N1 සහ N2 ලෙස සංඛ්‍යා දෙකක් ආදානය ලෙස ලබා ගනී. ඉන්පසු, එම සංඛ්‍යා දෙක එකතු කර Total විචල්‍යයට අගය පවරයි. අවසානයේදී, Total හි අගය ප්‍රතිදානය කරයි.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 2: සෘජුකෝණාස්‍රයක වර්ගඵලය සෙවීම</h4>
            <div class="grid md:grid-cols-2 gap-4">
                 <div class="flex justify-center my-2 p-2 border rounded-md">
                    <img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fc640e796-03c0-4fd1-a88a-36070a7b538e?alt=media&token=8d277a08-410a-4299-9069-42b7119e2e50" alt="Flowchart to find area of a rectangle" class="max-w-xs md:max-w-sm" />
                </div>
                 <div>
                    <h5 class="font-semibold">Hand Trace</h5>
                    <div class="overflow-x-auto">
                         <table class="w-full my-2 border text-center text-sm">
                            <thead class="bg-muted"><tr><th class="p-2 border">Length</th><th class="p-2 border">Breadth</th><th class="p-2 border">Area</th><th class="p-2 border">Output</th></tr></thead>
                            <tbody>
                                <tr><td class="p-1 border">10</td><td class="p-1 border">5</td><td class="p-1 border">?</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">10</td><td class="p-1 border">5</td><td class="p-1 border">50</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">10</td><td class="p-1 border">5</td><td class="p-1 border">50</td><td class="p-1 border">50</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <p class="text-sm mt-2"><b>පැහැදිලි කිරීම:</b> පළමු උදාහරණයට සමාන අනුක්‍රමික ප්‍රවාහයකි. දිග සහ පළල ආදානය ලෙස ලබාගෙන, ඒවා ගුණ කර වර්ගඵලය ගණනය කර, ප්‍රතිඵලය ප්‍රතිදානය කරයි.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 3: සංඛ්‍යා දෙකකින් විශාලතම සංඛ්‍යාව සෙවීම</h4>
            <div class="grid md:grid-cols-2 gap-4">
                 <div class="flex justify-center my-2 p-2 border rounded-md">
                    <img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fe58b3879-1d4b-4f81-a590-0f2c496a7d2e?alt=media&token=c41ac00e-6c0b-4861-a832-6c3f1de9a92a" alt="Flowchart to find the largest of two numbers" class="max-w-xs md:max-w-sm" />
                </div>
                 <div>
                    <h5 class="font-semibold">Hand Trace (n1=15, n2=8)</h5>
                    <div class="overflow-x-auto">
                        <table class="w-full my-2 border text-center text-sm">
                            <thead class="bg-muted"><tr><th class="p-2 border">n1</th><th class="p-2 border">n2</th><th class="p-2 border">n1 > n2?</th><th class="p-2 border">Max</th><th class="p-2 border">Output</th></tr></thead>
                            <tbody>
                                <tr><td class="p-1 border">15</td><td class="p-1 border">8</td><td class="p-1 border">?</td><td class="p-1 border">?</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">15</td><td class="p-1 border">8</td><td class="p-1 border">True</td><td class="p-1 border">?</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">15</td><td class="p-1 border">8</td><td class="p-1 border">True</td><td class="p-1 border">15</td><td class="p-1 border">?</td></tr>
                                <tr><td class="p-1 border">15</td><td class="p-1 border">8</td><td class="p-1 border">True</td><td class="p-1 border">15</td><td class="p-1 border">15</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
             <p class="text-sm mt-2"><b>පැහැදිලි කිරීම:</b> මෙම සටහනේ තීරණ (decision) ව්‍යුහයක් අඩංගු වේ. n1, n2 ට වඩා විශාල දැයි පරීක්ෂා කරයි. කොන්දේසිය සත්‍ය නම් ("yes" මාර්ගය), Max විචල්‍යයට n1 හි අගය පැවරේ. අසත්‍ය නම් ("no" මාර්ගය), Max විචල්‍යයට n2 හි අගය පැවරේ. අවසානයේදී Max හි ඇති අගය ප්‍රතිදානය කරයි.</p>
        </div>

        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය 4: 1 සිට 5 දක්වා සංඛ්‍යා මුද්‍රණය කිරීම (Looping)</h4>
             <div class="grid md:grid-cols-2 gap-4">
                 <div class="flex justify-center my-2 p-2 border rounded-md">
                    <img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2F16ab135a-939e-473d-9d7a-1153d1000676?alt=media&token=487d605c-3a6d-4950-be95-60c704f05615" alt="Flowchart to print numbers 1 to 5" class="max-w-xs md:max-w-sm" />
                </div>
                 <div>
                    <h5 class="font-semibold">Hand Trace</h5>
                    <div class="overflow-x-auto">
                         <table class="w-full my-2 border text-center text-sm">
                            <thead class="bg-muted"><tr><th class="p-2 border">X</th><th class="p-2 border">X <= 5?</th><th class="p-2 border">Output</th></tr></thead>
                            <tbody>
                                <tr><td class="p-1 border">1</td><td class="p-1 border">True</td><td class="p-1 border">1</td></tr>
                                <tr><td class="p-1 border">2</td><td class="p-1 border">True</td><td class="p-1 border">2</td></tr>
                                <tr><td class="p-1 border">3</td><td class="p-1 border">True</td><td class="p-1 border">3</td></tr>
                                <tr><td class="p-1 border">4</td><td class="p-1 border">True</td><td class="p-1 border">4</td></tr>
                                <tr><td class="p-1 border">5</td><td class="p-1 border">True</td><td class="p-1 border">5</td></tr>
                                <tr><td class="p-1 border">6</td><td class="p-1 border">False</td><td class="p-1 border">-</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
             <p class="text-sm mt-2"><b>පැහැදිලි කිරීම:</b> මෙය පුනරාවර්තන (repetition) ව්‍යුහයකි. X විචල්‍යය 1 න් ආරම්භ වේ. X, 5ට වඩා අඩු හෝ සමාන වන තෙක් ලූපය ක්‍රියාත්මක වේ. සෑම වටයකදීම X හි අගය මුද්‍රණය කර, එහි අගය 1කින් වැඩි කරයි. X හි අගය 6 වූ විට, කොන්දේසිය අසත්‍ය වන අතර, ලූපයෙන් ඉවත් වී ඇල්ගොරිතමය අවසන් වේ.</p>
        </div>
    `,
    tags: ["algorithms", "flowcharts", "symbols", "problem solving"],
    relatedQuestions: [{id: "pq-2020-p1-32"}, {id: "pq-2020-p1-33"}, {id: "pq-2020-p1-34"}],
};
    
