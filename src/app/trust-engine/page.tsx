import { redirect } from "next/navigation";

export default function TrustEngineIndexPage() {
  // Default to candidate patch #2 which is recommended
  redirect("/trust-engine/2");
}
