

import type { Topic } from "../types";

export const topics: Topic[] = [
    {
      id: "topic-1",
      title: "තොරතුරු හා සන්නිවේදන තාක්ෂණයේ මූලික සංකල්ප",
      notes: [],
      subTopics: [
        {
          id: "sub-topic-1-1",
          title: "දත්ත සහ තොරතුරු",
          notes: [
            {
              id: "note-1-1-1",
              title: "දත්ත සහ තොරතුරු වෙන් කර හඳුනා ගැනීම",
              type: "html",
              content: `
                <p>මෙම අධ්‍යයන සටහන, තොරතුරු හා සන්නිවේදන තාක්ෂණ විෂය නිර්දේශයේ 1.1 නිපුණතා මට්ටම යටතේ ආවරණය වන විෂය කරුණු, උදාහරණ සහිතව පැහැදිලි කරයි.</p>
                <h3>දත්ත (Data)</h3>
                <p>දත්ත යනු කිසිදු සැකසීමකට ලක් නොකළ, අමු, සංවිධානය නොවූ කරුණු, සංඛ්‍යා, සංකේත හෝ නිරීක්ෂණ වේ. දත්ත වලට තනිවම පැහැදිලි අර්ථයක් හෝ සන්දර්භයක් නොමැත.</p>
                <p><b>උදාහරණ:</b></p>
                <ul>
                  <li>78, 90, 65 (සංඛ්‍යා සමූහයක්)</li>
                  <li>"නිමල්", "කොළඹ" (වචන කිහිපයක්)</li>
                  <li>2025/10/17 (දිනයක්)</li>
                  <li>රතු (වර්ණයක්)</li>
                </ul>
                <h3>තොරතුරු (Information)</h3>
                <p>තොරතුරු යනු අර්ථයක් ලබා දීම සඳහා සකස් කරන ලද, සංවිධානය කරන ලද සහ ව්‍යුහගත කරන ලද දත්ත වේ. තොරතුරු, තීරණ ගැනීම සඳහා ප්‍රයෝජනවත් වන අතර යම් සන්දර්භයක් තුළ අර්ථවත් වේ.</p>
                <p><b>උදාහරණ:</b></p>
                <ul>
                  <li>"නිමල්ගේ තොරතුරු තාක්ෂණ විෂය සඳහා ලකුණු 78කි." (මෙහි '78' යන දත්තයට අර්ථයක් ලැබී ඇත)</li>
                  <li>"2025 ඔක්තෝබර් 17 වන දින, නිමල් කොළඹ සිට පැමිණියේය."</li>
                </ul>
              `,
              tags: ["data", "information", "දත්ත", "තොරතුරු"],
              activities: ["activity-data-vs-info-quiz"]
            },
            {
              id: "note-1-1-2",
              title: "දත්ත සැකසීමේ චක්‍රය",
              type: "html",
              content: `
                <p>දත්ත, තොරතුරු බවට පත්වන්නේ සැකසීමේ ක්‍රියාවලියක් හරහාය. මෙය <b>ආදානය → සැකසීම → ප්‍රතිදානය (Input → Process → Output)</b> යන මූලික ආකෘතිය මගින් පැහැදිලි කළ හැකිය.</p>
                <table class="w-full my-4 border">
                  <thead>
                    <tr class="bg-muted">
                      <th class="p-2 border">අදියර</th>
                      <th class="p-2 border">විස්තරය</th>
                      <th class="p-2 border">උදාහරණය: ශිෂ්‍යයකුගේ ලකුණු</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="p-2 border font-semibold">ආදානය (දත්ත)</td>
                      <td class="p-2 border">අමු දත්ත පද්ධතියට ඇතුළත් කිරීම.</td>
                      <td class="p-2 border">ශිෂ්‍යයාගේ නම: "සමන්", ලකුණු: 85, 72, 91</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">සැකසීම (ක්‍රියාවලිය)</td>
                      <td class="p-2 border">දත්ත සංවිධානය කිරීම, ගණනය කිරීම, වර්ග කිරීම.</td>
                      <td class="p-2 border">ලකුණුවල සාමාන්‍යය ගණනය කිරීම: (85+72+91)/3 = 82.67</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">ප්‍රතිදානය (තොරතුරු)</td>
                      <td class="p-2 border">අර්ථවත් ප්‍රතිඵලය ඉදිරිපත් කිරීම.</td>
                      <td class="p-2 border">"සමන්ගේ සාමාන්‍ය ලකුණු 82.67ක් වන අතර ඔහු විභාගය විශිෂ්ට ලෙස සමත් වී ඇත."</td>
                    </tr>
                  </tbody>
                </table>
              `,
              tags: ["data processing", "input", "output"],
              activities: ["activity-data-processing-animation"],
              relatedQuestions: ["pq-2024-p2-2a-i", "pq-2012-p2-4a"],
            },
            {
              id: "note-1-1-3",
              title: "දත්ත වර්ග",
              type: "html",
              content: `
                <h2>දත්ත වර්ග (Types of Data)</h2>
                <p>දත්ත ඒවායේ ස්වභාවය අනුව ප්‍රධාන කොටස් දෙකකට වර්ග කළ හැකිය.</p>
                <h3>ප්‍රමාණාත්මක දත්ත (Quantitative Data)</h3>
                <p>සංඛ්‍යාත්මකව නිරූපණය කළ හැකි සහ ගණිතමය ක්‍රියාවලීන්ට භාජනය කළ හැකි දත්ත වේ. මේවා මැනිය හැකි දේවල් හා සම්බන්ධ වේ.</p>
                <ul>
                    <li>විභාගයකදී ලබාගත් ලකුණු</li>
                    <li>පුද්ගලයෙකුගේ උස හෝ බර</li>
                    <li>කාමරයක උෂ්ණත්වය</li>
                    <li>භාණ්ඩයක මිල</li>
                </ul>
                <h3>ගුණාත්මක දත්ත (Qualitative Data)</h3>
                <p>සංඛ්‍යාත්මකව මැනිය නොහැකි, නමුත් ඒවායේ ගුණාංග හෝ ලක්ෂණ හඳුනාගත හැකි විස්තරාත්මක දත්ත වේ. මේවා නිරීක්ෂණ, විස්තර සහ මත පදනම් වේ.</p>
                <ul>
                    <li>සංවිධානයක යහගුණය (Integrity of an organization)</li>
                    <li>පුද්ගලයෙකුගේ හිසකෙස් වල වර්ණය (කළු, දුඹුරු)</li>
                    <li>යම් සේවාවක් පිළිබඳව පාරිභෝගිකයාගේ අදහස (හොඳයි, නරකයි)</li>
                </ul>
              `,
              tags: ["data types", "quantitative", "qualitative"],
              activities: ["activity-qual-vs-quan-quiz"],
            },
             {
              id: "note-1-1-4",
              title: "දත්ත ජීවන චක්‍රය",
              type: "html",
              content: `
                <h2>දත්ත ජීවන චක්‍රය (Data Life Cycle)</h2>
                <p>දත්ත, එහි නිර්මාණයේ සිට යල් පැන ගොස් ඉවත් කරන තෙක් ගමන් කරන අනුක්‍රමික අදියර සමූහය "දත්ත ජීවන චක්‍රය" ලෙස හැඳින්වේ. මෙම චක්‍රය අවබෝධ කර ගැනීමෙන්, දත්ත නිවැරදිව හා කාර්යක්ෂමව කළමනාකරණය කිරීමට ආයතනවලට හැකි වේ.</p>
                <ol class="space-y-4">
                    <li><b>දත්ත නිර්මාණය/එකතු කිරීම (Data Creation/Collection):</b>
                        <ul class="list-disc pl-6 mt-2">
                            <li>දත්ත ජනනය වන හෝ විවිධ මූලාශ්‍රවලින් (උදා: සමීක්ෂණ, සංවේදක, ගනුදෙනු පද්ධති) රැස්කරගනු ලබන මූලිකම අදියරයි.</li>
                            <li>මෙම අදියරේදී දත්තවල නිරවද්‍යතාව සහ අදාලත්වය සහතික කිරීම වැදගත් වේ.</li>
                        </ul>
                    </li>
                    <li><b>දත්ත කළමනාකරණය සහ භාවිතය (Data Management & Usage):</b>
                        <ul class="list-disc pl-6 mt-2">
                           <li><b>ගබඩා කිරීම (Storage):</b> දත්ත ආරක්ෂිතව සහ පහසුවෙන් ප්‍රවේශ විය හැකි ලෙස දත්ත සමුදායන් (databases) හෝ වෙනත් ගබඩා පද්ධතිවල තැන්පත් කිරීම.</li>
                           <li><b>සැකසීම (Processing):</b> දත්ත පිරිසිදු කිරීම, වර්ග කිරීම, ගණනය කිරීම් සිදු කිරීම සහ විශ්ලේෂණය කිරීම මගින් තොරතුරු බවට පත් කිරීම.</li>
                           <li><b>භාවිතය (Usage):</b> සැකසූ තොරතුරු වාර්තා සැකසීම, තීරණ ගැනීම සහ අනාවැකි පළ කිරීම වැනි කාර්යයන් සඳහා යොදා ගැනීම.</li>
                        </ul>
                    </li>
                    <li><b>ලේඛනාගාරගත කිරීම (Archiving):</b>
                         <ul class="list-disc pl-6 mt-2">
                            <li>නිතර භාවිතයට නොගන්නා නමුත්, අනාගත අවශ්‍යතා (උදා: නීතිමය හෝ විගණන) සඳහා තබාගත යුතු දත්ත, ප්‍රධාන පද්ධතියෙන් ඉවත් කර වෙනත් ස්ථානයක දිගුකාලීනව ගබඩා කිරීම.</li>
                         </ul>
                    </li>

                    <li><b>යල් පැනගිය දත්ත ඉවත් කිරීම (Removal/Destruction of Obsolete Data):</b>
                        <ul class="list-disc pl-6 mt-2">
                           <li>දත්ත තවදුරටත් අවශ්‍ය නොවන විට හෝ එහි ප්‍රයෝජනයක් නොමැති විට, ඒවා නැවත ලබාගත නොහැකි වන පරිදි ආරක්ෂිතව පද්ධතියෙන් ස්ථිරවම ඉවත් කිරීම.</li>
                           <li>මෙය දත්ත ආරක්ෂණ රෙගුලාසිවලට අනුකූලව සිදු කිරීම අත්‍යවශ්‍ය වේ.</li>
                        </ul>
                    </li>
                </ol>
              `,
              tags: ["data", "lifecycle", "දත්ත", "ජීවන චක්‍රය"],
              relatedQuestions: ["pq-2023-p2-2a"],
            },
            {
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
              `,
              tags: ["information", "value", "quality", "තොරතුරු", "ගුණාංග"],
              relatedQuestions: ["pq-2015-p1-35"],
              activities: ["activity-valuable-info-quiz"]
            },
            {
              id: "note-1-1-6",
              title: "මහා දත්ත (Big Data)",
              type: "html",
              content: `
                <h2>මහා දත්ත (Big Data)</h2>
                <p>මහා දත්ත යනු සාම්ප්‍රදායික දත්ත සැකසුම් මෘදුකාංග භාවිතයෙන් කළමනාකරණය කිරීමට, ගබඩා කිරීමට හෝ විශ්ලේෂණය කිරීමට අපහසු වන, අති විශාල සහ සංකීර්ණ දත්ත කට්ටල වේ. සමාජ මාධ්‍ය, අන්තර්ජාල සෙවුම්, සංවේදක (sensors) වැනි විවිධ මූලාශ්‍රවලින් ජනනය වන අධික දත්ත ප්‍රමාණය නිසා මහා දත්ත සංකල්පය බිහි වී ඇත.</p>
                <p>මෙම දත්ත විශ්ලේෂණය කිරීමෙන්, ව්‍යාපාරවලට පාරිභෝගික හැසිරීම් රටා හඳුනා ගැනීමට, සෞඛ්‍ය ක්ෂේත්‍රයට රෝග ව්‍යාප්තිය පිළිබඳ අනාවැකි කීමට, සහ විද්‍යාඥයින්ට නව සොයාගැනීම් කිරීමට අවස්ථාව ලැබේ.</p>
                <p>මහා දත්තවල ඇති විශාල පරිමාව (Volume), වේගය (Velocity) සහ විවිධත්වය (Variety) යන අභියෝග ජය ගැනීම සඳහා විශේෂිත තාක්ෂණයන් සහ මෘදුකාංග අවශ්‍ය වේ.</p>
                <p><b>උදාහරණ:</b></p>
                <ul>
                  <li><b>ෆේස්බුක් (Facebook):</b> පරිශීලකයින්ගේ ක්‍රියාකාරකම්, ඡායාරූප සහ අදහස් බිලියන ගණනක් විශ්ලේෂණය කර ඔවුන්ට ගැලපෙන දැන්වීම් සහ අන්තර්ගතයන් පෙන්වයි.</li>
                  <li><b>ඇමසන් (Amazon):</b> පාරිභෝගිකයින් මිලදී ගන්නා භාණ්ඩ සහ ඔවුන්ගේ සෙවුම් රටා විශ්ලේෂණය කර, ඔවුන් මිලදී ගැනීමට කැමති විය හැකි වෙනත් භාණ්ඩ නිර්දේශ කරයි.</li>
                </ul>
              `,
              tags: ["data", "big data", "මහා දත්ත"],
            },
          ],
        },
        {
          id: "sub-topic-1-2",
          title: "Data Processing",
          notes: [
            {
              id: "note-1-2-1",
              title: "Data Processing Steps",
              type: "html",
              content: "<h2>Data Processing Steps</h2><p>Gathering, validation, processing, output, and storage. Also known as the Input-Process-Output cycle.</p>",
              tags: ["data processing", "steps"]
            },
            {
              id: "note-1-2-2",
              title: "Data Gathering Methods",
              type: "html",
              content: "<h2>Data Gathering Methods</h2><p>Manual, semi-automated, and automated methods.</p>",
              tags: ["data processing", "gathering"],
            },
            {
              id: "note-1-2-3",
              title: "Data Gathering Devices",
              type: "html",
              content: "<h2>Data Gathering Devices (Tools)</h2><p>OMR, OCR, MICR, card/strip readers, light-pen, magnetic stripe reader, sensors, and loggers.</p>",
              tags: ["data processing", "devices"],
              relatedQuestions: ["pq-2018-p1-39"],
            },
            {
              id: "note-1-2-4",
              title: "Data Validation Methods",
              type: "html",
              content: "<h2>Data Validation Methods</h2><p>Type check, presence check, range check.</p>",
              tags: ["data processing", "validation"],
               relatedQuestions: ["pq-2023-p1-2"],
            },
             {
              id: "note-1-2-5",
              title: "Data Input Modes",
              type: "html",
              content: "<h2>Data Input Modes</h2><p>Direct and remote; online and offline.</p>",
              tags: ["data processing", "input modes"],
            },
            {
              id: "note-1-2-6",
              title: "Data Processing Methods",
              type: "html",
              content: "<h2>Data Processing Methods</h2><p>Batch and real-time processing.</p>",
              tags: ["data processing", "methods"],
            },
          ],
        },
        {
          id: "sub-topic-1-3",
          title: "ICT Components and Roles",
          notes: [
            {
              id: "note-1-3-1",
              title: "Hardware and Software",
              type: "html",
              content: "<h2>Hardware and Software Components</h2><p>Definition and classification of hardware and software components.</p>",
              tags: ["ict", "hardware", "software"],
            },
            {
              id: "note-1-3-2",
              title: "Proprietary vs. Open Source",
              type: "html",
              content: "<h2>Proprietary vs. Open Source Software</h2><p>Advantages and disadvantages of each.</p>",
              tags: ["software", "proprietary", "open source"],
            },
            {
              id: "note-1-3-3",
              title: "Role of Human Operators",
              type: "html",
              content: "<h2>Role of Human Operators</h2><p>The human activities within ICT systems.</p>",
              tags: ["ict", "human role"],
            },
          ]
        },
        {
            id: "sub-topic-1-4",
            title: "Societal Impact of ICT",
            notes: [
                {
                    id: "note-1-4-1",
                    title: "Negative Impacts of ICT",
                    type: "html",
                    content: "<h2>Negative Impacts of ICT</h2><p>Includes issues like increased energy consumption leading to global warming, and data privacy violations.</p>",
                    tags: ["ict", "society", "impact"],
                    relatedQuestions: ["pq-2024-p2-2d", "pq-2024-p2-2e"],
                },
                 {
                    id: "note-1-4-2",
                    title: "Digital Divide",
                    type: "html",
                    content: "<h2>Digital Divide</h2><p>The gap between demographics and regions that have access to modern information and communications technology and those that don't or have restricted access.</p>",
                    tags: ["ict", "society", "digital divide"],
                    relatedQuestions: ["pq-2023-p2-2d-i"],
                }
            ]
        }
      ]
    },
    {
      id: "topic-2",
      title: "Introduction to Computer",
      notes: [
        {
          id: "note-2-1",
          title: "History of Computers",
          type: "markdown",
          content: "### First Generation\nThe first generation of computers used vacuum tubes. The stored program concept was first proposed by Von Neumann.",
          tags: ["history", "computers"],
          relatedQuestions: ["pq-2017-p1-1"],
        },
        {
          id: "note-2-2",
          title: "Computer Memory",
          type: "html",
          content: "<h2>Computer Memory Hierarchy</h2><p>The speed of access to data depends on where it is stored. The general order from fastest to slowest is: Registers > Cache Memory > Main Memory (RAM) > Secondary Storage (Hard Disk, SSD).</p><p><b>Volatile memory</b> is computer storage that only maintains its data while the device is powered. Examples include Registers, Cache, and RAM. <b>Non-volatile memory</b> retains data even when power is off, like ROM and hard disks.</p>",
          tags: ["memory", "hardware", "volatile"],
          relatedQuestions: ["pq-2020-p1-1", "pq-2020-p1-2", "pq-2018-p1-12", "pq-2018-p1-13"],
        }
      ],
    },
    {
      id: "topic-3",
      title: "Data Representation",
      notes: [
        {
          id: "note-3-1",
          title: "Binary and Hexadecimal",
          type: "markdown",
          content: `
# Number Systems

Understanding different number systems is fundamental in ICT.

## Binary (Base-2)
Binary uses only two digits: 0 and 1. Each digit is called a bit.

Example: The binary number 1011 is equivalent to:
(1 * 2^3) + (0 * 2^2) + (1 * 2^1) + (1 * 2^0) = 8 + 0 + 2 + 1 = 11 in decimal.

## Hexadecimal (Base-16)
Hexadecimal uses 16 symbols: 0-9 and A-F.
- A = 10
- B = 11
- C = 12
- D = 13
- E = 14
- F = 15

It's often used as a more human-friendly representation of binary-coded values. One hexadecimal digit can represent a four-digit binary number (a nibble).

Example: The hexadecimal number 2B is equivalent to:
(2 * 16^1) + (11 * 16^0) = 32 + 11 = 43 in decimal.
          `,
          tags: ["number systems", "binary", "hexadecimal"],
        },
      ],
    },
    {
      id: "topic-4",
      title: "Fundamentals of Digital Circuits",
      notes: [
         {
          id: "note-4-1",
          title: "Logic Gates",
          type: "html",
          content: "<h2>Basic Logic Gates</h2><ul><li>AND</li><li>OR</li><li>NOT</li></ul>",
          tags: ["digital circuits", "logic gates"],
        },
      ]
    },
    {
      id: "topic-5",
      title: "Computer Operating Systems",
      notes: [
        {
          id: "note-5-1",
          title: "What is an OS?",
          type: "markdown",
          content: "An operating system (OS) is system software that manages computer hardware and software resources and provides common services for computer programs.",
          tags: ["os", "basics"],
        },
      ]
    },
    {
      id: "topic-6",
      title: "Data Communication and Networking",
       notes: [
        {
          id: "note-6-1",
          title: "OSI Model Explained",
          type: "html",
          content: `
            <h2>The 7 Layers of the OSI Model</h2>
            <p>The Open Systems Interconnection (OSI) model is a conceptual framework used to describe the functions of a networking system. The OSI model characterizes computing functions into a universal set of rules and requirements in order to support interoperability between different products and software. </p>
            <ol>
              <li><b>Physical Layer:</b> Responsible for the physical connection between devices.</li>
              <li><b>Data Link Layer:</b> Responsible for reliable node-to-node data transfer. For error detection, a parity bit can be added to a binary string.</li>
              <li><b>Network Layer:</b> Responsible for routing packets.</li>
              <li><b>Transport Layer:</b> Provides reliable message delivery from process to process.</li>
              <li><b>Session Layer:</b> Establishes, manages, and terminates connections between applications.</li>
              <li><b>Presentation Layer:</b> Translates data between a networking service and an application.</li>
              <li><b>Application Layer:</b> Human-computer interaction layer, where applications can access the network services.</li>
            </ol>
          `,
          tags: ["osi model", "networking", "layers"],
          diagram: "osi-model-diagram",
          relatedQuestions: ["pq-2019-p2-3b-v"],
        },
      ]
    },
    { id: "topic-7", title: "Systems Analysis and Design", notes: [] },
    { id: "topic-8", title: "Database Management", notes: [] },
    { id: "topic-9", title: "Programming", notes: [] },
    { id: "topic-10", title: "Web Development", notes: [] },
    { id: "topic-11", title: "Internet of Things (IOT)", notes: [] },
    { id: "topic-12", title: "ICT in Business", notes: [] },
    { id: "topic-13", title: "New Trends and Future Directions of ICT", notes: [] },
  ];
