import { ArrowBigUp, CircleCheck, FileUp, MessagesSquare, Users } from "lucide-react";

import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { Link } from "@/components/ui/Link";
import { routes } from "@/lib/routes";

// Only what this release does (docs/plan/08-mvp-features.md, P5.1).
const steps = [
  { icon: Users, title: "Join your courses", text: "Find them by code or name." },
  {
    icon: MessagesSquare,
    title: "Ask and answer",
    text: "Get help from peers and vote on answers.",
  },
  { icon: FileUp, title: "Share study material", text: "Upload notes and past work." },
];

/** A picture of the product, not real data. Hidden from screen readers. */
function ExampleThread() {
  return (
    <div aria-hidden="true" className="flex w-full min-w-0 flex-col gap-3">
      <Card className="flex flex-col gap-2 border-l-4 border-l-primary">
        <p className="text-caption font-semibold text-primary-600">CS-212 · Question</p>
        <p className="text-h3">When should I use a virtual destructor?</p>
        <p className="text-body-sm text-content-secondary">
          Deleting through a base pointer skips my cleanup code.
        </p>
      </Card>
      <Card className="ml-6 flex gap-3 border-2 border-success">
        <p className="flex flex-col items-center text-body-sm font-semibold">
          <ArrowBigUp className="size-6 text-primary-600" />
          12
        </p>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="flex items-center gap-1 text-caption font-semibold text-success">
            <CircleCheck className="size-4" />
            Accepted answer
          </p>
          <p className="text-body-sm">
            Whenever you delete a derived object through a base class pointer.
          </p>
        </div>
      </Card>
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:gap-12">
      <div className="grid items-center gap-6 rounded-sheet bg-gradient-to-b from-tint-primary to-transparent px-4 py-6 md:grid-cols-2 md:gap-8 md:p-12">
        <div className="flex min-w-0 flex-col items-start gap-4">
          <p className="rounded-full border border-border bg-surface px-3 py-1 text-caption font-semibold text-content-secondary">
            Peer learning, course by course
          </p>
          <h1 className="text-display text-content-primary md:text-hero">
            Stuck on a course? <span className="text-primary-600">Ask your classmates.</span>
          </h1>
          <p className="text-body text-content-secondary">
            Ask questions, share answers and swap study material with people taking the same course.
          </p>
          <div className="flex w-full flex-wrap gap-3">
            <Link
              href={routes.register}
              variant="button"
              className={buttonVariants({
                size: "lg",
                className: "grow whitespace-nowrap md:grow-0",
              })}
            >
              Create account
            </Link>
            <Link
              href={routes.login}
              variant="button"
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className: "grow md:grow-0",
              })}
            >
              Log in
            </Link>
          </div>
        </div>
        <ExampleThread />
      </div>
      <section aria-labelledby="how-it-works" className="flex flex-col gap-4">
        <h2 id="how-it-works" className="text-h2 text-content-primary">
          How it works
        </h2>
        <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
          {steps.map(({ icon: Icon, title, text }) => (
            <Card as="li" key={title} className="flex items-start gap-3 md:flex-col">
              <span className="rounded-control bg-tint-primary p-2 text-primary-600">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-h3">{title}</h3>
                <p className="text-body-sm text-content-secondary">{text}</p>
              </div>
            </Card>
          ))}
        </ol>
      </section>
    </div>
  );
}
