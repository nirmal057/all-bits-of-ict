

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
          title: "දත්ත සහ තොරතුරු කළමනාකරණයට තාක්ෂණයේ අවශ්‍යතාව",
          notes: [
             {
              id: "note-1-2-1",
              title: "අත්හතුරු දත්ත සැකසීමේ දුර්වලතා",
              type: "html",
              content: `
                <h2>අත්හතුරු දත්ත සැකසුම් ක්‍රමවේදවල දුර්වලතා</h2>
                <p>තාක්ෂණය පැමිණීමට පෙර භාවිත කළ අත්හතුරු (manual) ක්‍රමවල පැවති ප්‍රධාන ගැටලු කිහිපයකි. මෙම දුර්වලතා නිසා දත්ත සහ තොරතුරු කාර්යක්ෂමව කළමනාකරණය කිරීමට තාක්ෂණය අත්‍යවශ්‍ය මෙවලමක් බවට පත්ව ඇත.</p>
                <ul>
                  <li><b>කාලය ගතවීම සහ ප්‍රමාද දෝෂ:</b> විශාල දත්ත ප්‍රමාණයක් අතින් ඇතුළත් කිරීමට, ගණනය කිරීමට සහ වාර්තා සැකසීමට අධික කාලයක් ගත විය. <i>උදාහරණයක් ලෙස, පාසලක සියලුම සිසුන්ගේ ලකුණු අතින් එකතු කර සාමාන්‍යය ගණනය කිරීම දින ගණනාවක් ගතවන ක්‍රියාවලියකි.</i></li>
                  <li><b>මිනිස් අතපසුවීම් (Human Errors):</b> මිනිසුන් අතින් වැරදි සිදුවීම සාමාන්‍ය දෙයකි. දත්ත ඇතුළත් කිරීමේදී අංකයක් මඟහැරීම, වැරදියට ලිවීම වැනි දෝෂ නිසා අවසාන තොරතුරුවල නිරවද්‍යතාව සම්පූර්ණයෙන්ම නැති වී යයි.</li>
                  <li><b>දත්ත අනනුකූලතාව සහ අනුපිටපත් වීම (Data Inconsistency and Redundancy):</b> එකම තොරතුර විවිධ ලිපිගොනු වල, විවිධ ආකාරයට සටහන්ව තිබිය හැක. <i>උදාහරණය: ශිෂ්‍යයකුගේ ලිපිනය එක් ලිපිගොනුවක "නො. 25, ප්‍රධාන පාර, ගාල්ල" ලෙසත්, තවත් ලිපිගොනුවක "25, Main St, Galle" ලෙසත් තිබීම අනනුකූලතාවකි. එකම දත්තය ස්ථාන කිහිපයකම ගබඩා කිරීම අනුපිටපත් වීමකි.</i></li>
                  <li><b>අඩු කාර්යක්ෂම සේවාවක්:</b> තොරතුරු ලබා ගැනීමට වැඩි කාලයක් ගතවන විට පාරිභෝගිකයින්ට හෝ සේවාලාභීන්ට ලබාදෙන සේවාවේ ගුණාත්මකභාවය අඩු වේ. <i>බැංකුවක ගිණුම් ශේෂය දැනගැනීමට පැය ගණනක් බලා සිටීමට සිදුවීම මීට උදාහරණයකි.</i></li>
                  <li><b>ආරක්ෂාව පිළිබඳ ගැටලු:</b> ලිපිගොනු සහ කඩදාසි වලට භෞතික හානි (ගිනි ගැනීම්, ජල ගැලීම්) සිදුවිය හැකි අතර, ඒවා අනවසර පුද්ගලයන් අතට පත්වීමේ අවදානමද වැඩිය.</li>
                </ul>
              `,
              tags: ["manual processing", "human error", "data management"]
            },
            {
              id: "note-1-2-2",
              title: "එදිනෙදා ජීවිතයේ තොරතුරුවල බලපෑම",
              type: "html",
              content: `
                <h2>එදිනෙදා ජීවිතයේ තොරතුරුවල තීරණාත්මක බලපෑම</h2>
                <p>නිවැරදි, කාලීන සහ අදාළ තොරතුරු අපගේ ජීවිතයේ සෑම අංශයකටම බලපෑම් කරයි.</p>
                <ul>
                    <li><b>තීරණ ගැනීම (Decision Making):</b> අප ගන්නා කුඩාම තීරණයේ සිට විශාලම තීරණය දක්වා තොරතුරු මත රඳා පවතී. <i>උදාහරණය: ගමනක් යාමට පෙර, Google Maps වැනි යෙදවුමක් හරහා මාර්ග තදබදය පිළිබඳ තොරතුරු ලබාගෙන කෙටිම සහ වේගවත්ම මාර්ගය තෝරා ගැනීම.</i></li>
                    <li><b>ප්‍රතිපත්ති සකස් කිරීම (Policy Formulation):</b> රජයන් සහ ආයතන, ජන සංගණන, ආර්ථික දත්ත වැනි තොරතුරු විශ්ලේෂණය කර රටට හෝ ආයතනයට ගැලපෙන ප්‍රතිපත්ති සහ නීති සකස් කරයි.</li>
                    <li><b>අනාගතය පුරෝකථනය (Prediction):</b> වර්තමාන සහ අතීත දත්ත විශ්ලේෂණය කර අනාගතයේ සිදුවිය හැකි දේ පිළිබඳව අනාවැකි පළ කළ හැක. <i>උදාහරණය: කාලගුණ විද්‍යා දෙපාර්තමේන්තුව, චන්ද්‍රිකා මගින් ලබාගන්නා දත්ත විශ්ලේෂණය කර ඉදිරි දින කිහිපය සඳහා කාලගුණ අනාවැකි පළ කිරීම.</i></li>
                    <li><b>සැලසුම් කිරීම, සම්බන්ධීකරණය සහ අධීක්ෂණය:</b> ව්‍යාපෘතියක් හෝ කාර්යයක් සාර්ථකව නිම කිරීමට අවශ්‍ය සම්පත්, කාලය සහ මිනිස් ශ්‍රමය සැලසුම් කිරීමට සහ එහි ප්‍රගතිය නිරීක්ෂණය කිරීමට තොරතුරු අත්‍යවශ්‍ය වේ.</li>
                </ul>
              `,
              tags: ["decision making", "prediction", "policy"],
            },
            {
              id: "note-1-2-3",
              title: "තොරතුරු තාක්ෂණ යුගයේ විප්ලවය",
              type: "html",
              content: `
                <h2>තොරතුරු හා සන්නිවේදන තාක්ෂණ (ICT) යුගයේ විප්ලවීය වෙනස</h2>
                <p>අත්හතුරු ක්‍රමයේ අඩුපාඩු මඟහරවා ගනිමින්, තොරතුරු කළමනාකරණය සඳහා තාක්ෂණය බලවත් විසඳුම් රැසක් හඳුන්වා දී ඇත.</p>
                <h3>පරිගණක ජාල සහ අන්තර්ජාලය</h3>
                <p><b>පරිගණක ජාල:</b> පරිගණක දෙකක් හෝ වැඩි ගණනක් සම්පත් (දත්ත, මුද්‍රණ යන්ත්‍ර) හුවමාරු කරගැනීම සඳහා එකිනෙක සම්බන්ධ කිරීමයි.</p>
                <p><b>අන්තර්ජාලය (The Internet):</b> මෙය "ජාලයන්ගේ ජාලය" (Network of Networks) ලෙස හැඳින්වේ. ලොව පුරා විසිරී ඇති කුඩා සහ විශාල පරිගණක ජාල මිලියන ගණනක් එකිනෙකට සම්බන්ධ කිරීමෙන් සෑදුනු මහා ගෝලීය ජාලයයි.</p>
                <div class="p-4 my-4 bg-muted/50 border-l-4 border-primary">
                    <h4 class="font-bold">Did you know?</h4>
                    <p>අන්තර්ජාලයේ මූලාරම්භය 1960 දශකයේදී ඇමරිකානු ආරක්ෂක දෙපාර්තමේන්තුව විසින් නිර්මාණය කළ <b>ARPANET</b> නම් ව්‍යාපෘතියයි. එහි මූලික අරමුණ වූයේ න්‍යෂ්ටික ප්‍රහාරයක් වැනි මහා විනාශයකදී පවා සන්නිවේදන ජාලය නොනැසී පවත්වා ගැනීමයි.</p>
                </div>
                <h3>ලෝක ව්‍යාප්ත වියමන (World Wide Web - WWW)</h3>
                <p>බොහෝ දෙනෙක් අන්තර්ජාලය සහ WWW යනු එකක් ලෙස වරදවා වටහා ගනී. <b>වෙනස:</b> අන්තර්ජාලය යනු මහා මාර්ග පද්ධතිය වැනි යටිතල පහසුකමයි. WWW යනු එම මාර්ග පද්ධතිය මත ගමන් කරන වෙබ් පිටු, පින්තූර, වීඩියෝ වැනි තොරතුරු සමූහයයි.</p>
                 <div class="p-4 my-4 bg-muted/50 border-l-4 border-primary">
                    <h4 class="font-bold">From History</h4>
                    <p>1991 දී <b>ටิม බර්නර්ස්-ලී (Tim Berners-Lee)</b> විසින් WWW නිර්මාණය කරන ලදී. ඔහු විසින් හඳුන්වාදුන් URL (වෙබ් ලිපිනය), HTTP (දත්ත හුවමාරු නියමාවලිය) සහ HTML (වෙබ් පිටු නිර්මාණය කරන භාෂාව) යන තාක්ෂණයන් අදටත් වෙබ් අඩවි ක්‍රියාත්මක වීමේ පදනමයි.</p>
                </div>
                <h3>ජංගම සන්නිවේදනය සහ පරිගණනය</h3>
                <p><b>ජංගම සන්නිවේදනය:</b> භෞතික රැහැන් සම්බන්ධතාවයකින් තොරව, දුරස්ථව තොරතුරු හුවමාරු කරගැනීමයි. මුල් කාලයේදී එක් අවස්ථාවක දෙදෙනෙකුට පමණක් කතා කළ හැකි වූ අතර, අද වන විට TDMA, CDMA වැනි තාක්ෂණයන් නිසා දහස් ගණනකට එකවර සන්නිවේදනය කළ හැක.</p>
                <p><b>ජංගම පරිගණනය (Mobile Computing):</b> ගමන් කරමින් සිටින අතරතුර, රැහැන් රහිතව දත්ත සම්ප්‍රේෂණය කරමින් පරිගණක උපාංග (ස්මාර්ට් ෆෝන්, ටැබ්ලට්, ලැප්ටොප්) භාවිත කිරීමයි. මෙය අපට ඕනෑම තැනක සිට වැඩ කිරීමට, ඉගෙනීමට සහ විනෝදාස්වාදය ලැබීමට ඉඩ සලසා ඇත.</p>
                <h3>වලාකුළු පරිගණනය (Cloud Computing)</h3>
                <p>මෙය අන්තර්ජාලය හරහා පරිගණක සම්පත් (ගබඩා ඉඩ, දත්ත සමුදායන්, මෘදුකාංග) සේවාවක් ලෙස ලබා දීමයි. අපගේ පරිගණකයේ දත්ත ගබඩා කරනවා වෙනුවට, අන්තර්ජාලය හරහා දුරස්ථ සේවාදායකයක (Server) එම දත්ත ගබඩා කිරීම මීට සරලම උදාහරණයකි.</p>
                 <div class="p-4 my-4 bg-muted/50 border-l-4 border-primary">
                    <h4 class="font-bold">Why "Cloud"?</h4>
                    <p>The remote servers are not physically known to the user, and they can be accessed from anywhere via the internet, so it is symbolically called a "cloud".</p>
                </div>
                <p><b>ප්‍රධාන සේවා ආකෘති තුන:</b></p>
                <ul>
                    <li><b>යටිතල පහසුකම් සේවාවක් ලෙස (IaaS - Infrastructure as a Service):</b> සේවාදායක, ජාලකරණ උපාංග වැනි මූලික පරිගණක යටිතල පහසුකම් කුලියට දීම. <i>(උදා: Amazon Web Services, Microsoft Azure)</i></li>
                    <li><b>වේදිකාවක් සේවාවක් ලෙස (PaaS - Platform as a Service):</b> මෘදුකාංග නිර්මාණකරුවන්ට ඔවුන්ගේ යෙදවුම් (Applications) නිර්මාණය කිරීමට සහ ක්‍රියාත්මක කිරීමට අවශ්‍ය මෙවලම් සහ පරිසරය ලබා දීම. <i>(උදා: Google App Engine, Heroku)</i></li>
                    <li><b>මෘදුකාංග සේවාවක් ලෙස (SaaS - Software as a Service):</b> පරිශීලකයින්ට අන්තර්ජාලය හරහා මෘදුකාංග භාවිත කිරීමට ඉඩ දීම. අප කිසිදු මෘදුකාංගයක් අපගේ පරිගණකයේ ස්ථාපනය කළ යුතු නැත. <i>(උදා: Gmail, Google Drive, Microsoft Office 365, Netflix)</i></li>
                </ul>
              `,
              tags: ["internet", "www", "mobile computing", "cloud computing"],
              activities: ["activity-cloud-service-sorter", "activity-www-deconstructed"]
            },
            {
              id: "note-1-2-4",
              title: "විවිධ ක්ෂේත්‍රවල ICT භාවිතය",
              type: "html",
              content: `
                <h2>විවිධ ක්ෂේත්‍රයන්හි තොරතුරු තාක්ෂණයේ භාවිතය</h2>
                <p>තොරතුරු තාක්ෂණය අද වන විට සෑම ක්ෂේත්‍රයක්ම පාහේ විප්ලවීය වෙනසකට ලක් කර ඇත.</p>
                <ul>
                  <li><b>අධ්‍යාපනය:</b> මාර්ගගත ඉගෙනුම් පද්ධති (LMS), ඩිජිටල් පුස්තකාල, අධ්‍යාපනික වීඩියෝ සහ සිමියුලේෂන්.</li>
                  <li><b>සෞඛ්‍ය:</b> රෝගීන්ගේ තොරතුරු ඇතුළත් ඉලෙක්ට්‍රොනික සෞඛ්‍ය වාර්තා (EHR), දුරස්ථ වෛද්‍ය සේවා (Telemedicine), රෝග නිර්ණයට සහාය වන පද්ධති.</li>
                  <li><b>ව්‍යාපාර:</b> විද්‍යුත් වාණිජ්‍යය (E-commerce), මාර්ගගත බැංකුකරණය, සැපයුම් දාම කළමනාකරණය (Supply Chain Management).</li>
                  <li><b>විනෝදාස්වාදය:</b> මාර්ගගත ක්‍රීඩා (Online Gaming), වීඩියෝ සහ සංගීත ප්‍රවාහ සේවා (Streaming Services like Netflix, Spotify).</li>
                  <li><b>ආරක්ෂාව:</b> CCTV කැමරා පද්ධති, ස්වයංක්‍රීය අනතුරු ඇඟවීමේ පද්ධති, අයහපත් කාලගුණික තත්ත්ව පිළිබඳ අනතුරු ඇඟවීම්.</li>
                </ul>
              `,
              tags: ["ict applications", "education", "health", "business"],
              relatedQuestions: ["pq-2023-p1-2"]
            },
            {
              id: "note-1-2-5",
              title: "Ergonomics: පරිගණක භාවිතයේ සෞඛ්‍ය ගැටලු",
              type: "html",
              content: `
                <h2>මිනිස් ක්‍රියාකරුවාට අදාළ ආරක්ෂණ ගැටලු (Ergonomics)</h2>
                <p>Ergonomics යනු කාර්යක්ෂමතාව සහ ආරක්ෂාව උපරිම වන පරිදි වැඩ පරිසරය සැලසුම් කිරීමයි. පරිගණකය දීර්ඝ කාලයක් තිස්සේ වැරදි ඉරියව්වෙන් භාවිත කිරීමේදී ඇතිවිය හැකි සෞඛ්‍ය ගැටලු සහ ඒවා වළක්වා ගන්නා ආකාරය පිළිබඳව දැනුවත් වීම වැදගත් වේ.</p>
                <h3>පොදු සෞඛ්‍ය ගැටලු</h3>
                <ul>
                  <li><b>ඇස් වලට ඇතිවන වෙහෙස (Eye Strain):</b> තිරය දෙස එක දිගට බලා සිටීම නිසා ඇස් වියළීම, රතුවීම සහ හිසරදය ඇතිවිය හැක.
                    <br><b>විසඳුම:</b> "20-20-20" රීතිය අනුගමනය කරන්න. එනම්, සෑම මිනිත්තු 20 කට වරක්ම, අඩි 20ක් දුරින් ඇති යමක් දෙස තත්පර 20ක් බලා සිටින්න.</li>
                  <li><b>පුනරාවර්තන වික්‍රියා ආබාධ (Repetitive Strain Injury - RSI):</b> යතුරුලියනය කිරීම, මූසිකය භාවිත කිරීම වැනි එකම ක්‍රියාව නැවත නැවත කිරීම නිසා මැණික් කටුව, ඇඟිලි සහ උරහිස් වල වේදනාවන් ඇතිවීම.
                    <br><b>විසඳුම:</b> නිවැරදි ඉරියව්වෙන් වාඩි වීම, Ergonomic ලෙස නිර්මාණය කළ යතුරුපුවරු සහ මූසික භාවිත කිරීම, නිතර විවේක ගැනීම.</li>
                  <li><b>කොන්දේ සහ බෙල්ලේ වේදනාව:</b> වැරදි ඉරියව්වෙන් වාඩි වී සිටීම නිසා කොඳු ඇට පෙළට සහ බෙල්ලට අනවශ්‍ය පීඩනයක් ඇති වේ.
                    <br><b>විසඳුම:</b> පරිගණක තිරය ඇස් මට්ටමට සමාන වන සේ තබා ගැනීම, කොන්දට හොඳ ආධාරකයක් ඇති පුටුවක් භාවිත කිරීම.</li>
                </ul>
              `,
              tags: ["ergonomics", "health", "rsi", "eye strain"],
              activities: ["activity-ergonomics-quiz"]
            },
          ],
        },
        {
          id: "sub-topic-1-3",
          title: "පරිගණක පද්ධතියේ මූලික සංරචක",
          notes: [
            {
              id: "note-1-3-1",
              title: "දෘඪාංග (Hardware)",
              type: "html",
              content: `
                <h2>දෘඪාංග (Hardware)</h2>
                <p>පරිගණක පද්ධතියක ඇති, භෞතිකව ස්පර්ශ කළ හැකි සහ ඇසට පෙනෙන සියලුම උපාංග සහ කොටස් දෘඪාංග ලෙස හැඳින්වේ. මේවා විද්‍යුත්, ඉලෙක්ට්‍රොනික සහ යාන්ත්‍රික කොටස් වලින් සමන්විත වේ.</p>
                
                <h3>දෘඪාංග වර්ගීකරණය (ක්‍රියාකාරීත්වය අනුව)</h3>

                <h4>1. ආදාන උපාංග (Input Devices)</h4>
                <p>පරිගණකය වෙත දත්ත සහ උපදෙස් ඇතුළත් කිරීමට භාවිතා කරන උපාංග වේ.</p>
                <ul>
                  <li><b>යතුරුපුවරුව (Keyboard):</b> අක්ෂර, අංක සහ සංකේත ඇතුළත් කිරීමට භාවිතා කරන ප්‍රධානතම උපාංගයයි.</li>
                  <li><b>දැක්වීමේ උපාංග (Pointing Devices):</b>
                    <ul>
                      <li><b>මූසිකය (Mouse):</b> තිරය මත කර්සරය පාලනය කිරීමට භාවිතා කරයි.</li>
                      <li><b>ස්පර්ශ පෑඩය (Touchpad):</b> ලැප්ටොප් පරිගණක වල මූසිකය වෙනුවට භාවිතා වේ.</li>
                      <li><b>ස්පර්ශ තිරය (Touchscreen):</b> ඇඟිල්ලේ ස්පර්ශයෙන් කෙළින්ම ආදානයන් ලබා දිය හැක.</li>
                    </ul>
                  </li>
                  <li><b>සුපිරික්සනය (Scanner):</b> කඩදාසියක ඇති ඡායාරූප හෝ ලේඛන ඩිජිටල් දත්ත බවට පරිවර්තනය කරයි.</li>
                  <li><b>මයික්‍රොෆෝනය (Microphone):</b> ශබ්දය ඩිජිටල් දත්ත ලෙස පරිගණකයට ඇතුළත් කරයි.</li>
                  <li><b>විශේෂිත ආදාන උපාංග:</b> MICR (Magnetic Ink Character Reader), OCR (Optical Character Reader), BCR (Barcode Reader).</li>
                </ul>

                <h4>2. සැකසුම් උපාංග (Processing Devices)</h4>
                <p>පරිගණකයේ "මොළය" ලෙස ක්‍රියා කරන අතර, ආදානය කරන ලද දත්ත සකසා තොරතුරු බවට පත් කිරීමේ කාර්යය සිදු කරයි.</p>
                <ul>
                  <li><b>මධ්‍ය සැකසුම් ඒකකය (CPU - Central Processing Unit):</b> පරිගණකයේ සියලුම ගණිතමය සහ තර්කමය ක්‍රියාවන් සිදු කරන, සහ අනෙකුත් සියලුම කොටස් පාලනය කරන ප්‍රධානතම උපාංගයයි.</li>
                  <li><b>චිත්‍රක සැකසුම් ඒකකය (GPU - Graphics Processing Unit):</b> සංකීර්ණ රූප, වීඩියෝ සහ සජීවීකරණ නිර්මාණය කිරීමේ ක්‍රියාවලිය වේගවත් කිරීමට විශේෂයෙන්ම නිර්මාණය කර ඇත.</li>
                </ul>

                <h4>3. ගබඩා උපාංග (Storage Devices)</h4>
                <p>දත්ත සහ උපදෙස් තාවකාලිකව හෝ ස්ථිරව ගබඩා කර තබා ගැනීමට භාවිතා කරයි.</p>
                <table class="w-full my-4 border">
                  <thead>
                    <tr class="bg-muted">
                      <th class="p-2 border">මතක වර්ගය</th>
                      <th class="p-2 border">ලක්ෂණ</th>
                      <th class="p-2 border">උදාහරණ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="p-2 border font-semibold">ප්‍රාථමික මතකය (Primary)</td>
                      <td class="p-2 border">- CPU මගින් සෘජුවම ප්‍රවේශ වේ.<br>- ඉතා වේගවත්ය.<br>- විදුලිය විසන්ධි වූ විට දත්ත මැකී යයි (Volatile).<br>- පරිගණකය ක්‍රියාත්මක වන විට අවශ්‍ය දත්ත ගබඩා කරයි.</td>
                      <td class="p-2 border">RAM (Random Access Memory), කාරක මතකය (Cache)</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">ද්විතීයික මතකය (Secondary)</td>
                      <td class="p-2 border">- දත්ත ස්ථිරව ගබඩා කරයි.<br>- විදුලිය විසන්ධි වූ විට දත්ත නොමැකේ (Non-volatile).<br>- ප්‍රාථමික මතකයට වඩා වේගය අඩුය.<br>- විශාල දත්ත ප්‍රමාණයක් ගබඩා කළ හැක.</td>
                      <td class="p-2 border">දෘඪ තැටි (HDD), SSD (Solid State Drive), USB Flash Drives, CD/DVD</td>
                    </tr>
                  </tbody>
                </table>

                <h4>4. ප්‍රතිදාන උපාංග (Output Devices)</h4>
                <p>සැකසූ තොරතුරු පරිශීලකයාට ලබා දීමට භාවිතා කරන උපාංග වේ.</p>
                <ul>
                  <li><b>මොනිටරය (Monitor/VDU):</b> තොරතුරු දෘශ්‍යමය වශයෙන් පෙන්වන ප්‍රධාන ප්‍රතිදාන උපාංගයයි.</li>
                  <li><b>මුද්‍රණ යන්ත්‍රය (Printer):</b> ඩිජිටල් තොරතුරු කඩදාසියක් මත මුද්‍රණය කරයි.</li>
                  <li><b>ස්පීකර් (Speakers):</b> ඩිජිටල් ශබ්ද දත්ත, ශ්‍රවණය කළ හැකි ශබ්ද බවට පත් කරයි.</li>
                  <li><b>බහුමාධ්‍ය ප්‍රක්ෂේපකය (Multimedia Projector):</b> පරිගණක තිරයේ ඇති රූපය විශාල කර තිරයක් මතට ප්‍රක්ෂේපණය කරයි.</li>
                </ul>
                
                <h4>5. සන්නිවේදන උපාංග (Communication Devices)</h4>
                <p>පරිගණකයක් වෙනත් පරිගणක හෝ ජාල සමඟ සම්බන්ධ කිරීමට භාවිතා කරයි.</p>
                <ul>
                    <li><b>ජාල අතුරුමුහුණත් පත (NIC - Network Interface Card)</b></li>
                    <li><b>රවුටරය (Router)</b></li>
                    <li><b>ස්විචය (Switch)</b></li>
                </ul>

                <h4>මවු පුවරුව (Motherboard)</h4>
                <p>පරිගණකයේ ඇති ඉහත සඳහන් සියලුම දෘඪාංග සංරචක එකිනෙකට සම්බන්ධ කරන ප්‍රධාන පරිපථ පුවරුවයි. එය පරිගණකයේ "කොඳු නාරටිය" ලෙස ක්‍රියා කරයි.</p>
              `,
              tags: ["ict", "hardware", "input", "output", "processing", "storage"],
              activities: ["activity-hardware-software-sorter"]
            },
            {
              id: "note-1-3-2",
              title: "මෘදුකාංග (Software)",
              type: "html",
              content: `
                <h2>මෘදුකාංග (Software)</h2>
                <p>දෘඪාංග වලට කුමක් කළ යුතුද සහ එය කරන්නේ කෙසේද යන්න පවසන උපදෙස් මාලාවක් හෝ වැඩසටහන් සමූහයකි. මෙය ස්පර්ශ කළ නොහැකි, අභෞතික කොටසකි.</p>
                
                <h3>මෘදුකාංග වර්ගීකරණය</h3>

                <h4>1. පද්ධති මෘදුකාංග (System Software)</h4>
                <p>පරිගණක දෘඪාංග කළමනාකරණය කරන සහ යෙදුම් මෘදුකාංග ක්‍රියාත්මක වීමට අවශ්‍ය වේදිකාව සපයන මෘදුකාංග වේ.</p>
                <ul>
                  <li><b>මෙහෙයුම් පද්ධති (Operating Systems - OS):</b> පරිගණකයේ සියලුම මූලික ක්‍රියාවන් (මතක කළමනාකරණය, ගොනු කළමනාකරණය, ආදාන/ප්‍රතිදාන පාලනය) සිදු කරන ප්‍රධානතම මෘදුකාංගයයි. (උදා: Windows, macOS, Linux, Android)</li>
                  <li><b>උපයෝගීතා මෘදුකාංග (Utility Software):</b> පරිගණකය නඩත්තු කිරීමට, විශ්ලේෂණය කිරීමට සහ ප්‍රශස්ත කිරීමට උදව් වන මෘදුකාංග වේ. (උදා: ප්‍රති-වයිරස වැඩසටහන්, Device Drivers, Disk Cleanup)</li>
                  <li><b>භාෂා පරිවර්තක (Language Translators):</b> ක්‍රමලේඛන භාෂාවකින් ලියන ලද කේත, පරිගණකයට තේරුම් ගත හැකි යන්ත්‍ර භාෂාවට පරිවර්තනය කරයි. (උදා: Compiler, Interpreter)</li>
                </ul>

                <h4>2. යෙදුම් මෘදුකාංග (Application Software)</h4>
                <p>පරිශීලකයාගේ නිශ්චිත කාර්යයක් ඉටු කර ගැනීම සඳහා නිර්මාණය කර ඇති මෘදුකාංග වේ.</p>
                <ul>
                  <li><b>වදන් සැකසුම් (Word Processing):</b> Microsoft Word, Google Docs</li>
                  <li><b>පැතුරුම්පත් (Spreadsheets):</b> Microsoft Excel, Google Sheets</li>
                  <li><b>වෙබ් ගවේශක (Web Browsers):</b> Google Chrome, Mozilla Firefox</li>
                  <li><b>චිත්‍රක සහ සැලසුම් (Graphics and Design):</b> Adobe Photoshop, GIMP</li>
                  <li><b>වෙනත්:</b> ක්‍රීඩා (Games), විද්‍යුත් තැපැල් සේවාලාභීන් (Email Clients) යනාදිය.</li>
                </ul>
              `,
              tags: ["software", "system software", "application software"],
              activities: ["activity-hardware-software-sorter"]
            },
            {
              id: "note-1-3-3",
              title: "හිමිකාරී සහ විවෘත මූලාශ්‍ර මෘදුකාංග",
              type: "html",
              content: `
                <h2>හිමිකාරී මෘදුකාංග (Proprietary) vs. විවෘත මූලාශ්‍ර මෘදුකාංග (Open-Source)</h2>
                <table class="w-full my-4 border">
                  <thead>
                    <tr class="bg-muted">
                      <th class="p-2 border">ගුණාංගය</th>
                      <th class="p-2 border">හිමිකාරී මෘදුකාංග (Proprietary)</th>
                      <th class="p-2 border">විවෘත මූලාශ්‍ර මෘදුකාංග (Open-Source)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="p-2 border font-semibold">නිර්වචනය</td>
                      <td class="p-2 border">මූලාශ්‍ර කේතය (Source Code) රහසිගතය. භාවිතයට බලපත්‍රයක් (License) මිලදී ගත යුතුය.</td>
                      <td class="p-2 border">මූලාශ්‍ර කේතය පොදුවේ ලබා ගත හැක. ඕනෑම කෙනෙකුට භාවිත කිරීමට, වෙනස් කිරීමට සහ බෙදාහැරීමට නිදහස ඇත.</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">පිරිවැය</td>
                      <td class="p-2 border">සාමාන්‍යයෙන් මුදල් ගෙවිය යුතුය.</td>
                      <td class="p-2 border">බොහෝ විට නොමිලේ වේ.</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">මූලාශ්‍ර කේතය</td>
                      <td class="p-2 border">ලබා ගත නොහැක.</td>
                      <td class="p-2 border">ලබා ගත හැක.</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">වෙනස් කිරීම</td>
                      <td class="p-2 border">අවසර නැත.</td>
                      <td class="p-2 border">අවසර ඇත.</td>
                    </tr>
                     <tr>
                      <td class="p-2 border font-semibold">සහයෝගය</td>
                      <td class="p-2 border">නිෂ්පාදකයා විසින් වෘත්තීය සහයෝගය ලබා දේ.</td>
                      <td class="p-2 border">ප්‍රජාව (Community) මගින් සහයෝගය ලබා දේ (Forums, Blogs).</td>
                    </tr>
                     <tr>
                      <td class="p-2 border font-semibold">වාසි</td>
                      <td class="p-2 border">• වෘත්තීය සහයෝගය<br>• බොහෝ විට වඩාත් පරිශීලක-හිතකාමී වීම<br>• ස්ථාවරත්වය සහ විශ්වසනීයත්වය වැඩිය.</td>
                      <td class="p-2 border">• නොමිලේ වීම<br>• ඉහළ නම්‍යශීලී බව සහ වෙනස්කම් කිරීමේ හැකියාව<br>• විනිවිදභාවය</td>
                    </tr>
                    <tr>
                      <td class="p-2 border font-semibold">අවාසි</td>
                      <td class="p-2 border">• මිල අධික වීම<br>• පරිශීලකයාට වෙනස්කම් කළ නොහැකි වීම<br>• නිෂ්පාදකයා මත සම්පූර්ණයෙන්ම රඳා පැවතීම</td>
                      <td class="p-2 border">• වෘත්තීය සහයෝගය අඩු වීම<br>• ඇතැම් විට භාවිතය සංකීර්ණ වීම<br>• ගැළපීම් පිළිබඳ ගැටලු ඇතිවිය හැක.</td>
                    </tr>
                     <tr>
                      <td class="p-2 border font-semibold">උදාහරණ</td>
                      <td class="p-2 border">Microsoft Windows, Microsoft Office, Adobe Photoshop</td>
                      <td class="p-2 border">Linux, LibreOffice, GIMP, Android OS</td>
                    </tr>
                  </tbody>
                </table>
              `,
              tags: ["software", "proprietary", "open source", "foss"],
              activities: ["activity-proprietary-foss-sorter"],
            },
             {
              id: "note-1-3-4",
              title: "ජීවාංග (Liveware)",
              type: "html",
              content: `
                <h2>ජීවාංග (Liveware) / මිනිස් ක්‍රියාකරුවන්</h2>
                <p>පරිගණක පද්ධතිය සමඟ අන්තර් ක්‍රියා කරන, එය ක්‍රියාත්මක කරවන සහ එහි ප්‍රතිඵල භාවිතා කරන මිනිස් පරිශීලකයා වේ.</p>
                <p>පරිගණක පද්ධතියක ඇති බලවත්ම දෘඪාංග සහ දියුණුම මෘදුකාංග පවා මිනිස් ක්‍රියාකරුවෙකු නොමැතිව නිශ්ඵල වේ. පරිශීලකයා විසින් පද්ධතියට අරමුණක් ලබා දෙන අතර, දත්ත ආදානය කර, ප්‍රතිදානය වන තොරතුරු තේරුම් ගෙන තීරණ ගැනීම සිදු කරයි.</p>
              `,
              tags: ["liveware", "humanware", "user"],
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
          title: "Number System Concepts",
          type: "html",
          content: `
            <h2>හැඳින්වීම: පරිගණකයේ රහස් භාෂාව</h2>
            <p>අප චිත්‍රපට නරඹන විට, ගීත අසන විට, හෝ සරලව අකුරක් යතුරුලියනය කරන විට, පරිගණකය මේ සියල්ල තේරුම් ගන්නේ කෙසේද? පරිගණකය යනු විද්‍යුතයෙන් ක්‍රියා කරන ඉලෙක්ට්‍රොනික උපකරණයකි. එයට තේරුම් ගත හැක්කේ සංඥා දෙකක් පමණි: විදුලිය ඇත (ON) සහ විදුලිය නැත (OFF).</p>
            <p>මෙම අවස්ථා දෙක නිරූපණය කිරීමට, පරිගණකය ද්විමය (Binary) නම් සංඛ්‍යා පද්ධතියක් භාවිතා කරයි.</p>
            <ul>
                <li>විදුලිය ඇත (ON) = 1</li>
                <li>විදුලිය නැත (OFF) = 0</li>
            </ul>
            <p>පරිගණකය තුළ ඇති සියලුම දත්ත—සංඛ්‍යා, අකුරු, පින්තූර, ශබ්ද—අවසානයේදී මෙම 0 සහ 1 බිටු (Bits) අනුක්‍රමයක් ලෙස ගබඩා වේ. මෙම ඒකකයෙන් අප ඉගෙන ගන්නේ පරිගණකය මෙම බිටු භාවිතා කර සංඛ්‍යා නිරූපණය කරන ආකාරයයි.</p>
            
            <h2>සංඛ්‍යා පද්ධති (Number Systems)</h2>
            <p>මිනිසුන් වන අපට දත්ත කියවීමට සහ තේරුම් ගැනීමට පහසු වන ලෙස ද්විමය ක්‍රමයට අමතරව තවත් සංඛ්‍යා පද්ධති කිහිපයක් පරිගණක විද්‍යාවේදී භාවිතා වේ.</p>
            <table class="w-full my-4 border">
              <thead>
                <tr class="bg-muted">
                  <th class="p-2 border">සංඛ්‍යා පද්ධතිය</th>
                  <th class="p-2 border">පාදය (Base)</th>
                  <th class="p-2 border">භාවිතා කරන ඉලක්කම්/සංකේත</th>
                  <th class="p-2 border">භාවිතය</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="p-2 border font-semibold">දශම (Decimal)</td>
                  <td class="p-2 border text-center">10</td>
                  <td class="p-2 border">0, 1, 2, 3, 4, 5, 6, 7, 8, 9</td>
                  <td class="p-2 border">මිනිසුන් එදිනෙදා ජීවිතයේදී භාවිතා කරයි.</td>
                </tr>
                <tr>
                  <td class="p-2 border font-semibold">ද්විමය (Binary)</td>
                  <td class="p-2 border text-center">2</td>
                  <td class="p-2 border">0, 1</td>
                  <td class="p-2 border">පරිගණකයේ දෘඪාංග මට්ටමින් දත්ත නිරූපණය කරයි.</td>
                </tr>
                <tr>
                  <td class="p-2 border font-semibold">අෂ්ටම (Octal)</td>
                  <td class="p-2 border text-center">8</td>
                  <td class="p-2 border">0, 1, 2, 3, 4, 5, 6, 7</td>
                  <td class="p-2 border">දිගු ද්විමය සංඛ්‍යා කෙටි කර දැක්වීමට (දැන් භාවිතය අඩුයි).</td>
                </tr>
                <tr>
                  <td class="p-2 border font-semibold">ෂඩ් දශම (Hexadecimal)</td>
                  <td class="p-2 border text-center">16</td>
                  <td class="p-2 border">0-9, A, B, C, D, E, F</td>
                  <td class="p-2 border">දිගු ද්විමය සංඛ්‍යා ඉතා කෙටියෙන් සහ පහසුවෙන් නිරූපණය කිරීමට. (මතක ලිපින, වර්ණ කේත සඳහා බහුලව යොදා ගනී).</td>
                </tr>
              </tbody>
            </table>
            <div class="p-4 my-4 bg-muted/50 border-l-4 border-primary">
                <h4 class="font-bold">Did you know?</h4>
                <p>ඔබ වෙබ් අඩවියක දකින වර්ණයක් (#FF0000 - රතු) යනු ෂඩ් දශම කේතයකි. එය පරිගණකය තුළ රතු, කොළ, සහ නිල් වර්ණ වල තීව්‍රතාව නිරූපණය කරන ද්විමය සංඛ්‍යා සමූහයක් නියෝජනය කරයි.</p>
            </div>
            
            <h2>සංඛ්‍යා පද්ධති අතර පරිවර්තන (Conversions)</h2>
            <p>විභාගයේදී අනිවාර්යයෙන්ම ප්‍රශ්න එන කොටසකි. ක්‍රමවේදය නිවැරදිව තේරුම් ගැනීම ඉතා වැදගත් වේ.</p>
            
            <h2>සෘණ සංඛ්‍යා නිරූපණය (Signed Number Representation)</h2>
            <p>පරිගණකයකට "-" ලකුණ තේරුම් ගත නොහැක. එබැවින් ධන (+) සහ සෘණ (-) සංඛ්‍යා වෙන්කර දැක්වීමට විශේෂ ක්‍රමවේද භාවිතා කරයි. මේ සඳහා බිටු අනුක්‍රමයේ වම්පසම ඇති බිටුව, වැඩිම තැන්ගී බිටුව (Most Significant Bit - MSB), ලකුණ නිරූපණය කිරීමට යොදා ගනී.</p>
            <ul>
                <li>MSB = 0 නම්, සංඛ්‍යාව ධන (+) වේ.</li>
                <li>MSB = 1 නම්, සංඛ්‍යාව සෘණ (-) වේ.</li>
            </ul>
            <h3>i. ලකුණුවත් පරමොණය (Sign-Magnitude)</h3>
            <p>සරලම ක්‍රමයයි. MSB එක ලකුණ සඳහාත්, ඉතිරි බිටු සංඛ්‍යාවේ විශාලත්වය (Magnitude) සඳහාත් යොදා ගනී.</p>
            <p><b>+5</b> (බිටු 8 කින්) = <code>0000 0101</code><br><b>-5</b> (බිටු 8 කින්) = <code>1000 0101</code> (MSB එක 1 බවට පත් කළා පමණි)</p>
            <p><b>අවාසිය:</b> බිංදුව සඳහා නිරූපණ දෙකක් ඇත (+0 = 00000000, -0 = 10000000). මෙය ගණිත කර්ම සංකීර්ණ කරයි.</p>
            
            <h3>ii. එකෙහි අනුපූරකය (One's Complement)</h3>
            <p>සෘණ සංඛ්‍යාවක් ලබා ගැනීමට, ඊට අදාළ ධන සංඛ්‍යාවේ සියලුම බිටු පෙරළනු ලැබේ (0, 1 බවටත්, 1, 0 බවටත්).</p>
            <p><b>+5</b> = <code>0000 0101</code><br><b>-5</b> = <code>1111 1010</code> (සියලුම බිටු පෙරළීමෙන්)</p>
            <p><b>අවාසිය:</b> තවමත් බිංදුව සඳහා නිරූපණ දෙකක් ඇත (+0 = 00000000, -0 = 11111111).</p>
            
            <h3>iii. දෙකෙහි අනුපූරකය (Two's Complement)</h3>
            <p>වර්තමානයේ පරිගණක වල බහුලවම භාවිතා වන ක්‍රමයයි. මෙහිදී අඩු කිරීමේ ගණිත කර්මය, එකතු කිරීමක් ලෙසම සිදු කළ හැකි නිසා පරිගණකයේ සැකසුම් ඒකකයේ (CPU) පරිපථ සරල වේ.</p>
            <p><b>සෘණ සංඛ්‍යාවක් ලබා ගන්නා ආකාරය:</b></p>
            <ol>
                <li>අදාළ ධන සංඛ්‍යාව ද්විමයෙන් ලියන්න.</li>
                <li>එහි එකෙහි අනුපූරකය (සියලු බිටු පෙරළීම) ලබා ගන්න.</li>
                <li>ලැබෙන පිළිතුරට 1ක් එකතු කරන්න.</li>
            </ol>
            <p><b>උදාහරණය: -49₁₀ බිටු 8ක දෙකෙහි අනුපූරකයෙන් නිරූපණය කරමු.</b></p>
            <p><b>+49</b> ද්විමයෙන්: <code>0011 0001</code></p>
            <p><b>එකෙහි අනුපූරකය:</b> <code>1100 1110</code></p>
            <p><b>1ක් එකතු කරන්න:</b> <code>1100 1110 + 1 = 1100 1111</code></p>
            <p><b>පිළිතුර: -49₁₀ = 11001111₂</b></p>
            <p><b>දෙකෙහි අනුපූරකයේ වාසි:</b></p>
            <ul>
                <li>බිංදුව සඳහා ඇත්තේ එක් නිරූපණයක් පමණි (00000000).</li>
                <li>අඩු කිරීම, එකතු කිරීමක් ලෙස සිදු කළ හැක. (උදා: 15 - 5 යනු 15 + (-5) ලෙස ගණනය කිරීම).</li>
            </ul>
          `,
          tags: ["number systems", "binary", "hexadecimal", "conversion", "signed numbers"],
          activities: ["activity-number-system-converter"]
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
    { id: "topic-5", title: "Computer Operating Systems", notes: [] },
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

    
