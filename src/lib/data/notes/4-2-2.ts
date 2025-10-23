
import type { Note } from "../../types";

export const note_4_2_2: Note = {
    id: "note-4-2-2",
    title: "කානෝ සිතියම් හැඳින්වීම (Intro to K-Maps)",
    type: "html",
    content: `
      <h2>කානෝ සිතියම් (Karnaugh Maps / K-Maps)</h2>
      <p>කානෝ සිතියම යනු බූලීය ප්‍රකාශන සුළු කිරීම සඳහා භාවිතා කරන ප්‍රස්තාරික ක්‍රමයකි. වීජ ගණිතමය සුළු කිරීමට වඩා මෙය දෘශ්‍යමය සහ බොහෝ විට පහසු වේ. විචල්‍ය 2, 3, හෝ 4 ක් සහිත ප්‍රකාශන සඳහා මෙය ඉතා ඵලදායී වේ. මෙහිදී, සත්‍යතා වගුවේ ප්‍රතිදාන විශේෂිත කොටු ජාලයක සලකුණු කර, යාබද '1' කොටු කාණ්ඩ කිරීම මගින් සුළු කළ ප්‍රකාශනය ලබා ගනී.</p>
      
      <h3>Gray කේත අනුපිළිවෙල (Gray Code Order)</h3>
      <p>කානෝ සිතියමක පේළි සහ තීරු අංකනය කිරීමේදී, සාමාන්‍ය ද්විමය අනුපිළිවෙල (00, 01, 10, 11) වෙනුවට Gray කේත අනුපිළිවෙල (00, 01, <b>11, 10</b>) භාවිතා කරයි. මෙහි ඇති විශේෂත්වය නම්, යාබද ඕනෑම අංක දෙකක් අතර වෙනස් වන්නේ එක් බිටුවක් පමණි. මෙමගින්, සිතියමේ භෞතිකව යාබදව ඇති කොටු, තාර්කිකව ද යාබද වීම සහතික කරයි, එය කාණ්ඩ කිරීම සඳහා අත්‍යවශ්‍ය වේ.</p>

      <div class="overflow-x-auto my-4">
        <table class="w-full my-4 border text-center">
            <thead class="bg-muted">
                <tr>
                    <th class="p-2 border">විචල්‍ය ගණන</th>
                    <th class="p-2 border">සිතියමේ ප්‍රමාණය</th>
                    <th class="p-2 border">කොටු ගණන</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="p-2 border">2</td>
                    <td class="p-2 border">2x2</td>
                    <td class="p-2 border">4</td>
                </tr>
                <tr>
                    <td class="p-2 border">3</td>
                    <td class="p-2 border">2x4</td>
                    <td class="p-2 border">8</td>
                </tr>
                <tr>
                    <td class="p-2 border">4</td>
                    <td class="p-2 border">4x4</td>
                    <td class="p-2 border">16</td>
                </tr>
            </tbody>
        </table>
      </div>

      <p>ඊළඟ සටහන් වලදී, විචල්‍ය 2, 3, සහ 4 සඳහා කානෝ සිතියම් ගොඩනගන ආකාරය සහ ඒවා භාවිතයෙන් ප්‍රකාශන සුළු කරන ආකාරය පියවරෙන් පියවර ඉගෙන ගනිමු.</p>
    `,
    tags: ["karnaugh map", "k-map", "boolean algebra", "gray code", "simplification"],
    relatedQuestions: [],
};
