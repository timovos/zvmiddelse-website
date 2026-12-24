import Link from "next/link";
import PageLayout from "@/app/components/page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Renovatie It Gryn 2027",
  description:
    "Zwembad It Gryn in Stiens wordt van 28 december 2026 t/m 4 april 2027 gerenoveerd. Bekijk de gewijzigde trainingstijden en uitwijklocaties van ZV Middelsé.",
};

export default function RenovatieItGryn2027() {
  return (
    <PageLayout>
      <section className="w-full rounded-lg bg-white/80 p-8 shadow-lg">
        <h2 className="mb-4 text-3xl font-bold text-[#1a237e]">Renovatie zwembad It Gryn</h2>
        <p className="mb-4 text-lg">
          Van 28 december 2026 t/m 4 april 2027 (week 53 t/m week 13) vinden er uitgebreide renovatiewerkzaamheden plaats in zwembad It Gryn. Hierdoor is het zwembad eerst gedeeltelijk en later volledig gesloten.
        </p>
        <p>
          Samen met BV Sport en De Skelp hebben we zo goed mogelijk gekeken naar uitwijkmogelijkheden, zodat de trainingen zoveel mogelijk door kunnen gaan.
        </p>
      </section>

      <section className="w-full rounded-lg bg-white/80 p-8 shadow-lg">
        <h2 className="mb-2 text-2xl font-bold text-[#1a237e]">Gewijzigde trainingen per 1 februari 2027</h2>

        <h3>Dinsdag</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>17:45 – 18:45 uur</strong> wordt verplaatst naar <strong>maandag 17:15 – 18:15 uur</strong> in het Kalverdijkje, Leeuwarden.
          </li>
        </ul>

        <h3>Woensdag</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>17:00 – 18:00 uur</strong> wordt verplaatst naar het <strong>doelgroepenbad</strong>. Vanaf 8 maart zoeken wij hiervoor nog een alternatief. Hier komen wij zo snel mogelijk op terug.
          </li>
          <li>
            <strong>18:00 – 19:00 uur</strong> wordt verplaatst naar <strong>donderdag 18:00 – 19:00 uur</strong> in de Bildtse Slag, St.-Annaparochie.
          </li>
          <li>
            <strong>20:30 – 21:30 uur</strong> wordt verplaatst naar <strong>woensdag 20:15 – 21:00 uur</strong> in het Kalverdijkje, Leeuwarden.
          </li>
        </ul>

        <h3>Donderdag</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Voor de training van <strong>20:30 – 21:45 uur</strong> is er helaas geen alternatief.
          </li>
        </ul>

        <h3>Vrijdag</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>20:30 – 21:45 uur</strong> wordt verplaatst naar <strong>21:00 – 22:00 uur</strong> in de Blauwe Golf, Leeuwarden.
          </li>
        </ul>

        <h3>Zaterdag</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>12:00 – 13:00 uur</strong> wordt verplaatst naar het <strong>doelgroepenbad</strong>. Op 13, 20 en 27 maart is de training van <strong>13:00 – 14:00 uur</strong> in de Bildtse Slag, St.-Annaparochie.
          </li>
        </ul>
      </section>

      <section className="w-full rounded-lg bg-white/80 p-8 shadow-lg">
        <h2 className="mb-2 text-2xl font-bold text-[#1a237e]">Vragen?</h2>
        <p>
          Levert een alternatief problemen op, bijvoorbeeld met vervoer, of heb je een vraag? <Link href="/contact-en-info#inhoud">Neem dan contact op met het bestuur</Link>.
        </p>
      </section>
    </PageLayout>
  );
}
