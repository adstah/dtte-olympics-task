import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <Link href="/matches">
      <Button>Visit API Endpoints</Button>
    </Link>
  );
}
