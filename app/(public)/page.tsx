import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { Link } from "@/components/ui/Link";
import { routes } from "@/lib/routes";

// Only what this release does (docs/plan/08-mvp-features.md, P5.1).
const steps = [
  { title: "Join your courses", text: "Find your courses by code or name and join them." },
  { title: "Ask and answer", text: "Post questions, answer your peers and vote on answers." },
  { title: "Share study material", text: "Upload notes and past work for others in the course." },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-h1 text-content-primary">Learn together at your university</h1>
        <p className="text-body">Ask questions and share study material in your courses.</p>
        <div className="flex flex-col gap-4 md:flex-row">
          <Link
            href={routes.register}
            variant="button"
            className={buttonVariants({ className: "md:flex-1" })}
          >
            Create account
          </Link>
          <Link
            href={routes.login}
            variant="button"
            className={buttonVariants({ variant: "secondary", className: "md:flex-1" })}
          >
            Log in
          </Link>
        </div>
      </div>
      <section aria-labelledby="how-it-works" className="flex flex-col gap-4">
        <h2 id="how-it-works" className="text-h2 text-content-primary">
          How it works
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card as="li" key={step.title} className="flex flex-col gap-2">
              <h3 className="text-h3">
                {index + 1}. {step.title}
              </h3>
              <p className="text-body-sm text-content-secondary">{step.text}</p>
            </Card>
          ))}
        </ol>
      </section>
    </div>
  );
}
