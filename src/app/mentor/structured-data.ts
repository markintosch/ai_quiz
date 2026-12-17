/**
 * Structured data for the mentor landing page. Rendered both on /mentor (via
 * layout.tsx) and on the markdekock.com homepage (src/app/page.tsx), which
 * shows the same content and is the canonical URL.
 */
import {
  buildProfessionalServiceSchema,
  buildFAQSchema,
  serializeJsonLd,
} from '@/lib/seo/structured-data'
import { MDK_BASE, mdkIdentityGraph, mdkPersonRef } from '@/lib/seo/markdekock'

export const FAQ_ITEMS = [
  {
    question: 'Hoe ziet een traject er in de praktijk uit?',
    answer:
      'Dat verschilt per klant. Afhankelijk van onze eerste gesprekken en prioriteiten bepalen we samen waar behoefte aan is. Soms werk ik 2–3 weken intensief samen. Andere keren komen we 1 keer samen en werk ik bijvoorbeeld een workshop of visiedocument uit om te bespreken. Ik ben altijd bereikbaar voor kortere vragen of beslismomenten. Elk gesprek heeft een concreet doel: een openstaande vraag beantwoorden, een keuze maken of een volgende stap vastleggen.',
  },
  {
    question: 'Hoe vaak spreken we af?',
    answer:
      'Afhankelijk van de grootte en het belang van de opdracht maken we samen afspraken hoe vaak we elkaar zien — fysiek en/of online. Bij de meeste opdrachten is met name het begin veel meer fysiek en in contact met alle spelers, medewerkers en partners. Het ritme past zich aan op basis van wat er speelt.',
  },
  {
    question: 'Is dit voor de CEO/CDO/CTO/CMO zelf of voor het hele managementteam?',
    answer:
      'Het begint vaak met 1 persoon en idealiter heb ik contact met het hele team. AI is niet iets dat je half moet aanpakken binnen 1 deel van de organisatie. Waar we bijvoorbeeld eerst aan de slag gaan met marketing en sales, kan het goed zijn om een bredere workshop te houden met het hele MT — zodat iedereen op hetzelfde kennisniveau komt en de muren tussen afdelingen mogelijk ook worden geslecht door een verbindend element zoals AI. Uiteraard waar wenselijk en mogelijk.',
  },
  {
    question: 'Werkt dit ook als mijn organisatie nog nauwelijks met AI bezig is?',
    answer:
      'Juist dan. Het meeste werk zit niet in de technologie — het zit in de vraag welke richting je op wilt en hoe je dat intern voor elkaar krijgt. Daar begin je mee, ongeacht hoe ver je al bent.',
  },
  {
    question: 'Wat als we al een AI-strategie hebben?',
    answer:
      'Dan kijken we of die strategie werkt — of hij gedeeld wordt, of hij vertaald is naar keuzes die mensen daadwerkelijk maken. Een strategie op papier is iets anders dan beweging in een organisatie.',
  },
  {
    question: 'Ik weet nog niet goed wat ik nodig heb. Heeft het al zin om contact op te nemen?',
    answer:
      'Dat is precies het goede moment. De intake is er juist voor om dat samen helder te krijgen — wat er speelt, wat de echte blokkade is, en wat een zinvolle eerste stap zou zijn. Je committeert je aan niets. Als er geen match is, zeg ik dat gewoon.',
  },
  {
    question: 'Moet ik meteen een volledig traject afnemen?',
    answer:
      'Nee. We beginnen altijd met een gratis intakegesprek om te kijken of er een match is. Daarna volgt een korte verkenningsfase — zodat we snel helder krijgen wat jouw situatie vraagt. Pas dan beslissen we samen wat logisch is. Sommige trajecten lopen over drie maanden. Andere bestaan uit een reeks gerichte gesprekken. De structuur past zich aan jouw situatie aan, niet andersom.',
  },
  {
    question: 'Wat kost een traject?',
    answer:
      'Je betaalt per fase, niet voor een volledig traject vooraf. Dat wordt pas helder na het intakegesprek — afhankelijk van omvang en context. Ik zorg er altijd voor dat de stappen behapbaar zijn en voorzien van duidelijke deliverables per fase. Zo kun je te allen tijde beslissen om te stoppen als de realiteit van alle dag daarom vraagt. Je zult ook altijd de opgeleverde documenten, presentaties, data en agents bezitten. Het intakegesprek zelf is gratis en vrijblijvend.',
  },
  {
    question: 'Hoe snel kan ik starten?',
    answer:
      'Vaak kunnen we binnen 1 à 2 weken beginnen met een kick-off zodat we snel duidelijk krijgen wat de beste aanpak is. Ik werk met maximaal vijf trajecten tegelijk.',
  },
  {
    question: 'In welke sectoren heb je gewerkt?',
    answer:
      'Door mijn brede ervaring heb ik voor bijna alle sectoren gewerkt. Denk aan Automotive, Finance, Gezondheidszorg, FMCG, Overheid, Publiek/privaat, duurzaamheid en klantbeleving. Maar AI-vraagstukken voor leiders zijn sectoroverstijdend — de patronen die ik zie, herhalen zich ongeacht de branche.',
  },
  {
    question: 'Wat maakt dit anders dan een coach of consultant?',
    answer:
      'Een coach werkt aan jou als persoon. Een consultant lost een probleem op. Ik doe iets ertussenin: ik help jou als leidinggevende de juiste beslissingen nemen over een specifiek strategisch vraagstuk — en zorg dat je het daarna zelf kunt. Terwijl ik ook de stakeholders binnen jouw omgeving meeneem op de reis naar hun doelen, met de ondersteuning van AI. Want AI zelf is nooit het doel.',
  },
]

export const MENTOR_JSON_LD = serializeJsonLd([
  ...mdkIdentityGraph(),
  {
    ...buildProfessionalServiceSchema({
      name:         'AI strategie & executie | Mark de Kock',
      url:          MDK_BASE,
      description:  'Persoonlijke begeleiding voor senior leiders: van AI-ambitie naar heldere prioriteiten, intern draagvlak en een eerste use case die werkt. Fase per fase, aangepast aan jouw situatie.',
      providerName: 'Mark de Kock',
      country:      'Netherlands',
      languages:    ['nl', 'en'],
      freeIntake:   true,
    }),
    provider: mdkPersonRef,
  },
  buildFAQSchema(FAQ_ITEMS),
])
