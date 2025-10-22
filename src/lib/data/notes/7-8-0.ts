import type { Note } from "../../types";

export const note_7_8_0: Note = {
    id: "note-7-8-0",
    title: "පද්ධති පරීක්ෂාව",
    type: "html",
    content: `
      <h2>පද්ධති පරීක්ෂාව (System Testing)</h2>
      <p>නිර්මාණය කරන ලද පද්ධතිය, බලාපොරොත්තු වන අවශ්‍යතා නිවැරදිව ඉටු කරන්නේදැයි සහ දෝෂ වලින් තොරදැයි තහවුරු කර ගැනීමේ ක්‍රියාවලියයි.</p>

      <h3>පරීක්ෂා කිරීමේ මට්ටම් (Levels of Testing)</h3>
      <ol>
        <li><b>ඒකක පරීක්ෂණය (Unit Testing):</b> වැඩසටහනේ කුඩාම කොටස් (ශ්‍රිත, මොඩියුල) තනි තනිව පරීක්ෂා කිරීම.</li>
        <li><b>ඒකාබද්ධ පරීක්ෂණය (Integration Testing):</b> තනි තනිව පරීක්ෂා කළ ඒකක එකට සම්බන්ධ කර, ඒවා එකට නිවැරදිව ක්‍රියා කරන්නේදැයි පරීක්ෂා කිරීම.</li>
        <li><b>පද්ධති පරීක්ෂණය (System Testing):</b> සම්පූර්ණ පද්ධතියම, සියලු අවශ්‍යතා සපුරාලන්නේදැයි පරීක්ෂා කිරීම.</li>
        <li><b>ප්‍රතිග්‍රහණ පරීක්ෂණය (Acceptance Testing):</b> පද්ධතිය පරිශීලකයාගේ හෝ සේවාදායකයාගේ අවශ්‍යතා සපුරාලන්නේදැයි ඔවුන් විසින්ම පරීක්ෂා කර බලා, පද්ධතිය භාර ගැනීමට සූදානම්දැයි තීරණය කිරීම.</li>
      </ol>

      <h3>පරීක්ෂා කිරීමේ ක්‍රමවේද (Testing Strategies)</h3>
      <ul>
        <li><b>ශ්වේත මංජුසා පරීක්ෂාව (White-box Testing):</b> වැඩසටහනේ අභ්‍යන්තර කේත ව්‍යුහය සහ තර්කනය දන්නා අයෙකු විසින් සිදුකරන පරීක්ෂාවකි.</li>
        <li><b>කාල මංජුසා පරීක්ෂාව (Black-box Testing):</b> පද්ධතියේ අභ්‍යන්තර ක්‍රියාකාරීත්වය ගැන නොසලකා, එය ආදානයන්ට නිවැරදි ප්‍රතිදානයන් ලබා දෙන්නේදැයි පමණක් පරීක්ෂා කිරීම.</li>
      </ul>
    `,
    tags: ["system testing", "unit testing", "integration testing", "acceptance testing", "white-box", "black-box"],
    relatedQuestions: [{ id: "pq-2022-p1-28", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2023-p1-26", content: "", questionNumber: 0, correctAnswer: 0, options: []}],
};

