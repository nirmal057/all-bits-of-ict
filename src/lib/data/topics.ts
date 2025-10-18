import type { Topic } from "../types";

export const topics_structure: Topic[] = [
    {
      id: "topic-1",
      title: "Fundamental Concepts of ICT",
      subTopics: [
        {
          id: "sub-topic-1-1",
          title: "Data and Information",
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
          title: "Need for technology for data and information management",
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
          title: "Computer System Components",
          notes: [
            { id: "note-1-3-1" },
            { id: "note-1-3-2" },
            { id: "note-1-3-3" },
            { id: "note-1-3-4" },
          ]
        },
        {
            id: "sub-topic-1-4",
            title: "Societal Impact of ICT",
            notes: [
                { id: "note-1-4-1" },
                { id: "note-1-4-2" },
            ]
        }
      ]
    },
    {
      id: "topic-2",
      title: "Introduction to Computer",
      notes: [
        { id: "note-2-1" },
        { id: "note-2-2" },
      ],
    },
    {
      id: "topic-3",
      title: "Data Representation",
      subTopics: [
        {
          id: "sub-topic-3-1",
          title: "Introduction to Number Systems",
          notes: [{ id: "note-3-1-1" }],
          subTopics: [
            {
              id: "sub-topic-3-2",
              title: "Number System Conversions",
              notes: [{ id: "note-3-1-2" }],
            },
            {
              id: "sub-topic-3-3",
              title: "Signed Number Representation",
              notes: [{ id: "note-3-1-3" }],
            },
          ]
        },
      ],
    },
    {
      id: "topic-4",
      title: "Fundamentals of Digital Circuits",
      notes: [
         { id: "note-4-1" },
      ]
    },
    { id: "topic-5", title: "Computer Operating Systems" },
    {
      id: "topic-6",
      title: "Data Communication and Networking",
       notes: [
        { id: "note-6-1" },
      ]
    },
    { id: "topic-7", title: "Systems Analysis and Design" },
    { id: "topic-8", title: "Database Management" },
    { id: "topic-9", title: "Programming" },
    { id: "topic-10", title: "Web Development" },
    { id: "topic-11", title: "Internet of Things (IOT)" },
    { id: "topic-12", title: "ICT in Business" },
    { id: "topic-13", title: "New Trends and Future Directions of ICT" },
  ];
