import { read } from "@/lib/backend";
import { redirect } from "next/navigation";
import { MailForm } from "@/components/mail-form";
export default async function Invitations() {
  const identity = await read("auth/me");
  if (
    !identity.ok ||
    !(await identity.json()).permissions?.includes("users:manage")
  )
    redirect("/");
  return <MailForm invite />;
}
