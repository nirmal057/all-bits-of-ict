
import type { Note } from "../../types";

export const note_1_1_4: Note = {
    id: "note-1-1-4",
    title: "දත්ත ජීවන චක්‍රය: හැඳින්වීම",
    type: "html",
    content: `
      <h2>දත්ත ජීවන චක්‍රය (Data Life Cycle)</h2>
      <p>දත්ත, එහි නිර්මාණයේ සිට යල් පැන ගොස් ඉවත් කරන තෙක් ගමන් කරන අනුක්‍රමික අදියර සමූහය "දත්ත ජීවන චක්‍රය" ලෙස හැඳින්වේ. මෙම චක්‍රය අවබෝධ කර ගැනීමෙන්, දත්ත නිවැරදිව, ආරක්ෂිතව, සහ කාර්යක්ෂමව කළමනාකරණය කිරීමට ආයතනවලට හැකි වේ. මෙය හරියට බීජයක් සිටුවා, ගසක් වැඩී, පල දී, අවසානයේ වියළී යන ස්වභාවික චක්‍රයක් වැනිය.</p>
      
      <p>මෙම චක්‍රය ප්‍රධාන අදියර 3 කට බෙදිය හැක:</p>
      <ol class="list-decimal list-inside space-y-2 mt-4">
        <li><b>දත්ත නිර්මාණය / රැස්කිරීම (Data Creation / Collection):</b> දත්ත පද්ධතියට ඇතුළු වන මූලිකම අදියරයි.</li>
        <li><b>දත්ත කළමනාකරණය (Data Management):</b> දත්ත ගබඩා කිරීම, භාවිතය, සහ ආරක්ෂාව සහතික කිරීම.</li>
        <li><b>අභාවිත දත්ත ඉවත් කිරීම (Data Disposal):</b> තවදුරටත් අවශ්‍ය නොවන දත්ත ආරක්ෂිතව ඉවත් කිරීම.</li>
      </ol>
      
      <div class="my-6 p-4 border-l-4 border-primary bg-muted/50">
        <h4 class="font-bold">Real-world Example: An E-commerce Website (like Daraz or Amazon)</h4>
        <ol class="list-decimal list-inside mt-2 space-y-2 text-sm">
          <li>
            <b>දත්ත නිර්මාණය (Creation):</b>
            <ul class="list-disc pl-5">
              <li>A new user signs up, creating data (name, email, password).</li>
              <li>The user searches for a product, generating search query data.</li>
              <li>The user places an order, creating transactional data (product ID, price, date, shipping address).</li>
            </ul>
          </li>
          <li>
            <b>දත්ත කළමනාකරණය (Management):</b>
            <ul class="list-disc pl-5">
              <li>The order data is stored in a database and used to process the shipment.</li>
              <li>Sales data is analyzed to identify popular products (generating business intelligence reports).</li>
              <li>Completed orders older than a few years are moved to a separate archive database for long-term storage, but removed from the main, active system.</li>
            </ul>
          </li>
          <li>
            <b>දත්ත ඉවත් කිරීම (Disposal):</b>
            <ul class="list-disc pl-5">
              <li>A user deletes their account, and their personal data is permanently erased from the system to comply with privacy laws.</li>
              <li>Old, irrelevant browsing history data is periodically deleted to save storage space.</li>
            </ul>
          </li>
        </ol>
      </div>
      
      <p class="mt-4">ඊළඟ සටහන් වලදී අපි මෙම එක් එක් අදියර පිළිබඳව විස්තරාත්මකව ඉගෙන ගනිමු.</p>
    `,
    tags: ["data", "lifecycle", "creation", "storage", "archiving", "destruction"],
    relatedQuestions: ["pq-2023-p2-2a", { id: "mp1-2-2", content: "", questionNumber: 2, totalMarks: 3 }]
};
