// In-memory data for mock mode. It resets when the page is reloaded.
import type { CommunityRecord, PostAuthor, ThreadState, VoteValue } from "@/lib/api/types";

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

const id = (group: number, n: number) =>
  `00000000-0000-4000-8000-${String(group).padStart(4, "0")}${String(n).padStart(8, "0")}`;

export const communityId = (n: number) => id(1, n);
export const questionId = (n: number) => id(2, n);
export const answerId = (n: number) => id(3, n);

export const people: PostAuthor[] = [
  { id: "mock-student", name: "Ayesha Khan", role: "student" },
  { id: "mock-admin", name: "Sana Noor", role: "admin" },
  { id: "mock-suspended", name: "Bilal Ahmed", role: "student" },
  { id: "p-hira", name: "Hira Malik", role: "peer_mentor" },
  { id: "p-omar", name: "Omar Farooq", role: "student" },
];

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
