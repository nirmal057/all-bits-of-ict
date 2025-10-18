
import type { Topic } from "../types";

export const topics_structure: Topic[] = [
    {
      id: "topic-1",
      title: "තොරතුරු හා සන්නිවේදන තාක්ෂණයේ මූලික සංකල්ප",
      subTopics: [
        {
          id: "sub-topic-1-1",
          title: "දත්ත, තොරතුරු සහ පද්ධති",
          subTopics: [
            {
              id: "sub-topic-1-1-1",
              title: "දත්ත සහ තොරතුරු",
              notes: [ { id: "note-1-1-1" }, { id: "note-1-1-2" }, { id: "note-1-1-3" } ]
            },
            {
              id: "sub-topic-1-1-2",
              title: "දත්ත කළමනාකරණය සහ ගුණාංග",
              notes: [ { id: "note-1-1-4" }, { id: "note-1-1-5" } ]
            },
            {
              id: "sub-topic-1-1-3",
              title: "මහා දත්ත (Big Data)",
              notes: [ { id: "note-1-1-6" } ]
            }
          ]
        },
        {
          id: "sub-topic-1-2",
          title: "තාක්ෂණයේ අවශ්‍යතාව සහ බලපෑම",
           subTopics: [
             {
                id: "sub-topic-1-2-1",
                title: "දත්ත සැකසීමේ දුර්වලතා",
                notes: [ { id: "note-1-2-1" }, { id: "note-1-2-2" }]
             },
             {
                id: "sub-topic-1-2-2",
                title: "ICT යුගයේ විප්ලවය",
                notes: [ { id: "note-1-2-3" }]
             },
             {
                id: "sub-topic-1-2-3",
                title: "ICT යෙදවුම් සහ සෞඛ්‍ය ගැටලු",
                notes: [ { id: "note-1-2-4" }, { id: "note-1-2-5" }]
             },
             {
                id: "sub-topic-1-2-4",
                title: "සමාජය කෙරෙහි ICT වල බලපෑම",
                 notes: [ { id: "note-1-4-1" }, { id: "note-1-4-2" }]
             }
           ]
        },
        {
            id: "sub-topic-1-3",
            title: "පරිගණක පද්ධතියක මූලික සංරචක",
            notes: [
                { id: "note-1-3-1" },
                { id: "note-1-3-2" },
                { id: "note-1-3-3" },
                { id: "note-1-3-4" },
            ]
        },
      ]
    },
    {
      id: "topic-2",
      title: "පරිගණක නිර්මිතය සහ පරිණාමය",
      subTopics: [
          {
            id: "sub-topic-2-1",
            title: "පරිගණක පරම්පරා",
            notes: [{ id: "note-2-1" }]
          },
          {
            id: "sub-topic-2-2",
            title: "වොන් නියුමාන් නිර්මිතය",
             notes: [{ id: "note-2-3-0" }],
          },
          {
            id: "sub-topic-2-3",
            title: "පරිගණක මතක පද්ධතිය",
            notes: [{ id: "note-2-4-0" }, { id: "note-2-2" }]
          }
      ]
    },
    {
        id: "topic-3",
        title: "පරිගණකයේ දත්ත නිරූපණය",
        subTopics: [
            {
                id: "sub-topic-3-1",
                title: "සංඛ්‍යා පද්ධති",
                 subTopics: [
                    { id: "sub-topic-3-1-1", title: "හැඳින්වීම සහ වර්ග", notes: [{id: "note-3-1-1"}]},
                    { id: "sub-topic-3-1-2", title: "සංඛ්‍යා පද්ධති පරිවර්තන", notes: [{id: "note-3-1-2"}]},
                    { id: "sub-topic-3-1-3", title: "සෘණ සංඛ්‍යා නිරූපණය", notes: [{id: "note-3-1-3"}]},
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
      title: "සංඛ්‍යාංක පරිපථ සහ තාර්කික ද්වාර",
      subTopics: [
          {
            id: "sub-topic-4-1",
            title: "අංකිත තාර්කික ද්වාර",
            notes: [{ id: "note-4-1-0" }, {id: "note-4-1"}]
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
            { id: "sub-topic-6-1", title: "සන්නිවේදනයේ මූලිකාංග", notes: [{ id: "note-6-1-0" }, { id: "note-6-2-0" }]},
            { id: "sub-topic-6-2", title: "සම්ප්‍රේෂණය සහ ආකේතනය", notes: [{ id: "note-6-3-0" }, { id: "note-6-4-0" }]},
            { id: "sub-topic-6-3", title: "ජාල ස්ථලක සහ උපාංග", notes: [{ id: "note-6-5-0" }, { id: "note-6-6-0" }, { id: "note-6-7-0" }]},
            { id: "sub-topic-6-4", title: "ජාල නියමාවලි (Protocols)", notes: [{ id: "note-6-8-0" }, { id: "note-6-9-0" }]},
            { id: "sub-topic-6-5", title: "ජාල ආකෘති සහ ආරක්ෂණය", notes: [{ id: "note-6-10-0" }, { id: "note-6-1" }, { id: "note-6-11-0" }]},
            { id: "sub-topic-6-6", title: "අන්තර්ජාල සම්බන්ධතා", notes: [{ id: "note-6-12-0" }]}
       ]
    },
    { 
        id: "topic-7", 
        title: "පද්ධති විශ්ලේෂණය සහ නිර්මාණය (SAD)",
        subTopics: [
            { id: "sub-topic-7-1", title: "පද්ධති සංකල්ප සහ වර්ග", notes: [{ id: "note-7-1-0" }, { id: "note-7-2-0" }]},
            { id: "sub-topic-7-2", title: "SDLC ආකෘති සහ ක්‍රමවේද", notes: [{ id: "note-7-3-0" }, { id: "note-7-4-0" }]},
            { id: "sub-topic-7-3", title: "විශ්ලේෂණ අදියර", notes: [{ id: "note-7-5-0" }, { id: "note-7-6-0" }]},
            { id: "sub-topic-7-4", title: "නිර්මාණ සහ ක්‍රියාත්මක කිරීමේ අදියර", notes: [{ id: "note-7-7-0" }, { id: "note-7-8-0" }, { id: "note-7-9-0" }, { id: "note-7-10-0" }]}
        ]
    },
    { 
        id: "topic-8", 
        title: "දත්ත සමුදා කළමනාකරණ පද්ධති (DBMS)",
        subTopics: [
            { id: "sub-topic-8-1", title: "දත්ත සමුදා මූලධර්ම", notes: [{ id: "note-8-1-0" }]},
            { id: "sub-topic-8-2", title: "දත්ත ආකෘති නිර්මාණය (Data Modeling)", subTopics: [
                {id: "sub-topic-8-2-1", title: "සංකල්පීය සහ තාර්කික නිර්මාණය", notes: [{ id: "note-8-2-0" }, { id: "note-8-3-0" }]},
                {id: "sub-topic-8-2-2", title: "ER සිට තාර්කික Schema පරිවර්තනය", notes: [{ id: "note-8-4-0" }]}
            ]},
            { id: "sub-topic-8-3", title: "සම්බන්ධක ආකෘතිය සහ SQL", notes: [{ id: "note-8-5-0" }, { id: "note-8-6-0" }]},
            { id: "sub-topic-8-4", title: "දත්ත සමුදාය ප්‍රමතකරණය", notes: [{ id: "note-8-7-0" }]}
        ]
    },
    { 
        id: "topic-9", 
        title: "ක්‍රමලේඛනය සහ ගැටළු විසඳීම",
        subTopics: [
            { id: "sub-topic-9-1", title: "ගැටළු විසඳීමේ මූලධර්ම", notes: [{ id: "note-9-1-0" }, { id: "note-9-2-0" }]},
            { id: "sub-topic-9-2", title: "ඇල්ගොරිතම සහ නිරූපණය", notes: [{ id: "note-9-3-0" }]},
            { id: "sub-topic-9-3", title: "ක්‍රමලේඛන මූලධර්ම", notes: [{ id: "note-9-4-0" }, { id: "note-9-5-0" }, { id: "note-9-6-0" }]},
            { id: "sub-topic-9-4", title: "Python ක්‍රමලේඛන මූලිකාංග", subTopics: [
                { id: "sub-topic-9-4-1", title: "මූලික සංකල්ප", notes: [{ id: "note-9-7-0" }]},
                { id: "sub-topic-9-4-2", title: "පාලන ව්‍යුහ", notes: [{ id: "note-9-8-0" }]},
                { id: "sub-topic-9-4-3", title: "ශ්‍රිත සහ විෂය පථය", notes: [{ id: "note-9-9-0" }]},
            ]},
            { id: "sub-topic-9-5", title: "දත්ත ව්‍යුහ සහ ගොනු හැසිරවීම", subTopics: [
                { id: "sub-topic-9-5-1", title: "මූලික දත්ත ව්‍යුහ", notes: [{ id: "note-9-10-0" }]},
                { id: "sub-topic-9-5-2", title: "ගොනු සහ දත්ත සමුදා හැසිරවීම", notes: [{ id: "note-9-11-0" }, { id: "note-9-12-0" }]}
            ]},
            { id: "sub-topic-9-6", title: "ඇල්ගොරිතම ශිල්පීය ක්‍රම", notes: [{ id: "note-9-13-0" }]}
        ]
    },
    { 
        id: "topic-10", 
        title: "වෙබ් සංවර්ධනය",
        subTopics: [
            { id: "sub-topic-10-1", title: "වෙබ් සංවර්ධනයේ මූලිකාංග", notes: [{ id: "note-10-1-0" }, { id: "note-10-2-0" }]},
            { id: "sub-topic-10-2", title: "ස්ථිතික වෙබ් පිටු (HTML & CSS)", subTopics: [
                { id: "sub-topic-10-2-1", title: "HTML Tags", notes: [{ id: "note-10-3-0" }]},
                { id: "sub-topic-10-2-2", title: "සබැඳි සහ විලාසිතා", notes: [{ id: "note-10-4-0" }, { id: "note-10-5-0" }]}
            ]},
            { id: "sub-topic-10-3", title: "ගතික වෙබ් පිටු (PHP & MySQL)", notes: [{ id: "note-10-6-0" }, { id: "note-10-7-0" }]},
            { id: "sub-topic-10-4", title: "වෙබ් අඩවි ප්‍රසිද්ධ කිරීම සහ නඩත්තුව", notes: [{ id: "note-10-8-0" }]}
        ]
    },
    { 
        id: "topic-11", 
        title: "භාණ්ඩ වල අන්තර්ජාලය (Internet of Things - IoT)",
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
        notes: [{ id: "note-14-1-0" }]
    }
  ];
