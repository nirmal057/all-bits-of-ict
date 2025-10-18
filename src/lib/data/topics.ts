
import type { Topic } from "../types";

export const topics_structure: Topic[] = [
  {
    id: "topic-1",
    title: "1. තොරතුරු හා සන්නිවේදන තාක්ෂණයේ මූලික සංකල්ප",
    subTopics: [
      {
        id: "topic-1-1",
        title: "1.1 දත්ත, තොරතුරු සහ පද්ධති",
        notes: [
          { id: "note-1-1-1" },
          { id: "note-1-1-2" },
          { id: "note-1-1-3" },
          { id: "note-1-1-4" },
          { id: "note-1-1-5" },
          { id: "note-1-1-6" },
        ],
      },
      {
        id: "topic-1-2",
        title: "1.2 තොරතුරු හා සන්නිවේදන තාක්ෂණයේ (ICT) භූමිකාව",
        notes: [
          { id: "note-1-2-1" },
          { id: "note-1-2-2" },
          { id: "note-1-2-3" },
          { id: "note-1-2-4" },
          { id: "note-1-2-5" },
        ],
      },
      {
        id: "topic-1-3",
        title: "1.3 පරිගණක පද්ධතියක සංරචක",
        notes: [
          { id: "note-1-3-1" },
          { id: "note-1-3-2" },
          { id: "note-1-3-3" },
          { id: "note-1-3-4" },
        ],
      },
      {
        id: "topic-1-4",
        title: "1.4 සමාජය මත ICT හි බලපෑම",
        notes: [{ id: "note-1-4-1" }, { id: "note-1-4-2" }],
      },
    ],
  },
  {
    id: "topic-2",
    title: "2. පරිගණක නිර්මිතය සහ පරිණාමය",
    subTopics: [
      {
        id: "topic-2-1",
        title: "2.1 පරිගණකයේ පරිණාමය",
        notes: [{ id: "note-2-1" }],
      },
      {
        id: "topic-2-2",
        title: "2.2 වොන් නියුමාන් නිර්මිතය",
        notes: [
          { id: "note-2-2-1" },
          { id: "note-2-2-2" },
          { id: "note-2-2-3" },
          { id: "note-2-2-4" },
        ],
      },
      {
        id: "topic-2-3",
        title: "2.3 පරිගණක මතක පද්ධතිය",
        notes: [{ id: "note-2-4-0" }, { id: "note-2-2" }],
      },
    ],
  },
  {
    id: "topic-3",
    title: "3. පරිගණකයේ දත්ත නිරූපණය",
    subTopics: [
      {
        id: "topic-3-1",
        title: "3.1 සංඛ්‍යා නිරූපණය",
        notes: [
          { id: "note-3-1-1" },
          { id: "note-3-1-2" },
          { id: "note-3-1-3" },
        ],
      },
      {
        id: "topic-3-2",
        title: "3.2 අනුලක්ෂණ නිරූපණය",
        notes: [{ id: "note-3-2-0" }],
      },
      {
        id: "topic-3-3",
        title: "3.3 ද්විමය අංක ගණිතය සහ තාර්කික මෙහෙයුම්",
        notes: [{ id: "note-3-3-0" }],
      },
    ],
  },
  {
    id: "topic-4",
    title: "4. සංඛ්‍යාංක පරිපථ සහ තාර්කික ද්වාර",
    subTopics: [
      {
        id: "topic-4-1",
        title: "4.1 තාර්කික ද්වාර",
        notes: [{ id: "note-4-1-0" }, { id: "note-4-1" }],
      },
      {
        id: "topic-4-2",
        title: "4.2 බූලීය වීජ ගණිතය",
        notes: [{ id: "note-4-2-0" }],
      },
      {
        id: "topic-4-3",
        title: "4.3 සරල අංකිත පරිපථ නිර්මාණය",
        notes: [{ id: "note-4-3-0" }, { id: "note-4-4-0" }],
      },
    ],
  },
  {
    id: "topic-5",
    title: "5. පරිගණක මෙහෙයුම් පද්ධති",
    subTopics: [
      {
        id: "topic-5-1",
        title: "5.1 මෙහෙයුම් පද්ධති හැඳින්වීම",
        notes: [{ id: "note-5-1-0" }],
      },
      { id: "topic-5-2", title: "5.2 ගොනු කළමනාකරණය", notes: [{ id: "note-5-2-0" }] },
      {
        id: "topic-5-3",
        title: "5.3 ක්‍රියායන කළමනාකරණය",
        notes: [{ id: "note-5-3-0" }],
      },
      {
        id: "topic-5-4",
        title: "5.4 සම්පත් කළමනාකරණය",
        notes: [{ id: "note-5-4-0" }],
      },
    ],
  },
  {
    id: "topic-6",
    title: "6. දත්ත සන්නිවේදනය සහ ජාලකරණය",
    subTopics: [
      { id: "topic-6-1", title: "6.1 මූලික සංකල්ප", notes: [{ id: "note-6-1" }] },
      { id: "topic-6-2", title: "6.2 සම්ප්‍රේෂණ මාධ්‍ය", notes: [{ id: "note-6-2-0" }] },
      { id: "topic-6-3", title: "6.3 දත්ත ආකේතනය", notes: [{ id: "note-6-3-0" }] },
      { id: "topic-6-4", title: "6.4 සම්බන්ධතා", notes: [{ id: "note-6-4-0" }] },
      { id: "topic-6-5", title: "6.5 ජාල උපාංග", notes: [{ id: "note-6-5-0" }] },
      { id: "topic-6-6", title: "6.6 MAC සහ IP ලිපින", notes: [{ id: "note-6-6-0" }] },
      { id: "topic-6-7", title: "6.7 ජාල අන්තර්සම්බන්ධ කිරීම", notes: [{ id: "note-6-7-0" }] },
      { id: "topic-6-8", title: "6.8 ප්‍රවාහන නියමාවලි", notes: [{ id: "note-6-8-0" }] },
      { id: "topic-6-9", title: "6.9 යෙදුම් ස්තරය", notes: [{ id: "note-6-9-0" }] },
      { id: "topic-6-10", title: "6.10 ජාල ආකෘති", notes: [{ id: "note-6-10-0" }] },
      { id: "topic-6-11", title: "6.11 ජාල ආරක්ෂණය", notes: [{ id: "note-6-11-0" }] },
      { id: "topic-6-12", title: "6.12 ISP සහ ගෘහස්ථ ජාල", notes: [{ id: "note-6-12-0" }] },
    ],
  },
  {
    id: "topic-7",
    title: "7. පද්ධති විශ්ලේෂණය සහ නිර්මාණය (SAD)",
    subTopics: [
      { id: "topic-7-1", title: "7.1 පද්ධති සංකල්ප", notes: [{ id: "note-7-2-0" }] },
      { id: "topic-7-2", title: "7.2 SDLC ආකෘති", notes: [{ id: "note-7-3-0" }] },
      { id: "topic-7-3", title: "7.3 ශක්‍යතා අධ්‍යයනය", notes: [{ id: "note-7-5-0" }] },
      { id: "topic-7-4", title: "7.4 පද්ධති විශ්ලේෂණය", notes: [{ id: "note-7-6-0" }] },
      { id: "topic-7-5", title: "7.5 පද්ධති සංවර්ධනය සහ පරීක්ෂාව", notes: [{ id: "note-7-8-0" }] },
      { id: "topic-7-6", title: "7.6 පද්ධතිය ක්‍රියාවට නැංවීම", notes: [{ id: "note-7-9-0" }] },
    ],
  },
  {
    id: "topic-8",
    title: "8. දත්ත සමුදා කළමනාකරණ පද්ධති (DBMS)",
    subTopics: [
      { id: "topic-8-1", title: "8.1 සංකල්පීය Schema සැලසුම (ER)", notes: [{ id: "note-8-2-0" }] },
      { id: "topic-8-2", title: "8.2 තාර්කික Schema සැලසුම", notes: [{ id: "note-8-3-0" }] },
      { id: "topic-8-3", title: "8.3 Schema පරිවර්තනය", notes: [{ id: "note-8-4-0" }] },
      { id: "topic-8-4", title: "8.4 SQL සහ දත්ත සමුදා සංරචක", notes: [{ id: "note-8-6-0" }] },
      { id: "topic-8-5", title: "8.5 දත්ත සමුදා ප්‍රමතකරණය", notes: [{ id: "note-8-7-0" }] },
    ],
  },
  {
    id: "topic-9",
    title: "9. ක්‍රමලේඛනය සහ ගැටළු විසඳීම",
    subTopics: [
      { id: "topic-9-1", title: "9.1 ගැටළු විසඳීමේ මූලධර්ම", notes: [
        { id: "note-9-1-0" }, { id: "note-9-2-0" }, { id: "note-9-3-0" }
      ]},
      { id: "topic-9-2", title: "9.2 ක්‍රමලේඛන මූලිකාංග", notes: [
        { id: "note-9-4-0" }, { id: "note-9-5-0" }, { id: "note-9-6-0" }
      ]},
      { id: "topic-9-3", title: "9.3 Python මූලිකාංග", notes: [
        { id: "note-9-7-0" }, { id: "note-9-8-0" }, { id: "note-9-9-0" }
      ]},
      { id: "topic-9-4", title: "9.4 දත්ත ව්‍යුහ සහ ඇල්ගොරිතම", notes: [
        { id: "note-9-10-0" }, { id: "note-9-11-0" }, { id: "note-9-12-0" }, { id: "note-9-13-0" }
      ]}
    ],
  },
  {
    id: "topic-10",
    title: "10. වෙබ් සංවර්ධනය",
    subTopics: [
        { id: "topic-10-1", title: "10.1 HTML සහ CSS", notes: [{ id: "note-10-3-0" }, { id: "note-10-4-0" }, { id: "note-10-5-0" }] },
        { id: "topic-10-2", title: "10.2 ගතික වෙබ් සංවර්ධනය", notes: [{ id: "note-10-7-0" }] }
    ]
  },
  {
      id: "topic-11",
      title: "11. භාණ්ඩ වල අන්තර්ජාලය (IoT)",
      subTopics: [
        { id: "topic-11-1", title: "11.1 IoT සහ සරල යෙදුම්", notes: [{ id: "note-11-2-0" }] }
      ]
  },
  {
      id: "topic-12",
      title: "12. ව්‍යාපාර සඳහා තොරතුරු තාක්ෂණය",
      subTopics: [
          { id: "topic-12-1", title: "12.1 වෙළඳ ලෝකය තුළ ICT", notes: [{ id: "note-12-1-0" }] }
      ]
  },
  {
      id: "topic-13",
      title: "13. නව ප්‍රවණතා සහ අනාගත දිශානතීන්",
      subTopics: [
          { id: "topic-13-1", title: "13.1 නව පරිගණන මාදිලි", notes: [{ id: "note-13-3-0" }] }
      ]
  }
];

    