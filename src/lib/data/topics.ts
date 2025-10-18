
import type { Topic } from "../types";

export const topics_structure: Topic[] = [
    {
      id: "topic-1",
      title: "තොරතුරු හා සන්නිවේදන තාක්ෂණයේ මූලික සංකල්ප",
      subTopics: [
        {
          id: "sub-topic-1-1",
          title: "දත්ත සහ තොරතුරු",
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
          id: "sub-topic-1-2",
          title: "දත්ත සහ තොරතුරු කළමනාකරණය සඳහා තාක්ෂණයේ අවශ්‍යතාවය",
          notes: [
            { id: "note-1-2-1" },
            { id: "note-1-2-2" },
            { id: "note-1-2-3" },
            { id: "note-1-2-4" },
            { id: "note-1-2-5" },
          ],
        },
        {
          id: "sub-topic-1-3",
          title: "පරිගණක පද්ධතියක කොටස්",
          notes: [
            { id: "note-1-3-1" },
            { id: "note-1-3-2" },
            { id: "note-1-3-3" },
            { id: "note-1-3-4" },
          ]
        },
        {
            id: "sub-topic-1-4",
            title: "තොරතුරු තාක්ෂණයේ සමාජීය බලපෑම",
            notes: [
                { id: "note-1-4-1" },
                { id: "note-1-4-2" },
            ]
        }
      ]
    },
    {
      id: "topic-2",
      title: "පරිගණකය හැඳින්වීම",
      notes: [
        { id: "note-2-1" },
        { id: "note-2-2" },
      ],
    },
    {
      id: "topic-3",
      title: "දත්ත නිරූපණය",
      subTopics: [
        {
          id: "sub-topic-3-1",
          title: "සංඛ්‍යා පද්ධති හැඳින්වීම",
          notes: [{ id: "note-3-1-1" }],
          subTopics: [
            {
              id: "sub-topic-3-2",
              title: "සංඛ්‍යා පද්ධති පරිවර්තන",
              notes: [{ id: "note-3-1-2" }],
            },
            {
              id: "sub-topic-3-3",
              title: "ලකුණ සහිත සංඛ්‍යා නිරූපණය",
              notes: [{ id: "note-3-1-3" }],
            },
          ]
        },
      ],
    },
    {
      id: "topic-4",
      title: "සංඛ්‍යාංක පරිපථ මූලධර්ම",
      notes: [
         { id: "note-4-1" },
      ]
    },
    { id: "topic-5", title: "පරිගණක මෙහෙයුම් පද්ධති" },
    {
      id: "topic-6",
      title: "දත්ත සන්නිවේදනය සහ ජාලකරණය",
       notes: [
        { id: "note-6-1" },
      ]
    },
    { id: "topic-7", title: "පද්ධති විශ්ලේෂණය සහ නිර්මාණය" },
    { id: "topic-8", title: "දත්ත සමුදා කළමනාකරණය" },
    { id: "topic-9", title: "ක්‍රමලේඛනය" },
    { id: "topic-10", title: "වෙබ් සංවර්ධනය" },
    { id: "topic-11", title: "භාණ්ඩ වල අන්තර්ජාලය (IoT)" },
    { id: "topic-12", title: "ව්‍යාපාර සඳහා තොරතුරු තාක්ෂණය" },
    { id: "topic-13", title: "නව ප්‍රවණතා සහ අනාගත දිශානතීන්" },
  ];
