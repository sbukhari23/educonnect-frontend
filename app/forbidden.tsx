import { Link } from "@/components/ui/Link";
import { routes } from "@/lib/routes";

export default function Forbidden() {
  return (
    <main className="flex flex-col items-center gap-3 p-8 text-center">
      <h1 className="text-h1">You do not have access</h1>
      <p className="text-content-secondary">This page is for administrators.</p>
      <Link href={routes.home} variant="standalone">
        Back to home
      </Link>
    </main>
  );
}
