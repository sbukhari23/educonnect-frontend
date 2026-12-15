// In-memory data for mock mode. It resets when the page is reloaded.
import type { CommunityRecord, PostAuthor, ThreadState, VoteValue } from "@/lib/api/types";
import { RESOURCE_FILE_TYPES } from "@/lib/limits";

export type MockPost = {
  id: string;
  communityId: string;
  authorId: string;
  body: string;
  createdAt: string;
  editedAt: string | null;
};
export type MockQuestion = MockPost & { title: string; threadState: ThreadState };
export type MockAnswer = MockPost & {
  questionId: string;
  acceptedAt: string | null;
  votes: Record<string, VoteValue>;
};
export type MockComment = MockPost & { parentId: string };
export type MockResource = {
  id: string;
  communityId: string;
  authorId: string;
  title: string;
  description: string | null;
  status: "awaiting_file" | "published";
  file: { name: string; mimeType: string; sizeBytes: number; url: string } | null;
  createdAt: string;
  editedAt: string | null;
};

const id = (group: number, n: number) =>
  `00000000-0000-4000-8000-${String(group).padStart(4, "0")}${String(n).padStart(8, "0")}`;

export const communityId = (n: number) => id(1, n);
export const questionId = (n: number) => id(2, n);
export const answerId = (n: number) => id(3, n);
export const resourceId = (n: number) => id(5, n);

export const people: PostAuthor[] = [
  { id: "mock-student", name: "Ayesha Khan", role: "student" },
  { id: "mock-admin", name: "Sana Noor", role: "admin" },
  { id: "mock-suspended", name: "Bilal Ahmed", role: "student" },
  { id: "p-hira", name: "Hira Malik", role: "peer_mentor" },
  { id: "p-omar", name: "Omar Farooq", role: "student" },
];

export const personOf = (authorId: string): PostAuthor =>
  people.find((p) => p.id === authorId) ?? { id: authorId, name: "New member", role: "student" };

const day = (n: number) => new Date(Date.UTC(2026, 11, n, 9)).toISOString();

function community(
  n: number,
  code: string,
  name: string,
  status: CommunityRecord["status"] = "active",
): CommunityRecord {
  return {
    id: communityId(n),
    code,
    name,
    description: `Questions and study material for ${name}.`,
    status,
    createdAt: day(1),
    updatedAt: day(1),
  };
}

function post(postId: string, course: number, authorId: string, body: string, on: number) {
  return {
    id: postId,
    communityId: communityId(course),
    authorId,
    body,
    createdAt: day(on),
    editedAt: null,
  };
}

function question(
  n: number,
  course: number,
  authorId: string,
  title: string,
  body: string,
  on: number,
  threadState: ThreadState = "open",
): MockQuestion {
  return { ...post(questionId(n), course, authorId, body, on), title, threadState };
}

function seed() {
  const answers: MockAnswer[] = [
    {
      ...post(
        answerId(1),
        1,
        "p-hira",
        "The method of the **actual object** runs, chosen at run time through the vtable.\n\n```\nvirtual void draw();\n```",
        11,
      ),
      questionId: questionId(1),
      acceptedAt: day(12),
      votes: { "p-omar": 1, "mock-admin": 1 },
    },
    {
      ...post(
        answerId(2),
        1,
        "mock-student",
        "Declare the base method virtual, otherwise the base version runs.",
        12,
      ),
      questionId: questionId(1),
      acceptedAt: null,
      votes: { "p-omar": 1 },
    },
  ];
  const comments: MockComment[] = [
    {
      ...post(id(4, 1), 1, "p-omar", "Thanks, the base pointer example helped.", 12),
      parentId: answerId(1),
    },
  ];
  const sample = (
    n: number,
    course: number,
    authorId: string,
    title: string,
    description: string | null,
    file: { name: string; mimeType: string; sizeBytes: number; url: string },
    on: number,
  ): MockResource => ({
    id: resourceId(n),
    communityId: communityId(course),
    authorId,
    title,
    description,
    status: "published",
    file,
    createdAt: day(on),
    editedAt: null,
  });
  const resources: MockResource[] = [
    sample(
      1,
      1,
      "p-hira",
      "Week 3 lecture slides",
      "Inheritance and polymorphism, with the examples from class.",
      {
        name: "week-3-inheritance.pptx",
        mimeType: RESOURCE_FILE_TYPES.pptx,
        sizeBytes: 2_516_582,
        url: "/mock/sample.pdf",
      },
      9,
    ),
    sample(
      2,
      1,
      "p-omar",
      "Past paper 2025",
      null,
      {
        name: "oop-past-paper-2025.pdf",
        mimeType: RESOURCE_FILE_TYPES.pdf,
        sizeBytes: 1_153_434,
        url: "/mock/sample.pdf",
      },
      7,
    ),
    sample(
      3,
      1,
      "mock-student",
      "Inheritance diagram",
      "My summary of the class hierarchy.",
      {
        name: "hierarchy.png",
        mimeType: RESOURCE_FILE_TYPES.png,
        sizeBytes: 184_320,
        url: "/mock/sample.png",
      },
      11,
    ),
    sample(
      4,
      2,
      "p-hira",
      "Sorting cheat sheet",
      "Complexity of every sorting algorithm we cover.",
      {
        name: "sorting.pdf",
        mimeType: RESOURCE_FILE_TYPES.pdf,
        sizeBytes: 524_288,
        url: "/mock/sample.pdf",
      },
      6,
    ),
  ];
  /** userId → communityId → joinedAt. */
  const memberships: Record<string, Record<string, string>> = {
    "mock-student": { [communityId(1)]: day(2), [communityId(2)]: day(3) },
  };
  return {
    communities: [
      community(1, "CS-212", "Object Oriented Programming"),
      community(2, "CS-250", "Data Structures and Algorithms"),
      community(3, "CS-220", "Database Systems"),
      community(4, "MATH-101", "Calculus"),
      community(5, "CS-110", "Programming Fundamentals", "archived"),
    ],
    memberships,
    /** Members who are not listed above, so counts look real. */
    otherMembers: {
      [communityId(1)]: 41,
      [communityId(2)]: 57,
      [communityId(3)]: 23,
      [communityId(4)]: 12,
      [communityId(5)]: 9,
    } as Record<string, number>,
    questions: [
      question(
        1,
        1,
        "p-omar",
        "How do virtual functions work?",
        "I call the method through a base pointer and want to know which version runs.",
        10,
      ),
      question(
        2,
        1,
        "mock-student",
        "Abstract class or interface?",
        "When should I use an **abstract class** instead of an interface?",
        11,
      ),
      question(3, 1, "p-omar", "Lab 4 deadline", "Is the lab still due Friday?", 8, "closed"),
      question(4, 2, "p-hira", "Stability of heapsort", "Why is heapsort not stable?", 9),
    ],
    answers,
    comments,
    resources,
  };
}

export let db = seed();
let counter = 100;

export const nextNumber = () => ++counter;
export const nextId = () => id(9, nextNumber());

export function resetDb() {
  db = seed();
  counter = 100;
}
