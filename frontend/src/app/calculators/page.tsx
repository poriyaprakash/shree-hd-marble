import { get, visitor } from "@/lib/catalogue";
import { Header, Footer } from "@/components/showroom";
import { Calculators } from "./tools";
export default async function Page() {
  await get("public/home");
  return (
    <>
      <Header person={await visitor()} />
      <main className="office">
        <p className="kicker">Planning tools</p>
        <h1>Material calculators</h1>
        <p>
          Estimates stay in your browser. Confirm final quantities, installation
          needs and handling weight with the showroom or your installer.
        </p>
        <Calculators />
      </main>
      <Footer />
    </>
  );
}
