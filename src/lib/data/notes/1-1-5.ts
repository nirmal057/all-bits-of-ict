import type { Note } from "../../types";

export const note_1_1_5: Note = {
    id: "note-1-1-5",
    title: "තොරතුරුවල වටිනාකම සහ ගති ලක්ෂණ",
    type: "html",
    content: `
      <h2>තොරතුරුවල වටිනාකම සහ ගති ලක්ෂණ</h2>
      <p>තොරතුරුවල වටිනාකම තීරණය වන්නේ නිවැරදි තීරණ ගැනීමට ඒවා කොතරම් දුරට උපකාරී වේ ද යන්න මතය. වටිනා තොරතුරු මගින් අවිනිශ්චිතතාවය අඩු කර වඩා හොඳ ප්‍රතිඵල ලබා ගත හැකිය.</p>
      <h3>තොරතුරු වල ස්වර්ණමය රීතිය (Golden Rule of Information)</h3>
      <p>තොරතුරුවල වටිනාකම කාලයත් සමඟ අඩු වේ. එනම්, තීරණයක් ගැනීමට අවශ්‍ය මොහොතේම ලැබෙන තොරතුරු ඉතා වටිනා වන අතර, කාලය ගත වූ පසු එම තොරතුරුවල වටිනාකම ශීඝ්‍රයෙන් පහළ යයි. මෙම සංකල්පය "තොරතුරුවල ස්වර්ණමය රීතිය" ලෙස හැඳින්වේ.</p>
       <div class="my-6 p-4 border rounded-lg bg-muted/30 text-center">
          <p class="font-bold mb-2">Golden Rule of Information - Diagram</p>
          <div class="relative h-40 w-full">
              <!-- Y-axis -->
              <div class="absolute left-0 top-0 bottom-0 flex flex-col-reverse justify-between">
                  <span class="text-xs">Low</span>
                  <span class="text-xs -rotate-90 origin-bottom-left absolute left-2 top-1/2 -translate-y-1/2">Value of Information</span>
                  <span class="text-xs">High</span>
              </div>
              <!-- X-axis -->
              <div class="absolute bottom-0 left-8 right-0 flex justify-between">
                  <span class="text-xs">Now</span>
                   <span class="text-xs absolute left-1/2 -translate-x-1/2 top-2">Time</span>
                  <span class="text-xs">Later</span>
              </div>
              <!-- Graph line -->
              <svg class="absolute left-8 right-0 top-0 bottom-8 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 0,10 C 20,20 60,60 100,90" stroke="hsl(var(--primary))" stroke-width="2" fill="none" />
              </svg>
          </div>
      </div>
      <h3>ප්‍රයෝජනවත් තොරතුරුවල ගුණාංග</h3>
      <p>තොරතුරු ප්‍රයෝජනවත් වීමට නම්, ඒවා පහත ගුණාංගවලින් සමන්විත විය යුතුය:</p>
      <ul>
        <li><b>අදාලත්වය (Relevance):</b> තොරතුරු, අදාල පුද්ගලයාට හෝ තීරණයට සෘජුවම සම්බන්ධ විය යුතුය. <br/><i>උදාහරණය: පාසල් සිසුවෙකුට කොටස් වෙළෙඳපොළේ මිල ගණන් පිළිබඳ තොරතුරු අදාල නොවන නමුත්, විභාග කාලසටහන ඉතා අදාල වේ.</i></li>
        <li><b>කාලීන බව (Timeliness):</b> තොරතුරු අවශ්‍ය මොහොතේම ලබා ගත හැකි විය යුතුය. පරණ තොරතුරු බොහෝ විට වටිනාකමින් අඩුය. <br/><i>උදාහරණය: අද දින කාලගුණ අනාවැකිය අද දිනට වලංගු වන අතර, ඊයේ දිනයේ අනාවැකිය අදට ප්‍රයෝජනවත් නොවේ.</i></li>
        <li><b>නිරවද්‍යතාව (Accuracy):</b> තොරතුරු නිවැරදි සහ දෝෂ වලින් තොර විය යුතුය. සාවද්‍ය තොරතුරු මත පදනම්ව ගන්නා තීරණ හානිකර විය හැකිය. <br/><i>උදාහරණය: බැංකු ගිණුමක ශේෂය වැරදියට සටහන් වී ඇත්නම් එය මූල්‍යමය ගැටලු ඇති කළ හැකිය.</i></li>
        <li><b>පූර්ණත්වය (Completeness):</b> තීරණයක් ගැනීමට අවශ්‍ය සියලුම කරුණු තොරතුරුවල අඩංගු විය යුතුය. <br/><i>උදාහරණය: අන්තර්ජාලය හරහා භාණ්ඩයක් මිලදී ගැනීමේදී, එහි මිල, වර්ණය, ප්‍රමාණය සහ භාරදීමේ ගාස්තු යන සියල්ල ඇතුළත් විස්තරයක් සම්පූර්ණ තොරතුරකි.</i></li>
        <li><b>තේරුම් ගැනීමේ හැකියාව (Understandability):</b> තොරතුරු ඉදිරිපත් කර ඇති ආකාරය පැහැදිලි සහ පහසුවෙන් වටහා ගත හැකි විය යුතුය. <br/><i>උදාහරණය: සංකීර්ණ තාක්ෂණික වාර්තාවක්, සාමාන්‍ය පුද්ගලයෙකුට තේරුම් ගත හැකි සරල භාෂාවෙන් සහ ප්‍රස්තාර මගින් ඉදිරිපත් කළ විට එහි ප්‍රයෝජනය වැඩි වේ.</i></li>
      </ul>
      <Activity id="activity-valuable-info-quiz" />
    `,
    tags: ["information", "value", "quality", "තොරතුරු", "ගුණාංග"],
    relatedQuestions: ["pq-2015-p1-35"],
};

    