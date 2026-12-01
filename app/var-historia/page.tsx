import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = { title: "Vår historia | Tradition vård & omsorg", description: "Berättelsen om varför Tradition grundades." };

export default function HistoryPage() {
  return <main className="information-page" id="top">
    <SiteHeader />
    <article className="section" style={{background:"#f3f0ea",color:"#17271f",paddingTop:"clamp(48px,8vw,112px)",paddingBottom:"clamp(48px,8vw,112px)"}}>
      <div className="founder-copy" style={{maxWidth:"760px",margin:"0 auto"}}>
        <p className="eyebrow">Om oss – Vår historia</p>
        <h1 style={{fontSize:"clamp(36px,6vw,64px)",lineHeight:1.12,fontWeight:400}}>“Det var de små sakerna som gjorde den stora skillnaden.”</h1>
        <p>
            När min egen mamma behövde omsorg i hemmet förstod jag värdet av
            ett gemensamt språk och av att någon såg hela hennes historia –
            leverpastejen på smörgåsen, musiken från en svunnen tid och samtalen
            om det som varit.
          </p>
          <p>
            Där föddes Tradition: ur viljan att ge fler familjer samma trygghet
            och äldre en omsorg där personlighet, värdighet och valfrihet får ta plats.
          </p>
          <div className="signature">
            <strong>Sara Krantz</strong>
            <span>Grundare, Tradition vård & omsorg</span>
          </div>
        
      </div>
    </article>
    <SiteFooter />
  </main>;
}
