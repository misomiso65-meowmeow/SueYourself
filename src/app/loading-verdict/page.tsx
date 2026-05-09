import { redirect } from "next/navigation";

export default function LoadingVerdictRedirect() {
  redirect("/judgment");
}
