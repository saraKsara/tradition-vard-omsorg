import type { Metadata } from "next";
import { InformationPage } from "../components/InformationPage";

export const metadata: Metadata = { title: "Offert och bokning | Tradition vård & omsorg", description: "Personlig offert och information om RUT för exklusiv privat omsorg hos Tradition." };

export default function BookingPage() {
  return <InformationPage title="Offert och bokning." eyebrow="Bra att veta inför starten" lead="Du bokar vår privatfinansierade omsorg direkt hos oss. Ett första samtal eller en intresseanmälan innebär ingen beställning.">
    <section><h2>Omsorg utformad efter ditt liv.</h2><p>Varje människa har unika behov, vanor och önskemål. Därför utformar vi omsorgen individuellt och lämnar en personlig offert utifrån dina förutsättningar.</p><p><a href="/intresseanmalan">Begär en personlig offert</a> eller boka ett förutsättningslöst samtal.</p></section>
      <section className="process section">
        <div className="section-heading compact">
          <p className="eyebrow">Så kommer du igång</p>
          <h2>En trygg början.</h2>
        </div>
        <div className="steps">
          <article><span>01</span><h3>Första samtalet</h3><p>Vi lyssnar på din situation, svarar på frågor och hjälper dig att se vilken lösning som passar.</p></article>
          <article><span>02</span><h3>Personlig plan</h3><p>Tillsammans planerar vi stödet utifrån behov, vanor, önskemål och praktiska förutsättningar.</p></article>
          <article><span>03</span><h3>Rätt person</h3><p>Du får en fast kontakt och ett litet team som är noga utvalt för just dig.</p></article>
        </div>
      </section>
    <section><h2>Så fungerar RUT</h2><p>Du kan använda ditt eget RUT-avdrag för godkända tjänster. Även dina vuxna barn kan använda sitt eget RUT-avdrag för omsorg i ditt hem, om de betalar för tjänsten och uppfyller Skatteverkets villkor.</p><p>RUT kan ge avdrag med upp till 50 procent av godkänd arbetskostnad. Både tjänsten och du som kund behöver uppfylla Skatteverkets villkor. Slutligt avdrag beror bland annat på ditt skatteutrymme och tidigare utnyttjat ROT och RUT.</p><p>Resor och material ger inte RUT-avdrag. Inte heller fristående ledsagning till exempelvis museum eller konsert omfattas. Om avdraget inte kan medges blir kostnaden högre än beloppet efter preliminärt RUT.</p><p><a href="https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/safungerarrutavdraget.4.64a656d113f4c7597011e41.html" target="_blank" rel="noreferrer">Läs Skatteverkets information om RUT</a>.</p></section>
    <section><h2>Inför en bokning</h2><p>Vi börjar med att prata om dina behov och vilket stöd du önskar. Därefter planerar vi innehåll, omfattning och tider tillsammans.</p><ul><li>Vilka insatser som ska utföras och när.</li><li>Pris före och efter eventuellt RUT-avdrag, moms och eventuella tillägg.</li><li>Eventuell minsta bokningstid och hur tiden debiteras.</li><li>Betalningsvillkor samt villkor för avbokning, ändring och uppsägning.</li><li>Hur vi håller kontakt och gör om dina behov förändras.</li></ul><p>Be om att få upplägget och villkoren skriftligt innan du bekräftar en beställning.</p></section>
    <section><h2>Tider och tillgänglighet</h2><p>Vilka dagar och tider vi kan hjälpa dig bestäms utifrån dina behov och vår tillgänglighet. <a href="tel:+46852512942">Ring 08-525 129 42</a> eller <a href="/intresseanmalan">lämna en intresseanmälan</a> för att prata om ett aktuellt upplägg.</p><p>Uppgifter om externa leverantörers trygghetslarm eller jour innebär inte att egen nattpatrull eller larmjour ingår i din bokning. Fråga oss vad som kan erbjudas och vem som ansvarar för respektive tjänst.</p></section>
    <section><h2>Ändra eller avboka</h2><p>Kontakta oss så snart du vet att en bokad insats behöver ändras eller avbokas. Vilka tidsfrister och eventuella kostnader som gäller framgår av villkoren för din bokning.</p></section>
  </InformationPage>;
}
