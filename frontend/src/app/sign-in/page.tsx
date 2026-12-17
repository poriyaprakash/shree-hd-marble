import { read } from "@/lib/backend";
import { redirect } from "next/navigation";
import { AccessForm } from "@/components/access";
import { Mark } from "@/components/mark";
import { Landscape } from "@/components/landscape";
export default async function Login() {
  if ((await read("auth/me")).ok) redirect("/");
  return (
    <main className="spread">
      <section className="panel">
        <Mark />
        <div>
          <h1>Welcome back</h1>
          <AccessForm pending={false} />
        </div>
      </section>
      <Landscape />
    </main>
  );
}
