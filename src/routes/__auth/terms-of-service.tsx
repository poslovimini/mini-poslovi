import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__auth/terms-of-service")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="container mx-auto sm:px-6 sm:py-12 max-w-screen-lg">
      <Card className="shadow-lg sm:rounded-2xl rounded-none sm:p-8">
        <CardHeader>
          <h1 className="text-3xl font-bold mb-2">USLOVI KORIŠTENJA</h1>
          <p className="text-[15px] text-muted-foreground">
            Dobrodošli na web sajt
            <Button variant={"link"} className="ml-1.5 h-auto p-0 text-[15px]">
              <a href="https://mini-poslovi.com">https://mini-poslovi.com</a>
            </Button>
            .
          </p>
        </CardHeader>

        <CardContent className="text-foreground/85 dark:text-foreground/70">
          <p className="text-foreground dark:text-foreground/90 leading-normal">
            Molimo Vas da pažljivo pročitate Uslove korištenja (u daljem tekstu:
            Uslovi korištenja). Korištenjem i posjećivanjem platforme Mini
            Poslovi.... i pripadajućih sadržaja, podrazumijeva se da svjesno
            prihvatate Uslove korištenja, kao i sve njegove naknadne izmjene,
            bez prethodne najave i obavijesti.
          </p>

          <SubSection name="1. Definicije" />

          <ul className="list-disc pl-8 text-[15px]">
            <li>
              <span className="font-medium mr-2 text-foreground/90">
                „Platforma”:
              </span>
              odnosi se na web sajt
              <Button
                variant={"link"}
                className="ml-1.5 h-auto p-0 text-foreground"
              >
                <a href="https://mini-posao.online">
                  https://mini-posao.online
                </a>
              </Button>
              .
            </li>
            <ListItem
              name="Korisnik"
              description="svaka osoba koja pristupa sajtu, bilo kao registrovani ili neregistrovani korisnik."
            />
            <ListItem
              name="Uslovi korištenja"
              description="odnosi se na ovaj dokument koji reguliše prava i obaveze korisnika i Operatora."
            />
            <ListItem
              name="Pružalac usluge"
              description="korisnik koji nudi svoje usluge ili poslove."
            />
            <ListItem
              name="Tražilac usluge"
              description="korisnik koji traži usluge ili poslove."
            />
            <ListItem
              name="Operator"
              description="pravno ili fizičko lice koje upravlja web sajtom www.mini-posao.online."
            />
            <ListItem
              name="Sadržaj"
              description="odnosi se na tekst, slike, oglase, poruke i druge materijale koje korisnici objavljuju na platformi."
            />
          </ul>

          <SubSection name="2. Svrha sajta" />
          <div className="flex flex-col gap-1.5 text-[15px]">
            <p>
              Platforma omogućava korisnicima da objavljuju oglase za pružanje
              ili traženje usluga i poslova. Operator djeluje isključivo kao
              tehnički posrednik koji omogućava objavljivanje oglasa i
              komunikaciju između korisnika. Operator ne odgovara, ne zapošljava
              niti posreduje u zapošljavanju korisnika i ne učestvuje u
              plaćanju, nadgledanju ili izvršenju dogovorenih poslova. Svi
              dogovori o obavljanju i plaćanju poslova sklapaju se isključivo
              između korisnika, na njihovu punu odgovornost.
            </p>

            <p>
              Svaki Korisnik je u potpunosti i isključivo odgovoran za prijavu i
              plaćanje svih poreza, doprinosa, taksi i drugih zakonskih obaveza
              koje proističu iz izvršenih poslova i ostvarenog prihoda.
              Platforma ne pruža usluge poreskog savjetovanja niti snosi bilo
              kakvu odgovornost za neispunjavanje ovih obaveza od strane
              Korisnika.
            </p>
          </div>

          <SubSection name="3. Registracija i nalozi" />
          <ul className="list-disc pl-8 text-[15px]">
            <li>
              Registracija je obavezna za objavljivanje oglasa i korištenje
              određenih funkcionalonosti.
            </li>
            <li>
              Korisnik je dužan da unese i odrzava azurnim potpune i tačne
              informacije.
            </li>
            <li>
              Korisnik je odgovoran za sigurnost svog naloga i aktivnosti koje
              se sa njega vrše.
            </li>
            <li>
              Korisnici moraju biti punoljetni (18 godina ili stariji) da bi se
              registrovali i koristili platformu.
            </li>
            <li>
              Operator ne snosi odgovornost za sadržaj unesen od strane
              korisnika, niti garantuje da su korisničke informacije tačne,
              potpune ili ažurirane.
            </li>
          </ul>

          <SubSection name="4. Odricanje od odgovornosti" />

          <ul className="list-disc pl-8 text-[15px]">
            <li>
              Operator ne garantuje tačnost informacija u oglasima kao ni rad
              stranice bez greške ili prekida.
            </li>
            <li>
              Niti pružalac, niti tražilac usluge nisu pod kontrolom platforme.
              Korisnici sarađuju na sopstvenu odgovornost.
            </li>
            <li>
              Platforma ne odgovara za bilo kakvu štetu, gubitak ili nesporazume
              koji proizađu iz korištenja sajta.
            </li>
            <li>
              Operator nije odgovoran za linkove ili sadržaj na drugim web
              stranicama.
            </li>
            <li>
              Operator ne snosi odgovornost za bilo kakve sporove, štete,
              gubitke ili nesporazume koji proisteknu iz odnosa između
              korisnika, uključujući, ali ne ograničavajući se na neizvršene
              poslove, kašnjenja, prevare ili pogrešne informacije.
            </li>
            <li>
              Operator poduzima razumne tehničke i organizacione mjere kako bi
              osigurao stabilan rad platforme, ali ne garantuje neprekidan rad
              niti odgovara za gubitak podataka, greške u radu, neovlašteni
              pristup ili tehničke poteškoće nastale usljed okolnosti van
              njegove kontrole (npr. nestanak interneta, kvar servera kod trećih
              strana, hakerski napadi koji nisu posljedica propusta operatora).
              Odgovornost operatora isključena je osim u slučajevima namjerne
              ili grube nepažnje, u skladu sa Zakonom o obligacionim odnosima
              Republike Srpske.
            </li>
            <li>
              Korisnik koristi platformu na vlastitu odgovornost i prihvata sve
              moguće rizike.
            </li>
            <li>
              Operator ne snosi odgovornost za: korištenje linkova ili sadržaja
              trećih strana koji se pojavljuju na platformi ili na koje
              platforma upućuje.
            </li>
            <li>
              Operator ne snosi odgovornost za tačnost, istinitost ili kvalitet
              recenzija, ocjena i komentara koje korisnici ostavljaju.
            </li>
          </ul>

          <SubSection name="5. Zabranjena ponašanja" />
          <p className="mb-1.5 text-foreground/90">Zabranjeno je:</p>
          <ul className="list-disc pl-8 text-[15px]">
            <li>
              Objavljivanje netačnih, uvredljivih, nezakonitih ili obmanjujućih
              oglasa;
            </li>
            <li>Lažno predstavljanje ili oponašanje drugih korisnika;</li>
            <li>Oglašavanje usluga koje krše zakone Republike Srpske i BiH;</li>
            <li>
              Objavljivanje ličnih podataka trećih lica bez njihovog pristanka;
            </li>
            <li>
              Korištenje platforme za spam, neželjenu poštu, prikupljanje
              podataka o korisnicima ili automatizovanu obradu podataka bez
              dopuštenja;
            </li>
            <li>
              Omogućavanje, učitavanje ili prenos virusa, trojanaca, malicioznog
              softvera ili drugih materijala koji ometaju rad platforme;
            </li>
            <li>
              Ometanje, narušavanje ili zaobilaženje sigurnosnih mjera
              platforme;
            </li>
            <li>
              Neovlašteno kopiranje, prilagođavanje, dekompilacija ili obrnuti
              inženjering softvera platforme;
            </li>
            <li>
              Korištenje platforme u svrhu uznemiravanja, zastrašivanja,
              zloupotrebe ili nanošenja štete drugim korisnicima ili trećim
              stranama;
            </li>
            <li>
              Korištenje platforme u bilo kakve komercijalne svrhe koje nisu
              dozvoljene;
            </li>
            <li>
              Ometanje mreža, usluga ili drugih korisnika, uključujući
              preopterećenje platforme ili nepravilnu upotrebu podrške;
            </li>
            <li>
              Pokušaji zaobilaženja mjera ograničenja pristupa ili sigurnosnih
              ograničenja platforme.
            </li>
            <li>Skripte za slanje komentara/poruka</li>
            <li>Rudarenje podataka, botove, scrapers</li>
            <li>Automatsko stvaranje korisničkih računa</li>
            <li>Sistemsko dohvaćanje podataka za baze podataka</li>
            <li>
              Zabranjeno je oglašavanje oružja, narkotika, ukradenih predmeta,
              ličnih dokumenata i drugih zabranjenih artikala.
            </li>
            <li>
              Zabranjeno je upućivanje lažnih, uvredljivih, diskriminatornih ili
              obmanjujućih informacija
            </li>
          </ul>

          <p className="mt-2.5 text-muted-foreground text-sm">
            Operator zadržava diskreciono pravo da pregleda, izmijeni ili ukloni
            bilo koji oglas koji smatra neprimjerenim, nezakonitim ili suprotnim
            pravilima platforme, bez obaveze prethodnog obavještavanja
            korisnika.
          </p>

          <SubSection name="6. Intelektualna svojina" />
          <ul className="list-disc pl-8 text-[15px]">
            <li>
              Sav sadržaj na sajtu (tekst, dizajn, logo, softver) je vlasništvo
              platforme Mini poslovi. Korisnik daje Operatoru neekskluzivnu,
              besplatnu, ograničenu licencu za objavu i promotivnu upotrebu
              sadržaja unutar platforme, bez prava na komercijalnu distribuciju
              izvan toga.
            </li>
            <li>
              Korisnik zadržava autorska prava na oglasima koje postavi ali daje
              Operatoru dozvolu da ih objavi na sajtu i djelimično koristi u
              promotivne svrhe.
            </li>
            <li>
              U slučaju da treća lica podnesu bilo kakvu tvrdnju, zahtjev, tužbu
              ili trošak (uključujući troškove pravne zastupe) zbog Sadržaja
              koji je Korisnik objavio, Korisnik se obavezuje da će preuzeti
              punu odgovornost, braniti Operatora od svih takvih tvrdnji i
              nadoknaditi Operatoru sve nastale gubitke, štete i troškove.
            </li>
            <li>
              Objavljeni sadržaj ostaje vlasništvo platforme u smislu
              prikazivanja, administracije i tehničke obrade. Ovo vlasništvo ne
              uključuje vlasništvo nad proizvodima niti učešće u trgovini između
              korisnika.
            </li>
            <li>
              Operator ne odgovara za autorska prava, zaštitne znakove ili
              sadržaj koji objavljuju korisnici i nije obavezno sudjelovati u
              eventualnim sporovima između korisnika i trećih lica.
            </li>
          </ul>

          <p className="mt-2.5 text-muted-foreground text-sm">
            Korisnik garantuje da posjeduje sva potrebna prava nad sadržajem
            koji objavljuje i da objavom ne krši autorska prava, zaštitne
            znakove ili druga prava trećih lica. U slučaju da treća lica podnesu
            zahtjev za naknadu štete zbog objavljenog sadržaja, korisnik
            preuzima punu odgovornost i obavezuje se da će nadoknaditi
            eventualnu štetu Operatoru.
          </p>

          <SubSection name="7. Privatnost podataka" />
          <div className="flex flex-col gap-1.5 text-[15px]">
            <p>
              Korištenjem ovog sajta pristajete na prikupljanje, obradu i
              pohranu vaših ličnih podataka u skladu s Politikom privatnosti.
              Operator prikuplja i obrađuje lične podatke korisnika u skladu sa
              Zakonom o zaštiti ličnih podataka Bosne i Hercegovine i Uredbom
              (EU) 2016/679 (GDPR), u mjeri u kojoj je primjenjiva.
            </p>

            <p>
              Korisnik je dužan koristiti tačne i potpune podatke prilikom
              registracije, kreiranja profila, objavljivanja oglasa i prilikom
              korištenja drugih funkcionalnosti platforme. Operator ne snosi
              odgovornost za posljedice davanja netačnih ili neistinitih
              podataka.
            </p>

            <p>
              Korisnik saglasno daje dozvolu da njegovi relevantni lični podaci
              (ime, prezime, kontakt telefon, e-mail adresa) budu korišteni
              isključivo u svrhu uspostavljanja kontakta i dogovora između
              korisnika (Pružaoca i Tražioca usluge). Korištenje platforme bez
              davanja ovih podataka nije moguće.
            </p>

            <p>
              Operator garantuje da lični podaci korisnika neće biti otkriveni
              trećim stranama, osim ako je to zakonski obavezno ili na izričit
              zahtjev korisnika. Operator ne obrađuje podatke korisnika za
              komercijalne svrhe, osim u svrhu poboljšanja funkcionisanja
              platforme i unapređenja iskustva korisnika.
            </p>
          </div>
          <p className="font-medium my-1.5">Korisnik ima pravo:</p>
          <ul className="list-disc pl-8 text-[15px]">
            <li>Pristupiti svojim podacima;</li>
            <li>
              Zahtijevati ispravku, brisanje ili ograničenje obrade svojih
              podataka;
            </li>
            <li>Tražiti da mu se dostavi koji podaci o njemu su pohranjeni.</li>
          </ul>

          <p className="mt-2.5 mb-2 text-foreground text-sm font-medium">
            Zahtjevi se podnose putem e-mail adrese:
            <Button variant={"link"} className="ml-1.5 h-auto p-0 text-sm">
              <a href="mailto:poslovimini@gmail.com">poslovimini@gmail.com</a>
            </Button>
            .
          </p>

          <div className="flex flex-col gap-1.5 text-[15px]">
            <p>
              Korisnik saglasno dozvoljava da operator koristi njegove kontakt
              podatke u svrhu obavještavanja o statusu oglasa, naprednim
              opcijama ili drugim relevantnim informacijama vezanim za
              platformu. Operator ne preuzima odgovornost ako korisnik sam
              otkrije svoje podatke trećim strana ili ih učini dostupnim.
            </p>

            <p>
              Korištenjem platforme, korisnik potvrđuje da je saglasan sa svim
              navedenim pravilima i dozvoljava obradu svojih ličnih podataka u
              opisanim okvirima.
            </p>
          </div>

          <SubSection name="8. Prekid korištenja" />

          <div className="flex flex-col gap-1.5 text-[15px] mb-1.5">
            <p>Korisnik može u svakom trenutku zatvoriti svoj nalog.</p>
            <p>Operator zadržava pravo da ukine pristup korisniku koji:</p>
          </div>

          <ul className="list-disc pl-8 text-[15px]">
            <li>krši Uslove korištenja,</li>
            <li>objavljuje nezakonit ili neprimjeren sadržaj,</li>
            <li>ometa rad platforme ili prava drugih korisnika,</li>
            <li>koristi lažne podatke ili se lažno predstavlja,</li>
            <li>bez prethodnog obavještenja.</li>
          </ul>

          <SubSection name="9. Izmjene Uslova korištenja" />
          <p className="text-[15px]">
            Zadržavamo pravo izmjene ove Politike privatnosti. Ažurirane verzije
            će biti objavljene na sajtu, a korisnici će biti obaviješteni o
            značajnim izmjenama putem e-maila ili obavještenja na sajtu.
          </p>

          <SubSection name="10. Važeći zakoni i nadležnost suda" />
          <p className="text-[15px]">
            Ovi uslovi uređuju se u skladu s važećom zakonskom regulativom
            Republike Srpske, odnosno BiH. U slučaju spora, nadležan je Osnovni
            sud u Banjaluci, osim ako zakonom nije drugačije uređeno. Stranke će
            nastojati riješiti sporove mirnim putem, uključujući medijaciju,
            prije pokretanja sudskog postupka. Ako medijacija ne uspije,
            nadležan je Osnovni sud u Banjaluci.
          </p>

          <SubSection name="11. Prigovori" />
          <p className="text-[15px] mb-2.5">
            Treća lica, korisnici i posjetioci platforme Mini Posao
            obavještavaju se da Operator, prema važećim zakonima Republike
            Srpske i BiH, ne snosi odgovornost za informacije, oglase ili
            sadržaj koji unesu korisnici platforme. Operator samo omogućava
            tehnički pristup platformi i olakšava komunikaciju između korisnika.
          </p>

          <ul className="list-disc pl-8 text-[15px]">
            <li>Operator je oslobođen odgovornosti za:</li>
            <li>pretragu i pregled sadržaja objavljenog na platformi;</li>
            <li>
              privremeno pohranjivanje sadržaja (caching) radi pravilnog
              funkcionisanja platforme;
            </li>
            <li>hosting sadržaja koji je objavio korisnik;</li>
            <li>
              eventualno omogućavanje pristupa informacijama trećih lica putem
              linkova ili drugih načina.
            </li>
          </ul>

          <p className="text-[15px] mb-2.5 mt-3.5">
            Svi eventualni sporovi ili nesporazumi koji proizlaze iz odnosa
            između korisnika rješavaju se isključivo između korisnika (Pružaoca
            i Tražioca usluge). Operator ne odgovara za štetu, gubitke ili druga
            pitanja koja proizlaze iz takvih odnosa. Za sve pravne zahtjeve
            nadležan je sud u Banjaluci. Svi zahtjevi ili upiti trećih lica mogu
            se dostaviti na e-mail
            <Button
              variant={"link"}
              className="ml-1 h-auto p-0 text-sm text-foreground"
            >
              <a href="mailto:poslovimini@gmail.com">poslovimini@gmail.com</a>
            </Button>
            . Operator će odgovoriti u najkraćem mogućem roku. Operator ne može
            omogućiti pristup ličnim podacima korisnika bez naloga nadležnog
            organa ili izričite saglasnosti vlasnika podataka. Operator zadržava
            pravo da, u slučaju kršenja pravila platforme ili zakona, pokrene
            odgovarajući sudski ili upravni postupak protiv korisnika koji je
            objavio sporan sadržaj. Takođe, Operator će odmah postupiti po
            nalogu nadležnog organa i ukloniti, izmijeniti ili obrisati oglas/e
            prema zahtjevu.
          </p>

          <SubSection name="12. Kontakt" />
          <p className="text-[15px] mb-1">
            Za sva pitanja u vezi uslova korištenja:
          </p>
          <ul>
            <li>
              📧
              <Button variant={"link"} className="h-auto p-0 ml-1.5 text-sm">
                <a href="mailto:poslovimini@gmail.com">poslovimini@gmail.com</a>
              </Button>
            </li>
            <li>
              🌐
              <Button variant={"link"} className="h-auto p-0 ml-1.5 text-sm">
                <a href="https://mini-poslovi.com">https://mini-poslovi.com</a>
              </Button>
            </li>
            <li className="text-sm text-foreground">
              📍<span className="text-sm ml-2">Banja Luka, BiH</span>
            </li>
          </ul>
        </CardContent>

        <CardFooter className="mt-8 text-sm text-muted-foreground">
          <p>© Mini Poslovi — Sva prava zadržana.</p>
        </CardFooter>
      </Card>
    </div>
  );
}

const SubSection = ({ name }: any) => (
  <h2 className="mt-4 mb-2.5 text-xl font-medium text-foreground">{name}</h2>
);

const ListItem = ({ name, description }: any) => (
  <li>
    <span className="font-medium mr-2 text-foreground/90">„{name}”:</span>
    {description}
  </li>
);
