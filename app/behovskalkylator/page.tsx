import type { Metadata } from "next";
import { InformationPage } from "../components/InformationPage";
export const metadata: Metadata = { title: "Behovsguide | Tradition vård & omsorg", description: "Utforska personligt anpassad privat omsorg i Stockholm." };
export default function GuidePage() {
return <InformationPage title="Omsorg efter dina behov." eyebrow="Behovsguide" lead="Vi lär känna dig och utformar stödet efter ditt liv, med kontinuitet och diskretion.">
<section><h2>Personlig omsorg</h2><p>Stöd med hygien, klädsel, måltider och vardagliga rutiner.</p><a href="/personlig-hemtjanst">Läs mer om personlig omsorg</a></section>
<section><h2>Sällskap och avlastning</h2><p>Promenader, kulturupplevelser, ärenden och avlösning för närstående.</p><a href="/ledsagning-och-avlosning">Läs mer om ledsagning och avlösning</a></section>
<section><h2>En personlig plan</h2><p>Berätta för oss vilket stöd du önskar, hur ofta och vid vilka tider. Vi matchar dig med noggrant utvalda medarbetare och lämnar en individuell offert.</p><p>För godkända tjänster kan du använda eget RUT-avdrag eller dina vuxna barn kan använda sitt RUT-avdrag för omsorg i ditt hem enligt Skatteverkets villkor.</p><a href="/intresseanmalan">Boka ett personligt samtal</a></section>
</InformationPage>;
}
