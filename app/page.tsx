import Image from "next/image";
import Sidebar from "./components/sidebar";
import Header from "./components/header";
import Footer from "./components/footer";
import TextType from "./components/TextType/TextType";
import SpotlightCard from "./components/SpotlightCard/SpotlightCard";
import BlurText from "./components/BlurText/BlurText";

export default function Home() {
  return (
    
    <main>
      <Sidebar />
      <Header/>
        <section id="introduction" className="introduction">
            <div className="wrapper">
              <TextType 
                text={["Op deze website kan je zien over de school roosters van de eerste jaars, tweede jaars vakken, school periodes en hoelang de opleiding duurt"]}
                typingSpeed={100}
                pauseDuration={500}
                showCursor={true}
                cursorCharacter="|"
            />
            </div>
        </section>

        <section id="subjects" className="subjects">
            <div className="wrapper">
                <div className="tekst">
                    <h2>Jaar 1</h2>
                </div>
                <div className="grid-container">
                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Nederlands</h2>
                    <p>We krijgen een uur per week Nederlands les.
                    Hierbij moet je opdrachten maken en toetsen.</p>
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Engels</h2>
                    <p>We krijgen een uur per week Engels les.<br/> Hierbij moet je opdrachten maken en toetsen.</p>
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Rekenen</h2>
                    <p>We krijgen een uur per week Rekenen/ Hierbij moet je opdrachten en toetsen maken.</p>                    
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Div</h2>
                    <p>Je krijgt 2 uur per week Div.<br/> Div staat voor digitale vaardigheden. Hierbij ga je leren hoe je met Word, Powerpiont, enz moet werken. Je krijgt opdrachten en projecten die je moet maken.</p>
                    </SpotlightCard>
                    
                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Web</h2>
                    <p>Bij dit vak ga je websites maken en leer je over hoe je websites opbouwd en maakt. Hierbij leer je over verschillende talen. Denk aan Html, Css en Javascript.</p>
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Native</h2>
                    <p>Bij dit vak leer je hoe je moet programmeren. Je leert hierbij verschillende talen zoals Python, C#.</p>
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Pra</h2>
                    <p>Bij dit vak maak je projecten met klasgenoten of in je eentje. Hierbij komt de thoerie die je heb geleerd bij web en native van pas.</p>
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Pro</h2>
                    <p>Bij dit vak leer je hoe je met mensen moet samenwerken, leer je de voorbereiding van het programmeren. Dus denk aan schetsen maken, plannen maken hoe je het gaat aanpakken. </p>
                    </SpotlightCard>

                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Mtg</h2>
                    <p>Mtg staat voor mentor gesprek hierbij heb je een gesprek met je mentor. Bijvoorbeeld hoe het met je gaat of alles op school goed gaat enz.</p>
                    </SpotlightCard>
                    
                    <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <h2>Mtu</h2>
                    <p>Bij dit vak vertelt je mentor over de belangrijke dingen. Bijvoorbeeld wanneer de toetsweek er aankomt. Hierbij moet je ook opdrachten maken. Dit heet Loopbaanoriëntatie en begeleiding.</p>
                    </SpotlightCard>
                </div>
            </div>
        </section>

        <section className="school-schedule" id="school-schedule">
            <div className="wrapper">
                <div className="grid-container-schedule">
                    <div className="school-tekst">
                        <h2>School rooster 1ste jaar</h2>
                        <div className="school-tekst-2">
                            <h2>School rooster 2de jaar</h2>
                        </div>
                    </div>
                    <div className="schedule-main">
                        <div className="schedule">
                            <Image src="/img/rooster.png" alt="Foto rooster" height="560" width="630" className="photo" />
                        </div>
                        <div className="schedule">
                            <Image src="/img/rooster2.png" alt="Foto rooster" height="560" width="630" className="photo" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="school-periods" id="school-periods">
            <div className="wrapper-space-left-right">
                <h2>School periodes</h2>
                <BlurText
                    text="De opleiding is in verschillende jaren opgedeeld, De opleiding bestaat uit 4 jaar, De jaren zijn in blokken opgedeeld. Één blok bestaat uit een half jaar." 
                    delay={150}
                    animateBy="words"
                    direction="top"
                    className="text-2xl mb-8 blur-text-custom"  
                />

                <BlurText
                    text="De eerste 3 blokken (A, B, C) dan krijg je les op school. Blok D is een half jaar stage en blok E en F heb je ook les op school. Het laaste jaar is de eindstage." 
                    delay={150}
                    animateBy="words"
                    direction="top"
                    className="text-2xl mb-8 blur-text-custom"
                />
                
                <Image src="/img/blokken.png" alt="foto blokken" height={"655"} width={"1200"} className="photo" />
            </div>
        </section>

        <section className="accelerated-trajectory" id="accelerated-trajectory">
            <div className="wrapper">
                <h2>Versneld traject</h2>
                <h6>Als je al ervaring hebt met programmeren of als je het snel onder de knie hebt. Dan kan je over de opleiding 3 jaar doen inplaats van 4 jaar.</h6>
            </div>
            
        </section>

        <section className="about-me" id="about-me">
            <div className="wrapper">
                <h2>Mijn mening over de opleiding</h2>
                <BlurText
                    text="Ik zit nu momenteel in het tweede jaar van de opleiding. Ik vind de opleiding leuk omdat, je kan alles maken wat je wilt, je gaat samen werken met klasgenoten aan projecten. Je hebt zeker doorzettings vermogen nodig omdat, je gaat veel foutmeldingen krijgen. Maar, als het uiteindelijk lukt dan is het leuk! " 
                    delay={150}
                    animateBy="words"
                    direction="top"
                    className="text-2xl mb-8 blur-text-custom"
                    
                />
            </div>
        </section>
        <Footer/>
    </main>
  );
}
