import type { Paper } from "../../types";

export const paper2023: Paper = {
    id: "past-paper-2023",
    title: "2023 A/L ICT Paper",
    year: 2023,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper I",
      instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
      questions: [
         {
            id: "pq-2023-p1-2",
            questionNumber: 2,
            content: "<p>Personal information of students and their exam marks are input to a Student Information System. Marks for a subject range from 0 to 100. A student has to study a collection of compulsory and optional subjects and sit for the relevant examinations.</p><p>Which of the following are suitable data validations for the above system?</p><p>A - A presence check for the marks of all subjects taken/not taken by the student</p><p>B - A range check to check whether an input exam mark is within the range 0 and 100</p><p>C - A data type check to ensure that the input made for the telephone number of the student contains only digits</p>",
            options: [
              "A only",
              "B only",
              "A and B only",
              "A and C only",
              "B and C only"
            ],
            correctAnswer: 5,
            relatedNote: "note-1-2-4"
          }
      ]
    }
  };
