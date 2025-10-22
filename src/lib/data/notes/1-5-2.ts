
import type { Note } from "../../types";

export const note_1_5_2: Note = {
    id: "note-1-5-2",
    title: "මාර්ගගත සැකසුම (Online Processing)",
    type: "html",
    content: `
      <h2>මාර්ගගත සැකසුම (Online Processing)</h2>
      <p>මාර්ගගත සැකසුම යනු, දත්ත පද්ධතියට ඇතුළත් කළ සැනින්, තනි තනිව සකසා, ප්‍රතිඵල ක්ෂණිකව ලබා දීමේ ක්‍රමයයි. මෙහිදී, පරිශීලකයා පද්ධතිය සමඟ සෘජුවම අන්තර්ක්‍රියා කරයි. මෙය "ගනුදෙනු සැකසුම" (Transaction Processing) ලෙසද හැඳින්වේ.</p>

      <div class="my-4 p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
          <h4 class="font-bold text-blue-800 dark:text-blue-300">සරල උදාහරණය:</h4>
          <p class="text-sm text-blue-700 dark:text-blue-200">එය හරියට ඔබ සුපිරි වෙළඳසැලක මුදල් කවුන්ටරයේදී (cashier) බඩු සඳහා ගෙවීම වැනිය. ඔබ භාණ්ඩයක් ලබා දුන් සැනින් එය ස්කෑන් කර, බිලට එකතු වී, අවසාන මුදල ක්ෂණිකව යාවත්කාලීන වේ. සෑම භාණ්ඩයක් සඳහාම වෙන වෙනම ගනුදෙනුවක් සිදු වේ.</p>
      </div>

      <h3>ක්‍රියාවලිය:</h3>
      <ol class='list-decimal list-inside space-y-2'>
          <li><b>දත්ත ආදානය (Data Input):</b> පරිශීලකයා ගනුදෙනුවක් සඳහා දත්ත ඇතුළත් කරයි (උදා: ගුවන් ටිකට් පතක් වෙන් කිරීම).</li>
          <li><b>ක්ෂණික සැකසීම (Immediate Processing):</b> පද්ධතිය එම ගනුදෙනුව වහාම සකසයි (උදා: ආසනයක් තිබේදැයි පරීක්ෂා කර එය වෙන් කිරීම).</li>
          <li><b>ප්‍රතිපෝෂණය (Feedback):</b> සැකසීමේ ප්‍රතිඵලය (උදා: තහවුරු කිරීමේ පණිවිඩයක්) පරිශීලකයාට ක්ෂණිකවම ලැබේ.</li>
          <li><b>දත්ත සමුදාය යාවත්කාලීන කිරීම (Database Update):</b> ගනුදෙනුව සිදු වූ සැනින් අදාළ දත්ත සමුදාය (උදා: ඉතිරිව ඇති ආසන ගණන) යාවත්කාලීන වේ.</li>
      </ol>
      
      <h3>වාසි සහ අවාසි</h3>
      <div class="overflow-x-auto my-4"><table class="w-full border">
        <thead><tr class="bg-muted"><th class="p-2 border">වාසි (Advantages)</th><th class="p-2 border">අවාසි (Disadvantages)</th></tr></thead>
        <tbody>
            <tr>
                <td class="p-2 border align-top">
                    <ul class="list-disc pl-5">
                        <li><b>ක්ෂණික ප්‍රතිචාර:</b> පරිශීලකයාට ක්ෂණික ප්‍රතිචාරයක් සහ තහවුරු කිරීමක් ලැබේ.</li>
                        <li><b>නිරන්තර යාවත්කාලීන වීම:</b> දත්ත සමුදායේ ඇති තොරතුරු සෑම විටම නවතම සහ නිවැරදි වේ.</li>
                        <li><b>දෝෂ නිවැරදි කිරීම පහසුයි:</b> ගනුදෙනුව සිදු වන මොහොතේම දෝෂ හඳුනාගෙන නිවැරදි කළ හැක.</li>
                    </ul>
                </td>
                <td class="p-2 border align-top">
                    <ul class="list-disc pl-5">
                        <li><b>සම්පත් භාවිතය වැඩියි:</b> පද්ධතිය නිරන්තරයෙන් ක්‍රියාත්මකව තිබිය යුතු අතර, බොහෝ පරිශීලකයින් එකවර සම්බන්ධ විය හැකි නිසා වැඩි සැකසුම් බලයක් අවශ්‍ය වේ.</li>
                        <li><b>සංකීර්ණ දෘඪාංග/මෘදුකාංග:</b> විශ්වසනීයත්වය සහතික කිරීමට වඩා සංකීර්ණ දෘඪාංග සහ මෘදුකාංග අවශ්‍ය විය හැක.</li>
                    </ul>
                </td>
            </tr>
        </tbody>
      </table></div>

      <h3>උදාහරණ:</h3>
      <ul class='list-disc pl-5'>
          <li>ගුවන් ටිකට්පත් හෝ සිනමා ශාලාවක ආසන වෙන් කිරීමේ පද්ධතියක්.</li>
          <li>මාර්ගගත බැංකු ගනුදෙනුවක් (online banking transaction).</li>
          <li>ඊ-වාණිජ්‍ය වෙබ් අඩවියකින් භාණ්ඩයක් මිලදී ගැනීම (e-commerce purchase).</li>
          <li>ස්වයංක්‍රීය ටෙලර් යන්ත්‍රයකින් (ATM) මුදල් ලබා ගැනීම.</li>
      </ul>
    `,
    tags: ["data processing", "online processing", "transaction processing"],
    relatedQuestions: ["pq-2022-p1-2"],
};
