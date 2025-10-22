import type { Note } from "../../types";

export const note_7_6_0: Note = {
    id: "note-7-6-0",
    title: "පද්ධති විශ්ලේෂණය",
    type: "html",
    content: `
      <h2>පද්ධති විශ්ලේෂණය (System Analysis)</h2>
      <p>මෙම අදියරේදී, පවතින පද්ධතිය (එය අත්හතුරු හෝ පරිගණකගත එකක් විය හැක) ගැඹුරින් අධ්‍යයනය කර, එහි ඇති ගැටලු, සීමාවන්, සහ නව පද්ධතිය මගින් සපුරාලිය යුතු අවශ්‍යතා මොනවාදැයි හඳුනා ගනී.</p>
      
      <h3>අවශ්‍යතා වර්ග (Types of Requirements)</h3>
      <ul>
        <li><b>කාර්යබද්ධ අවශ්‍යතා (Functional Requirements):</b> පද්ධතිය මගින් "කළ යුතු" දේවල් මොනවාද යන්න නිර්වචනය කරයි. (උදා: "පද්ධතියට ශිෂ්‍ය ලකුණු ඇතුළත් කිරීමට හැකි විය යුතුය.")</li>
        <li><b>කාර්යබද්ධ නොවන අවශ්‍යතා (Non-functional Requirements):</b> පද්ධතියේ ගුණාත්මකභාවය, කාර්ය සාධනය, සහ ආරක්ෂාව වැනි දේ නිර්වචනය කරයි. (උදා: "වෙබ් අඩවියේ සෑම පිටුවක්ම තත්පර 4 ක් ඇතුළත පූරණය විය යුතුය.")</li>
      </ul>

      <h3>දත්ත රැස් කිරීමේ ක්‍රම (Fact-Finding Techniques)</h3>
      <ul>
        <li><b>සම්මුඛ සාකච්ඡා (Interviews):</b> පරිශීලකයින් සහ කළමනාකරුවන්ගෙන් ප්‍රශ්න කිරීම.</li>
        <li><b>ප්‍රශ්නාවලි (Questionnaires):</b> විශාල පිරිසකගෙන් තොරතුරු ලබා ගැනීමට.</li>
        <li><b>නිරීක්ෂණ (Observations):</b> පවතින පද්ධතිය ක්‍රියාත්මක වන ආකාරය නිරීක්ෂණය කිරීම.</li>
        <li><b>ලේඛන විශ්ලේෂණය (Document Analysis):</b> පවතින වාර්තා, ආකෘති පත්‍ර වැනි දේ අධ්‍යයනය කිරීම.</li>
      </ul>

      <h3>විශ්ලේෂණ මෙවලම් (Analysis Tools)</h3>
      <ul>
        <li><b>දත්ත ගැලීම් සටහන් (Data Flow Diagrams - DFD):</b> පද්ධතිය තුළ දත්ත ගලා යන ආකාරය (processes, data stores, external entities අතර) දෘශ්‍යමය වශයෙන් නිරූපණය කරයි.</li>
        <li><b>තාර්කික දත්ත ව්‍යුහ (Logical Data Structure - LDS):</b> පද්ධතියේ දත්ත සහ ඒවා අතර ඇති සම්බන්ධතා නිරූපණය කරයි. මෙය පසුව ER රූප සටහනක් බවට පත් වේ.</li>
      </ul>
    `,
    tags: ["system analysis", "requirements", "dfd"],
    relatedQuestions: [{ id: "pq-2022-p1-26", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2022-p1-27", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2022-p2-2b", content: "", questionNumber: "", totalMarks: 0}, { id: "pq-2023-p1-25", content: "", questionNumber: 0, correctAnswer: 0, options: []}, { id: "pq-2023-p1-28", content: "", questionNumber: 0, correctAnswer: 0, options: []}],
};

