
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
                    <tr><td class="p-2 border text-center"><div class="w-16 h-16 border-2 border-foreground rounded-full mx-auto flex items-center justify-center">වෘත්තය</div></td><td class="p-2 border font-semibold">සම්බන්ධකය (Connector)</td><td class="p-2 border">විශාල ගැලීම් සටහනක, එකම පිටුව තුළ එක් කොටසක් තවත් කොටසක් සමඟ සම්බන්ධ කිරීමට යොදා ගනී.</td></tr>
                    <tr><td class="p-2 border text-center"><div class="p-2 border-2 border-foreground"><div class="w-24 h-12 border-l-2 border-r-2 border-foreground mx-auto flex items-center justify-center"></div></div></td><td class="p-2 border font-semibold">පූර්ව-නිර්වචිත ක්‍රියාවලිය (Pre-defined Process / Sub-routine)</td><td class="p-2 border">වෙනත් තැනක නිර්වචනය කරන ලද උප-ක්‍රියාවලියක් හෝ ශ්‍රිතයක් කැඳවීම නිරූපණය කරයි.</td></tr>
                </tbody>
            </table>
        </div>

        <h3>උදාහරණ</h3>
        <div class="my-4 p-4 border rounded-lg bg-background">
            <h4 class="font-bold">උදාහරණය: සංඛ්‍යා දෙකකින් විශාලතම සංඛ්‍යාව සෙවීම</h4>
            <div class="flex justify-center my-2 p-2 border rounded-md">
                <img src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-app-pro-p2.appspot.com/o/asset-mirror%2Fe58b3879-1d4b-4f81-a590-0f2c496a7d2e?alt=media&token=c41ac00e-6c0b-4861-a832-6c3f1de9a92a" alt="Flowchart to find the largest of two numbers" class="max-w-xs md:max-w-sm" />
            </div>
        </div>
    `,
    tags: ["algorithms", "flowcharts", "symbols", "problem solving"],
    relatedQuestions: [{id: "pq-2020-p1-32"}, {id: "pq-2020-p1-33"}, {id: "pq-2020-p1-34"}],
};
