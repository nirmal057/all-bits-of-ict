
import type { Topic } from "../types";

export const topics_structure: Topic[] = [
    {
      id: "topic-1",
      title: "තොරතුරු හා සන්නිවේදන තාක්ෂණයේ මූලික සංකල්ප",
      subTopics: [
        {
          id: "sub-topic-1-1",
          title: "දත්ත සහ තොරතුරු",
          subTopics: [
            { id: "note-1-1-1-topic", title: "දත්ත සහ තොරතුරු වෙන් කර හඳුනා ගැනීම", notes: [{ id: "note-1-1-1" }] },
            { id: "note-1-1-2-topic", title: "දත්ත සැකසීමේ චක්‍රය", notes: [{ id: "note-1-1-2" }] },
            { id: "note-1-1-3-topic", title: "දත්ත වර්ග", notes: [{ id: "note-1-1-3" }] },
            { id: "note-1-1-4-topic", title: "දත්ත ජීවන චක්‍රය", notes: [{ id: "note-1-1-4" }] },
            { id: "note-1-1-5-topic", title: "තොරතුරුවල වටිනාකම සහ ගති ලක්ෂණ", notes: [{ id: "note-1-1-5" }] },
            { id: "note-1-1-6-topic", title: "මහා දත්ත (Big Data)", notes: [{ id: "note-1-1-6" }] },
          ],
        },
        {
          id: "sub-topic-1-2",
          title: "දත්ත හා තොරතුරු කළමනාකරණය සඳහා තාක්ෂණයේ අවශ්‍යතාව",
          subTopics: [
            { id: "note-1-2-1-topic", title: "අත්හතුරු දත්ත සැකසීමේ දුර්වලතා", notes: [{ id: "note-1-2-1" }] },
            { id: "note-1-2-2-topic", title: "එදිනෙදා ජීවිතයේ තොරතුරුවල බලපෑම", notes: [{ id: "note-1-2-2" }] },
            { id: "note-1-2-3-topic", title: "තොරතුරු තාක්ෂණ යුගයේ විප්ලවය", notes: [{ id: "note-1-2-3" }] },
            { id: "note-1-2-4-topic", title: "විවිධ ක්ෂේත්‍රවල ICT භාවිතය", notes: [{ id: "note-1-2-4" }] },
            { id: "note-1-2-5-topic", title: "Ergonomics: පරිගණක භාවිතයේ සෞඛ්‍ය ගැටලු", notes: [{ id: "note-1-2-5" }] },
          ],
        },
        {
          id: "sub-topic-1-3",
          title: "තොරතුරු නිපැයුම් ආකෘතිය",
          notes: [{ id: "note-1-3-0" }],
        },
        {
            id: "sub-topic-1-4",
            title: "පරිගණක පද්ධතියක මූලික සංරචක",
            subTopics: [
                { id: "note-1-3-1-topic", title: "දෘඪාංග (Hardware)", notes: [{ id: "note-1-3-1" }] },
                { id: "note-1-3-2-topic", title: "මෘදුකාංග (Software)", notes: [{ id: "note-1-3-2" }] },
                { id: "note-1-3-3-topic", title: "හිමිකාරී සහ විවෘත මූලාශ්‍ර මෘදුකාංග", notes: [{ id: "note-1-3-3" }] },
                { id: "note-1-3-4-topic", title: "ජීවාංග (Liveware)", notes: [{ id: "note-1-3-4" }] },
            ]
        },
        {
            id: "sub-topic-1-5",
            title: "දත්ත සැකසීමේ ක්‍රියාකාරකම්",
            notes: [{ id: "note-1-5-0" }],
        },
        {
            id: "sub-topic-1-6",
            title: "විවිධ වසම් තුළ ICT යෙදවුම්",
            notes: [{ id: "note-1-6-0" }],
        },
        {
            id: "sub-topic-1-7",
            title: "සමාජය කෙරෙහි ICT වල බලපෑම",
            subTopics: [
                { id: "note-1-4-1-topic", title: "Negative Impacts of ICT", notes: [{ id: "note-1-4-1" }] },
                { id: "note-1-4-2-topic", title: "Digital Divide", notes: [{ id: "note-1-4-2" }] },
            ]
        }
      ]
    },
    {
      id: "topic-2",
      title: "පරිගණක උපකරණවල පරිණාමය",
      subTopics: [
          {
            id: "sub-topic-2-1",
            title: "පරිගණක පරම්පරා",
            subTopics: [
                { id: "note-2-1-topic", title: "History of Computers", notes: [{ id: "note-2-1" }] }
            ]
          },
          {
            id: "sub-topic-2-2",
            title: "දෘඪාංග හා ඒවායේ අතුරුමුහුණත්",
             notes: [{ id: "note-2-2-0" }],
          },
          {
            id: "sub-topic-2-3",
            title: "වොන් නියුමාන් නිර්මිතය",
             notes: [{ id: "note-2-3-0" }],
          },
          {
            id: "sub-topic-2-4",
            title: "පරිගණක මතක පද්ධතිය",
            subTopics: [
                { id: "note-2-2-topic", title: "Computer Memory", notes: [{ id: "note-2-2" }] }
            ]
          }
      ]
    },
    {
        id: "topic-3",
        title: "දත්ත නිරූපණය",
        subTopics: [
            {
                id: "sub-topic-3-1",
                title: "සංඛ්‍යා නිරූපණය",
                subTopics: [
                    { id: "note-3-1-1-topic", title: "සංඛ්‍යා පද්ධති හැඳින්වීම", notes: [{ id: "note-3-1-1" }] },
                    { id: "note-3-1-2-topic", title: "සංඛ්‍යා පද්ධති අතර පරිවර්තන", notes: [{ id: "note-3-1-2" }] },
                    { id: "note-3-1-3-topic", title: "සෘණ සංඛ්‍යා නිරූපණය", notes: [{ id: "note-3-1-3" }] },
                ]
            },
            {
                id: "sub-topic-3-2",
                title: "අනුලක්ෂණ නිරූපණය",
                notes: [{ id: "note-3-2-0" }],
            },
            {
                id: "sub-topic-3-3",
                title: "ද්විමය අංක ගණිතය සහ තාර්කික මෙහෙයුම්",
                notes: [{ id: "note-3-3-0" }],
            }
        ]
    },
    {
      id: "topic-4",
      title: "සංඛ්‍යාංක පරිපථ මූලධර්ම",
      subTopics: [
          {
            id: "sub-topic-4-1",
            title: "අංකිත තාර්කික ද්වාර",
            subTopics: [
                { id: "note-4-1-topic", title: "Logic Gates", notes: [{ id: "note-4-1" }] }
            ]
          },
          {
            id: "sub-topic-4-2",
            title: "බූලීය වීජ ගණිතය සහ ප්‍රකාශන සුළු කිරීම",
            notes: [{ id: "note-4-2-0" }],
          },
          {
            id: "sub-topic-4-3",
            title: "සරල අංකිත පරිපථ නිර්මාණය",
            notes: [{ id: "note-4-3-0" }],
          },
          {
            id: "sub-topic-4-4",
            title: "ඒකාබද්ධ තාර්කික පරිපථ",
            notes: [{ id: "note-4-4-0" }],
          }
      ]
    },
    { 
        id: "topic-5", 
        title: "පරිගණක මෙහෙයුම් පද්ධති",
        subTopics: [
            { id: "sub-topic-5-1", title: "මෙහෙයුම් පද්ධති හැඳින්වීම", notes: [{ id: "note-5-1-0" }] },
            { id: "sub-topic-5-2", title: "ගොනු කළමනාකරණය", notes: [{ id: "note-5-2-0" }] },
            { id: "sub-topic-5-3", title: "ක්‍රියායන කළමනාකරණය", notes: [{ id: "note-5-3-0" }] },
            { id: "sub-topic-5-4", title: "සම්පත් කළමනාකරණය", notes: [{ id: "note-5-4-0" }] }
        ]
    },
    {
      id: "topic-6",
      title: "දත්ත සන්නිවේදනය සහ ජාලකරණය",
       subTopics: [
            { id: "note-6-1-topic", title: "OSI Model Explained", notes: [ { id: "note-6-1" } ]},
            { id: "sub-topic-6-1", title: "සංඥා සහ ඒවායේ ගුණ", notes: [{ id: "note-6-1-0" }]},
            { id: "sub-topic-6-2", title: "සම්ප්‍රේෂණ මාධ්‍ය", notes: [{ id: "note-6-2-0" }]},
            { id: "sub-topic-6-3", title: "අංකිත දත්ත ආකේතනය", notes: [{ id: "note-6-3-0" }]},
            { id: "sub-topic-6-4", title: "PSTN භාවිතය", notes: [{ id: "note-6-4-0" }]},
            { id: "sub-topic-6-5", title: "බහු උපාංග සම්බන්ධ කිරීම", notes: [{ id: "note-6-5-0" }]},
            { id: "sub-topic-6-6", title: "මාධ්‍ය ප්‍රවේශ පාලනය (MAC)", notes: [{ id: "note-6-6-0" }]},
            { id: "sub-topic-6-7", title: "ජාල අන්තර්සම්බන්ධ කිරීම", notes: [{ id: "note-6-7-0" }]},
            { id: "sub-topic-6-8", title: "ප්‍රවාහන නියමාවලි", notes: [{ id: "note-6-8-0" }]},
            { id: "sub-topic-6-9", title: "යෙදුම් ස්තරය", notes: [{ id: "note-6-9-0" }]},
            { id: "sub-topic-6-10", title: "ජාල නිර්මිත යොමු ආකෘති", notes: [{ id: "note-6-10-0" }]},
            { id: "sub-topic-6-11", title: "ජාල ආරක්ෂණය", notes: [{ id: "note-6-11-0" }]},
            { id: "sub-topic-6-12", title: "ISP සහ ගෘහස්ථ ජාල", notes: [{ id: "note-6-12-0" }]}
       ]
    },
    { 
        id: "topic-7", 
        title: "පද්ධති විශ්ලේෂණය සහ නිර්මාණය",
        subTopics: [
            { id: "sub-topic-7-1", title: "පද්ධති සංකල්පය", notes: [{ id: "note-7-1-0" }]},
            { id: "sub-topic-7-2", title: "විවිධ වර්ගයේ පද්ධති", notes: [{ id: "note-7-2-0" }]},
            { id: "sub-topic-7-3", title: "SDLC ආකෘති සහ ක්‍රමවේද", notes: [{ id: "note-7-3-0" }]},
            { id: "sub-topic-7-4", title: "ව්‍යුහගත පද්ධති විශ්ලේෂණය සහ නිර්මාණය", notes: [{ id: "note-7-4-0" }]},
            { id: "sub-topic-7-5", title: "නව පද්ධතියක අවශ්‍යතාවය සහ ශක්‍යතාව", notes: [{ id: "note-7-5-0" }]},
            { id: "sub-topic-7-6", title: "පවත්නා පද්ධතිය විශ්ලේෂණය", notes: [{ id: "note-7-6-0" }]},
            { id: "sub-topic-7-7", title: "යෝජිත පද්ධතිය සැලසුම් කිරීම", notes: [{ id: "note-7-7-0" }]},
            { id: "sub-topic-7-8", title: "යෝජිත පද්ධතිය සංවර්ධනය සහ පරීක්ෂාව", notes: [{ id: "note-7-8-0" }]},
            { id: "sub-topic-7-9", title: "පද්ධතිය ක්‍රියාවට නැංවීම", notes: [{ id: "note-7-9-0" }]},
            { id: "sub-topic-7-10", title: "Off-the-shelf පැකේජ පද්ධති", notes: [{ id: "note-7-10-0" }]}
        ]
    },
    { 
        id: "topic-8", 
        title: "දත්ත සමුදා කළමනාකරණය",
        subTopics: [
            { id: "sub-topic-8-1", title: "දත්ත සමුදා මූලිකාංග", notes: [{ id: "note-8-1-0" }]},
            { id: "sub-topic-8-2", title: "සංකල්පීය Schema සැලසුම", notes: [{ id: "note-8-2-0" }]},
            { id: "sub-topic-8-3", title: "තාර්කික Schema සැලසුම", notes: [{ id: "note-8-3-0" }]},
            { id: "sub-topic-8-4", title: "ER සිට තාර්කික Schema පරිවර්තනය", notes: [{ id: "note-8-4-0" }]},
            { id: "sub-topic-8-5", title: "සම්බන්ධක දත්ත සමුදා ආකෘතිය", notes: [{ id: "note-8-5-0" }]},
            { id: "sub-topic-8-6", title: "දත්ත සමුදා පද්ධති සංරචක", notes: [{ id: "note-8-6-0" }]},
            { id: "sub-topic-8-7", title: "දත්ත සමුදාය ප්‍රමතකරණය", notes: [{ id: "note-8-7-0" }]}
        ]
    },
    { 
        id: "topic-9", 
        title: "ක්‍රමලේඛනය",
        subTopics: [
            { id: "sub-topic-9-1", title: "ගැටළු විසඳීමේ ක්‍රියාවලිය", notes: [{ id: "note-9-1-0" }]},
            { id: "sub-topic-9-2", title: "Top-down සහ Stepwise Refinement", notes: [{ id: "note-9-2-0" }]},
            { id: "sub-topic-9-3", title: "ඇල්ගොරිතමික ප්‍රවේශය", notes: [{ id: "note-9-3-0" }]},
            { id: "sub-topic-9-4", title: "ක්‍රමලේඛන සුසමාදර්ශ", notes: [{ id: "note-9-4-0" }]},
            { id: "sub-topic-9-5", title: "ක්‍රමලේඛන පරිවර්තනය", notes: [{ id: "note-9-5-0" }]},
            { id: "sub-topic-9-6", title: "IDE", notes: [{ id: "note-9-6-0" }]},
            { id: "sub-topic-9-7", title: "Python මූලිකාංග", notes: [{ id: "note-9-7-0" }]},
            { id: "sub-topic-9-8", title: "පාලන ව්‍යුහ", notes: [{ id: "note-9-8-0" }]},
            { id: "sub-topic-9-9", title: "උප-ක්‍රමලේඛ", notes: [{ id: "note-9-9-0" }]},
            { id: "sub-topic-9-10", title: "දත්ත ව්‍යුහ", notes: [{ id: "note-9-10-0" }]},
            { id: "sub-topic-9-11", title: "ගොනු සහ දත්ත සමුදාය හැසිරවීම", notes: [{ id: "note-9-11-0" }]},
            { id: "sub-topic-9-12", title: "දත්ත සමුදා කළමනාකරණය", notes: [{ id: "note-9-12-0" }]},
            { id: "sub-topic-9-13", title: "සෙවුම් සහ තේරීම්", notes: [{ id: "note-9-13-0" }]}
        ]
    },
    { 
        id: "topic-10", 
        title: "වෙබ් සංවර්ධනය",
        subTopics: [
            { id: "sub-topic-10-1", title: "World Wide Web", notes: [{ id: "note-10-1-0" }]},
            { id: "sub-topic-10-2", title: "පරිශීලක අවශ්‍යතා විශ්ලේෂණය", notes: [{ id: "note-10-2-0" }]},
            { id: "sub-topic-10-3", title: "HTML Tags", notes: [{ id: "note-10-3-0" }]},
            { id: "sub-topic-10-4", title: "සබැඳි වෙබ් පිටු", notes: [{ id: "note-10-4-0" }]},
            { id: "sub-topic-10-5", title: "Style Sheets", notes: [{ id: "note-10-5-0" }]},
            { id: "sub-topic-10-6", title: "Authoring Tools", notes: [{ id: "note-10-6-0" }]},
            { id: "sub-topic-10-7", title: "ගතික වෙබ් පිටු (PHP & MySQL)", notes: [{ id: "note-10-7-0" }]},
            { id: "sub-topic-10-8", title: "වෙබ් අඩවි ප්‍රසිද්ධ කිරීම සහ නඩත්තුව", notes: [{ id: "note-10-8-0" }]}
        ]
    },
    { 
        id: "topic-11", 
        title: "භාණ්ඩ වල අන්තර්ජාලය (IoT)",
        subTopics: [
            { id: "sub-topic-11-1", title: "අංකිත පද්ධතිවල තැනුම් ඒකක", notes: [{ id: "note-11-1-0" }]},
            { id: "sub-topic-11-2", title: "IoT සහ සරල යෙදුම්", notes: [{ id: "note-11-2-0" }]}
        ]
    },
    { 
        id: "topic-12", 
        title: "ව්‍යාපාර සඳහා තොරතුරු තාක්ෂණය",
        subTopics: [
            { id: "sub-topic-12-1", title: "වෙළඳ ලෝකය තුළ ICT", notes: [{ id: "note-12-1-0" }]},
            { id: "sub-topic-12-2", title: "ICT සහ ව්‍යාපාරික මෙහෙයුම්", notes: [{ id: "note-12-2-0" }]},
            { id: "sub-topic-12-3", title: "පාරිභෝගික නිෂ්පාදන සහ සේවා", notes: [{ id: "note-12-3-0" }]}
        ]
    },
    { 
        id: "topic-13", 
        title: "නව ප්‍රවණතා සහ අනාගත දිශානතීන්",
        subTopics: [
            { id: "sub-topic-13-1", title: "පරිගණනයේ නව නැඹුරුව", notes: [{ id: "note-13-1-0" }]},
            { id: "sub-topic-13-2", title: "නියෝජිත තාක්ෂණය", notes: [{ id: "note-13-2-0" }]},
            { id: "sub-topic-13-3", title: "නව පරිගණන මාදිලි", notes: [{ id: "note-13-3-0" }]}
        ]
    },
    {
        id: "topic-14",
        title: "ව්‍යාපෘතිය",
        subTopics: [
            { id: "sub-topic-14-1", title: "තොරතුරු පද්ධති ව්‍යාපෘතිය", notes: [{ id: "note-14-1-0" }]}
        ]
    }
  ];
