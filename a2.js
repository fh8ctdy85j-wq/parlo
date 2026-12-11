/* =====================================================================
   Parlo · Französisch A2
   Eigene Datei, damit der A1-Kurs in index.html unverändert bleibt.
   Aufbau wie in index.html:
     units:   Einheiten. id = fester Name (NIE ändern, daran hängt der Fortschritt!)
              w = Wörter "französisch|deutsch", z = Sätze "französisch|deutsch",
              g = Grammatik-Kapitel (Schlüssel aus grammar)
     grammar: Erklärung (x, HTML) + Quizfragen q: [Frage, [Antworten], richtige Nr., Erklärung]
     ref:     Infoblock je Einheit für den Lernzettel
   Beispielperson: Lena (ausgedacht).
   ===================================================================== */
window.PARLO_A2 = {
units: [
{id:"a2-son",t:"Aussprache & Hören",s:"Bindung, e muet, Nasale",c:"--s",g:["a2son"],w:`elle arrive|sie kommt an (verbunden: ä-la-riw)
les amis|die Freunde (Liaison: le-sa-mi)
nous avons|wir haben (Liaison)
très intéressant|sehr interessant (Liaison)
en été|im Sommer (Liaison)
deux ans|zwei Jahre (Liaison)
et il|und er (keine Liaison nach et)
les haricots|die Bohnen (h aspiré, keine Liaison)
en haut|oben (keine Liaison)
samedi|Samstag (gesprochen: sam'di)
maintenant|jetzt (gesprochen: main't'nant)
petit|klein (gesprochen: p'tit)
j'sais pas|weiß nicht (gesprochen)
t'as|du hast (gesprochen für tu as)
y a|es gibt (gesprochen für il y a)
faut pas|man darf nicht (gesprochen)
c'est pas grave|ist nicht schlimm
le vent|der Wind (Nasal an/en)
ils vont|sie gehen (Nasal on)
le vin|der Wein (Nasal in)
blanc|weiß (an)
blond|blond (on)
j'ai parlé|ich habe gesprochen (é geschlossen)
je parlais|ich sprach (è offen)
ils finissent|sie beenden (ss hörbar)
ils prennent|sie nehmen (nn hörbar)`,z:`Elle arrive avec elle.|Sie kommt mit ihr an.
Les amis ont deux enfants.|Die Freunde haben zwei Kinder.
Je ne sais pas.|Ich weiß nicht.
C'est pas grave.|Ist nicht schlimm.
Il y a du vent.|Es ist windig.
Ils prennent le train.|Sie nehmen den Zug.`},

{id:"a2-avant",t:"Früher & heute",s:"Zeit, Gewohnheiten, Kindheit",c:"--y",g:["a2depuis","a2imp"],w:`hier|gestern
avant-hier|vorgestern
après-demain|übermorgen
la semaine dernière|letzte Woche
l'année prochaine|nächstes Jahr
il y a deux jours|vor zwei Tagen
dans deux jours|in zwei Tagen
en ce moment|gerade, im Moment
actuellement|zurzeit (falscher Freund!)
autrefois|früher, einst
à l'époque|damals
de nos jours|heutzutage
la veille|am Tag davor
le lendemain|am Tag danach
plus tard|später
un jour|eines Tages
d'habitude|normalerweise
avoir l'habitude de|gewohnt sein zu
de plus en plus|immer mehr
de moins en moins|immer weniger
une fois par mois|einmal im Monat
la plupart des gens|die meisten Leute
la moitié|die Hälfte
une dizaine|etwa zehn
une quinzaine de jours|zwei Wochen
environ|ungefähr
augmenter|steigen
baisser|sinken
l'enfance|die Kindheit
le souvenir|die Erinnerung
se souvenir de|sich erinnern an
grandir|aufwachsen
l'école primaire|die Grundschule
le lycée|die Oberstufe
le bac|das Abitur
le jouet|das Spielzeug
le dessin animé|der Zeichentrickfilm
le/la camarade de classe|Mitschüler(in)`,z:`J'apprends le français depuis deux mois.|Ich lerne seit zwei Monaten Französisch.
Je suis arrivée il y a une semaine.|Ich bin vor einer Woche angekommen.
Quand j'étais petite, je lisais beaucoup.|Als ich klein war, habe ich viel gelesen.
Avant, je jouais au tennis.|Früher habe ich Tennis gespielt.
Je ne travaille plus au restaurant.|Ich arbeite nicht mehr im Restaurant.
J'ai lu le livre en deux jours.|Ich habe das Buch in zwei Tagen gelesen.
Le cours commence dans dix minutes.|Der Kurs beginnt in zehn Minuten.
Les prix ont augmenté de cinq pour cent.|Die Preise sind um fünf Prozent gestiegen.`},

{id:"a2-pc",t:"Passé composé",s:"Was ist passiert?",c:"--l",g:["a2pc","a2etre"],w:`j'ai eu|ich habe gehabt
j'ai été|ich bin gewesen
j'ai bu|ich habe getrunken
j'ai connu|ich habe gekannt
j'ai cru|ich habe geglaubt
j'ai dû|ich habe gemusst
j'ai lu|ich habe gelesen
j'ai pu|ich habe gekonnt
j'ai su|ich habe gewusst
j'ai vu|ich habe gesehen
j'ai voulu|ich habe gewollt
j'ai reçu|ich habe bekommen
j'ai vécu|ich habe gelebt
j'ai pris|ich habe genommen
j'ai compris|ich habe verstanden
j'ai mis|ich habe gelegt, angezogen
j'ai dit|ich habe gesagt
j'ai écrit|ich habe geschrieben
j'ai fait|ich habe gemacht
j'ai ouvert|ich habe geöffnet
j'ai offert|ich habe geschenkt
j'ai découvert|ich habe entdeckt
j'ai suivi|ich bin gefolgt, habe belegt
il a plu|es hat geregnet
il a fallu|man musste
je suis né(e)|ich bin geboren
je suis venu(e)|ich bin gekommen
je suis parti(e)|ich bin abgefahren
je suis sorti(e)|ich bin ausgegangen
je suis tombé(e)|ich bin gefallen
je suis resté(e)|ich bin geblieben
je suis rentré(e)|ich bin nach Hause gekommen
je suis devenu(e)|ich bin geworden
je me suis levé(e)|ich bin aufgestanden
je me suis réveillé(e)|ich bin aufgewacht`,z:`Elle est allée au cinéma hier.|Sie ist gestern ins Kino gegangen.
Nous nous sommes levés tôt ce matin.|Wir sind heute Morgen früh aufgestanden.
Je n'ai pas encore fini.|Ich bin noch nicht fertig.
Elle n'est jamais allée à Paris.|Sie war noch nie in Paris.
J'ai bien dormi.|Ich habe gut geschlafen.
Tu as déjà mangé ?|Hast du schon gegessen?
J'ai sorti le chien.|Ich habe den Hund rausgebracht.
J'ai passé un bon week-end.|Ich hatte ein schönes Wochenende.`},

{id:"a2-recit",t:"Erzählen",s:"Passé composé oder Imparfait?",c:"--p",g:["a2pcimp","a2pqp"],w:`soudain|plötzlich
tout à coup|auf einmal
ce jour-là|an diesem Tag
d'abord|zuerst
ensuite|danach
puis|dann
enfin|schließlich, endlich
finalement|am Ende, schließlich
au début|am Anfang
à la fin|am Ende
pendant que|während
heureusement|zum Glück
malheureusement|leider
il y avait|es gab
c'était|es war
il faisait beau|es war schönes Wetter
il pleuvait|es regnete
j'étais fatiguée|ich war müde
de bonne humeur|gut gelaunt
le téléphone a sonné|das Telefon hat geklingelt
rencontrer qn|jdn. treffen
se passer|passieren, stattfinden
arriver à qn|jdm. passieren
raconter|erzählen
une histoire|eine Geschichte
un événement|ein Ereignis
bref|kurz gesagt`,z:`Il faisait beau et j'étais de bonne humeur.|Es war schön und ich war gut gelaunt.
Je lisais quand le téléphone a sonné.|Ich las gerade, als das Telefon klingelte.
Chaque été, nous allions à la mer.|Jeden Sommer fuhren wir ans Meer.
Un été, nous sommes allés en Italie.|Einen Sommer sind wir nach Italien gefahren.
Le train était déjà parti.|Der Zug war schon abgefahren.
Tu sais ce qui m'est arrivé ?|Weißt du, was mir passiert ist?
Comment ça s'est passé ?|Wie ist es gelaufen?
Bref, c'était un super week-end !|Kurz gesagt, es war ein super Wochenende!`},

{id:"a2-futur",t:"Zukunft & Pläne",s:"futur proche, futur simple",c:"--m",g:["a2futur"],w:`je serai|ich werde sein
j'aurai|ich werde haben
j'irai|ich werde gehen
je ferai|ich werde machen
je viendrai|ich werde kommen
je verrai|ich werde sehen
je pourrai|ich werde können
je voudrai|ich werde wollen
je devrai|ich werde müssen
je saurai|ich werde wissen
j'enverrai|ich werde schicken
il faudra|man wird müssen
il pleuvra|es wird regnen
le projet|der Plan, das Projekt
prévoir|vorhersehen, planen
compter faire qc|vorhaben, etwas zu tun
avoir l'intention de|die Absicht haben
bientôt|bald
un jour|eines Tages
à l'avenir|in Zukunft
la météo|der Wetterbericht
promettre|versprechen
je te promets|ich verspreche dir`,z:`Je vais passer le DELF A2.|Ich werde das DELF A2 ablegen.
Demain, il fera beau.|Morgen wird es schön.
Je t'appellerai ce soir.|Ich rufe dich heute Abend an.
Un jour, je vivrai à Paris.|Eines Tages werde ich in Paris leben.
Quand je serai à Paris, je visiterai le Louvre.|Wenn ich in Paris bin, besuche ich den Louvre.
Je compte partir en juillet.|Ich habe vor, im Juli wegzufahren.`},

{id:"a2-cond",t:"Wünsche & Ratschläge",s:"conditionnel, si-Sätze",c:"--pe",g:["a2cond","a2si"],w:`je voudrais|ich möchte
j'aimerais|ich würde gern
je pourrais|ich könnte
je devrais|ich sollte
tu devrais|du solltest
ce serait génial|das wäre toll
il vaudrait mieux|es wäre besser
à ta place|an deiner Stelle
je te conseille de|ich rate dir
pourriez-vous m'aider ?|könnten Sie mir helfen?
ça vous dérangerait de…?|würde es Sie stören …?
ça te dirait de…?|hättest du Lust …?
on pourrait|wir könnten
et si on allait… ?|wie wär's, wenn wir … gingen?
avec plaisir|gern
bonne idée|gute Idee
ça marche|abgemacht
volontiers|gern
une autre fois|ein andermal
ça ne m'arrange pas|das passt mir nicht
si j'étais riche|wenn ich reich wäre
si j'avais le temps|wenn ich Zeit hätte
rêver de|träumen von
le rêve|der Traum`,z:`Je voudrais un renseignement.|Ich hätte gern eine Auskunft.
Tu devrais te reposer.|Du solltest dich ausruhen.
À ta place, je partirais.|An deiner Stelle würde ich gehen.
S'il fait beau demain, on ira à la plage.|Wenn es morgen schön ist, gehen wir an den Strand.
Si j'avais plus de temps, je lirais plus.|Wenn ich mehr Zeit hätte, würde ich mehr lesen.
Ça te dirait de venir ?|Hättest du Lust zu kommen?
Désolée, je ne peux pas, je dois travailler.|Tut mir leid, ich kann nicht, ich muss arbeiten.`},

{id:"a2-pron",t:"Pronomen, y & en",s:"le, lui, y, en, qui, que",c:"--s",g:["a2pron","a2yen","a2rel"],w:`je le vois|ich sehe ihn
je la vois|ich sehe sie
je les connais|ich kenne sie (Pl.)
je lui téléphone|ich rufe ihn/sie an
je leur écris|ich schreibe ihnen
j'y vais|ich gehe hin
j'y pense|ich denke daran
on y va|los geht's
j'en veux|ich will davon
j'en ai deux|ich habe zwei davon
je n'en ai pas besoin|ich brauche es nicht
je pense à lui|ich denke an ihn
je parle de toi|ich spreche über dich
ressembler à|ähnlich sehen
répondre à|antworten
plaire à|gefallen
ça me plaît|das gefällt mir
celui-ci|dieser hier
celle-là|die da
le mien|meiner
la tienne|deine
c'est à moi|das gehört mir
quelqu'un|jemand
quelque chose|etwas
quelque part|irgendwo
tout le monde|alle
chacun|jeder
plusieurs|mehrere
quelque chose d'intéressant|etwas Interessantes
rien de spécial|nichts Besonderes`,z:`Tu vois Sophie ? Oui, je la vois.|Siehst du Sophie? Ja, ich sehe sie.
Je lui ai téléphoné hier.|Ich habe ihn gestern angerufen.
Tu vas à Lyon ? Oui, j'y vais.|Fährst du nach Lyon? Ja, ich fahre hin.
Tu as des sœurs ? J'en ai une.|Hast du Schwestern? Ich habe eine.
Je vais le faire demain.|Ich mache es morgen.
J'ai une amie qui habite à Lyon.|Ich habe eine Freundin, die in Lyon wohnt.
Le livre que je lis est génial.|Das Buch, das ich lese, ist genial.
La ville où j'habite est calme.|Die Stadt, in der ich wohne, ist ruhig.`},

{id:"a2-portrait",t:"Menschen beschreiben",s:"Aussehen, Charakter, vergleichen",c:"--y",g:["a2comp","a2adv"],w:`de taille moyenne|mittelgroß
mince|schlank
musclé(e)|muskulös
les cheveux longs|lange Haare
les cheveux courts|kurze Haare
les cheveux bouclés|lockige Haare
les cheveux raides|glatte Haare
les yeux marron|braune Augen
porter des lunettes|eine Brille tragen
la barbe|der Bart
avoir l'air fatigué|müde aussehen
drôle|lustig
sérieux, sérieuse|ernst
ouvert(e)|offen
timide|schüchtern
patient(e)|geduldig
travailleur, travailleuse|fleißig
paresseux, paresseuse|faul
généreux, généreuse|großzügig
curieux, curieuse|neugierig
créatif, créative|kreativ
honnête|ehrlich
organisé(e)|ordentlich
têtu(e)|stur
jaloux, jalouse|eifersüchtig
ambitieux, ambitieuse|ehrgeizig
fiable|zuverlässig
meilleur(e)|besser
mieux|besser (Adverb)
le meilleur|der Beste`,z:`Elle a les cheveux longs et les yeux verts.|Sie hat lange Haare und grüne Augen.
Il a l'air fatigué.|Er sieht müde aus.
Le train est moins cher que l'avion.|Der Zug ist billiger als das Flugzeug.
Elle est aussi grande que moi.|Sie ist so groß wie ich.
C'est ma meilleure amie.|Das ist meine beste Freundin.
Elle chante mieux que moi.|Sie singt besser als ich.
Elle parle couramment français.|Sie spricht fließend Französisch.`},

{id:"a2-sentiments",t:"Gefühle & Beziehungen",s:"sich freuen, ärgern, vermissen",c:"--l",g:["a2subj"],w:`ravi(e)|begeistert
déçu(e)|enttäuscht
inquiet, inquiète|besorgt
énervé(e)|genervt
fâché(e)|verärgert
surpris(e)|überrascht
épuisé(e)|erschöpft
débordé(e)|überlastet
ça me fait plaisir|das freut mich
j'ai hâte|ich freue mich darauf
j'en ai marre|ich hab's satt
ça m'énerve|das nervt mich
je m'ennuie|ich langweile mich
ne t'inquiète pas|mach dir keine Sorgen
qu'est-ce qui ne va pas ?|was ist los?
je suis là pour toi|ich bin für dich da
faire la connaissance de|kennenlernen
tomber amoureux de|sich verlieben in
être en couple|in einer Beziehung sein
célibataire|Single
se disputer|sich streiten
se réconcilier|sich versöhnen
s'entendre bien avec|sich gut verstehen mit
faire confiance à|vertrauen
tu me manques|ich vermisse dich
le/la colocataire|Mitbewohner(in)
la demi-sœur|die Halbschwester
l'aîné(e)|der/die Älteste`,z:`J'ai hâte de te voir !|Ich freue mich darauf, dich zu sehen!
Je suis contente que tu viennes.|Ich freue mich, dass du kommst.
Il faut que je parte.|Ich muss gehen.
Tu as l'air triste.|Du siehst traurig aus.
Tu me manques.|Ich vermisse dich.
Je m'entends bien avec mes parents.|Ich verstehe mich gut mit meinen Eltern.
Ça va aller.|Das wird schon.`},

{id:"a2-logement",t:"Wohnen & Haushalt",s:"Wohnung, Umzug, Probleme",c:"--p",g:["a2imper"],w:`le studio|die Einzimmerwohnung
la colocation|die WG
la résidence universitaire|das Studentenwohnheim
meublé(e)|möbliert
le loyer|die Miete
charges comprises|warm (inkl. Nebenkosten)
la caution|die Kaution
le garant|der Bürge
lumineux, lumineuse|hell
disponible|verfügbar
déménager|umziehen
emménager|einziehen
le carton|der Umzugskarton
l'assurance habitation|die Hausratversicherung
le chauffage|die Heizung
il y a une fuite d'eau|es läuft Wasser aus
l'évier est bouché|die Spüle ist verstopft
les voisins font du bruit|die Nachbarn sind laut
faire le ménage|putzen
faire la vaisselle|abwaschen
faire la lessive|Wäsche waschen
passer l'aspirateur|staubsaugen
ranger|aufräumen
sortir la poubelle|den Müll rausbringen
arroser les plantes|die Pflanzen gießen
la prise|die Steckdose
la serrure|das Schloss`,z:`Je cherche une chambre en colocation.|Ich suche ein WG-Zimmer.
Le loyer est de 600 euros charges comprises.|Die Miete beträgt 600 Euro warm.
Est-ce que je pourrais visiter l'appartement ?|Könnte ich die Wohnung besichtigen?
Le chauffage ne marche pas.|Die Heizung funktioniert nicht.
Je fais la vaisselle et je sors la poubelle.|Ich spüle und bringe den Müll raus.
Donne-moi ton numéro !|Gib mir deine Nummer!`},

{id:"a2-cuisine",t:"Kochen & Reklamieren",s:"Rezepte, online bestellen",c:"--m",g:["a2neg"],w:`la recette|das Rezept
les ingrédients|die Zutaten
couper|schneiden
éplucher|schälen
mélanger|verrühren
ajouter|hinzufügen
faire cuire|garen, kochen
faire bouillir|aufkochen
verser|gießen
la poêle|die Pfanne
la casserole|der Topf
le four|der Ofen
la farine|das Mehl
une pincée de sel|eine Prise Salz
cru(e)|roh
cuit(e)|gekocht
c'est en promo|das ist im Angebot
une bonne affaire|ein Schnäppchen
ça vaut le coup|das lohnt sich
commander en ligne|online bestellen
la livraison|die Lieferung
le colis|das Paket
rembourser|erstatten
abîmé(e)|beschädigt
échanger|umtauschen
le ticket de caisse|der Kassenbon
en coton|aus Baumwolle
en cuir|aus Leder
un pot de confiture|ein Glas Marmelade
un sachet|eine Tüte`,z:`Mélanger la farine et les œufs.|Mehl und Eier verrühren.
Ajouter un demi-litre de lait.|Einen halben Liter Milch hinzufügen.
Je n'ai pas reçu ma commande.|Ich habe meine Bestellung nicht bekommen.
Je voudrais être remboursée.|Ich möchte mein Geld zurück.
Je n'ai que dix euros.|Ich habe nur zehn Euro.
Je ne bois ni café ni thé.|Ich trinke weder Kaffee noch Tee.
Il n'y a aucun problème.|Es gibt überhaupt kein Problem.`},

{id:"a2-sante",t:"Gesundheit & Sport",s:"Symptome, Arzt, Training",c:"--pe",g:["a2gerondif"],w:`j'ai mal à la gorge|ich habe Halsschmerzen
j'ai mal au ventre|ich habe Bauchschmerzen
j'ai mal au dos|ich habe Rückenschmerzen
j'ai de la fièvre|ich habe Fieber
je tousse|ich huste
j'ai le nez qui coule|meine Nase läuft
j'ai la nausée|mir ist übel
je suis enrhumé(e)|ich bin erkältet
je me suis cassé le bras|ich habe mir den Arm gebrochen
je me suis tordu la cheville|ich habe mir den Knöchel verstaucht
l'ordonnance|das Rezept (Arzt)
l'arrêt maladie|die Krankschreibung
la prise de sang|die Blutabnahme
manger équilibré|ausgewogen essen
gérer son stress|mit Stress umgehen
être en forme|fit sein
la salle de sport|das Fitnessstudio
s'entraîner|trainieren
la musculation|das Krafttraining
s'étirer|sich dehnen
transpirer|schwitzen
avoir des courbatures|Muskelkater haben
le poignet|das Handgelenk
le muscle|der Muskel
la peau|die Haut`,z:`Depuis quand avez-vous ces symptômes ?|Seit wann haben Sie diese Symptome?
Je vais vous faire une ordonnance.|Ich stelle Ihnen ein Rezept aus.
Il faut que tu te reposes.|Du musst dich ausruhen.
Bois beaucoup d'eau.|Trink viel Wasser.
J'ai des courbatures partout !|Ich habe überall Muskelkater!
J'écoute de la musique en courant.|Ich höre beim Laufen Musik.`},

{id:"a2-voyage",t:"Reisen & Umwelt",s:"buchen, Probleme, Natur",c:"--s",g:["a2konn"],w:`le séjour|der Aufenthalt
le trajet|die Fahrt, Strecke
la destination|das Reiseziel
le paysage|die Landschaft
réserver un vol|einen Flug buchen
le covoiturage|die Mitfahrgelegenheit
l'auberge de jeunesse|die Jugendherberge
la demi-pension|die Halbpension
l'enregistrement|der Check-in
la carte d'embarquement|die Bordkarte
le bagage à main|das Handgepäck
décoller|abheben
atterrir|landen
j'ai raté mon train|ich habe meinen Zug verpasst
mon vol a été annulé|mein Flug wurde gestrichen
tomber en panne|eine Panne haben
les bouchons|der Stau
rendre visite à qn|jdn. besuchen
le permis de conduire|der Führerschein
la douane|der Zoll
le décalage horaire|die Zeitverschiebung
il fait doux|es ist mild
il fait lourd|es ist schwül
il gèle|es friert
la côte|die Küste
le fleuve|der Fluss (ins Meer)
la pollution|die Verschmutzung
le réchauffement climatique|die Erderwärmung
trier les déchets|Müll trennen
le gaspillage|die Verschwendung`,z:`L'été dernier, je suis partie à Nice.|Letzten Sommer bin ich nach Nizza gefahren.
On a raté le train, mais on a pris le suivant.|Wir haben den Zug verpasst, aber den nächsten genommen.
Je rends visite à ma grand-mère.|Ich besuche meine Oma.
Comme il pleuvait, je suis restée à la maison.|Da es regnete, bin ich zu Hause geblieben.
Le train est en retard à cause de la neige.|Der Zug hat wegen des Schnees Verspätung.
Il fait froid, pourtant je sors.|Es ist kalt, trotzdem gehe ich raus.
Je prends le vélo pour protéger l'environnement.|Ich nehme das Rad, um die Umwelt zu schützen.`},

{id:"a2-travail",t:"Studium, Arbeit & Geld",s:"Uni, Bewerbung, Bank",c:"--y",g:["a2verbprep"],w:`le semestre à l'étranger|das Auslandssemester
l'université partenaire|die Partneruni
postuler|sich bewerben
la date limite|die Frist
le cours magistral|die Vorlesung
les travaux dirigés|die Übung
l'exposé|das Referat
passer un examen|eine Prüfung ablegen
réussir un examen|eine Prüfung bestehen
rater un examen|durchfallen
la bourse|das Stipendium
s'inscrire|sich einschreiben
le CV|der Lebenslauf
la lettre de motivation|das Anschreiben
l'entretien d'embauche|das Vorstellungsgespräch
le stage|das Praktikum
à temps partiel|in Teilzeit
le salaire|das Gehalt
la réunion|die Besprechung
être en télétravail|im Homeoffice sein
le compte courant|das Girokonto
le compte épargne|das Sparkonto
épargner|sparen
le prêt|das Darlehen
le taux d'intérêt|der Zinssatz
le virement|die Überweisung
le relevé de compte|der Kontoauszug
le solde|der Kontostand
les dépenses|die Ausgaben
la facture|die Rechnung`,z:`J'ai réussi mon examen !|Ich habe meine Prüfung bestanden!
Je voudrais faire un semestre à l'étranger.|Ich würde gern ein Auslandssemester machen.
Je travaille vingt heures par semaine.|Ich arbeite zwanzig Stunden pro Woche.
Je suis organisée et fiable.|Ich bin organisiert und zuverlässig.
J'ai décidé de passer le DELF A2.|Ich habe beschlossen, das DELF A2 abzulegen.
J'attends le bus.|Ich warte auf den Bus.`},

{id:"a2-loisirs",t:"Freizeit, Medien & Feste",s:"Bücher, Filme, Meinung",c:"--l",g:["a2indir"],w:`le roman policier|der Krimi
le tome|der Band
le personnage principal|die Hauptfigur
l'intrigue|die Handlung
captivant(e)|fesselnd
en VO|in Originalsprache
la saison|die Staffel
ça parle de…|es geht um …
ça se passe à Paris|es spielt in Paris
l'exposition|die Ausstellung
le tableau|das Gemälde
la pièce de théâtre|das Theaterstück
on se retrouve où ?|wo treffen wir uns?
je ne suis pas dispo|ich habe keine Zeit
les réseaux sociaux|die sozialen Netzwerke
suivre qn|jdm. folgen
l'actualité|die Nachrichten
le réveillon|das Festessen (Heiligabend/Silvester)
la galette des rois|der Dreikönigskuchen
les bonnes résolutions|die guten Vorsätze
le feu d'artifice|das Feuerwerk
à mon avis|meiner Meinung nach
qu'est-ce que tu en penses ?|was hältst du davon?
tu as raison|du hast recht
tu as tort|du hast unrecht
au contraire|im Gegenteil
je ne suis pas d'accord|ich bin anderer Meinung`,z:`Ce livre m'a plu parce que l'histoire est captivante.|Das Buch hat mir gefallen, weil die Geschichte fesselnd ist.
Ça te dit d'aller voir une expo samedi ?|Hast du Lust, Samstag in eine Ausstellung zu gehen?
On se donne rendez-vous devant le musée.|Wir treffen uns vor dem Museum.
Elle dit qu'elle est fatiguée.|Sie sagt, dass sie müde ist.
Il me demande si je viens.|Er fragt mich, ob ich komme.
Je ne sais pas où il habite.|Ich weiß nicht, wo er wohnt.`},

{id:"a2-ecrire",t:"Mails & Texte schreiben",s:"einladen, danken, entschuldigen",c:"--m",g:["a2mail"],w:`cher, chère|lieber, liebe
Madame, Monsieur|Sehr geehrte Damen und Herren
merci pour ton message|danke für deine Nachricht
ça fait longtemps|lange nicht gesehen
je vous écris au sujet de|ich schreibe Ihnen wegen
suite à votre annonce|bezugnehmend auf Ihre Anzeige
je me permets de vous contacter|ich erlaube mir, Sie zu kontaktieren
j'attends ta réponse|ich warte auf deine Antwort
écris-moi vite|schreib mir bald
dans l'attente de votre réponse|in Erwartung Ihrer Antwort
je vous remercie par avance|ich danke Ihnen im Voraus
bises|Küsschen (Gruß)
grosses bises|liebe Grüße
je t'embrasse|ich umarme dich (Gruß)
cordialement|mit freundlichen Grüßen
bien cordialement|mit herzlichen Grüßen
l'invitation|die Einladung
apporter|mitbringen
réviser|lernen, wiederholen (für Prüfung)
libre|frei
pour me faire pardonner|als Wiedergutmachung
encore pardon|nochmal Entschuldigung
l'accueil|der Empfang, die Gastfreundschaft
progresser|Fortschritte machen
encore merci pour tout|nochmal danke für alles`,z:`Merci beaucoup pour ton invitation !|Vielen Dank für deine Einladung!
Bien sûr, je viendrai à ta fête samedi.|Natürlich komme ich Samstag zu deiner Party.
Est-ce que je peux apporter quelque chose ?|Kann ich etwas mitbringen?
Malheureusement, je ne peux pas venir vendredi.|Leider kann ich Freitag nicht kommen.
On pourrait aller au cinéma le week-end prochain ?|Wir könnten nächstes Wochenende ins Kino gehen?
Je suis vraiment désolée pour hier.|Es tut mir wirklich leid wegen gestern.
Je vous écris au sujet de votre annonce.|Ich schreibe Ihnen wegen Ihrer Anzeige.
Je vous remercie par avance de votre réponse.|Ich danke Ihnen im Voraus für Ihre Antwort.`},

{id:"a2-delf",t:"DELF A2",s:"Prüfung, typische Fehler",c:"--pe",g:["a2delf","a2fehler"],w:`l'entretien dirigé|das gelenkte Gespräch
le monologue suivi|der kurze Vortrag
l'exercice en interaction|das Rollenspiel
la compréhension de l'oral|das Hörverstehen
la compréhension des écrits|das Leseverstehen
la production écrite|das Schreiben
je vais vous parler de…|ich erzähle Ihnen von …
pour conclure|zum Schluss
comment dire…|wie soll ich sagen …
c'est une bonne question|das ist eine gute Frage
vous pouvez reformuler ?|können Sie das anders sagen?
je vous appelle au sujet de…|ich rufe wegen … an
c'est très gentil de ta part|das ist sehr lieb von dir
je ne l'ai pas fait exprès|das war keine Absicht
éventuellement|möglicherweise (falscher Freund!)
la librairie|die Buchhandlung
la cave|der Keller
le car|der Reisebus
sensible|empfindlich
brave|mutig
blesser|verletzen
le conseil|der Rat
rester|bleiben
la location|die Vermietung, Miete
le stage|das Praktikum
présentez-vous|stellen Sie sich vor
le sujet|das Thema
la note|die Note, die Rechnung`,z:`Qu'est-ce que vous faites dans la vie ?|Was machen Sie beruflich?
Parlez-moi de votre famille.|Erzählen Sie mir von Ihrer Familie.
Pourquoi apprenez-vous le français ?|Warum lernen Sie Französisch?
Vous avez déjà voyagé en France ?|Sind Sie schon mal nach Frankreich gereist?
Je vais vous parler de mes dernières vacances.|Ich erzähle Ihnen von meinem letzten Urlaub.
Je voudrais un aller-retour pour Lyon.|Ich hätte gern eine Hin- und Rückfahrt nach Lyon.
Les charges sont comprises ?|Sind die Nebenkosten inklusive?`,mini:[
["type","Hier, Sophie ___ (aller) au cinéma.","est allée"],
["mc","Nous ___ (se lever) tôt ce matin.",["nous sommes levés","avons levé","nous avons levés"],0],
["mc","Quand j'___ (être) petite, j'___ (habiter) à la campagne.",["étais · habitais","ai été · ai habité","serais · habiterais"],0],
["mc","Je ___ (lire) quand le téléphone ___ (sonner).",["lisais · a sonné","ai lu · sonnait","lisais · sonnait"],0],
["type","Demain, il ___ (faire) beau.","fera"],
["type","Si j'avais le temps, je ___ (voyager) plus.","voyagerais"],
["type","S'il pleut, nous ___ (rester) à la maison. (Futur)","resterons"],
["type","Tu as vu Paul ? Oui, je ___ ai vu hier.","l'"],
["type","Tu parles à tes parents ? Oui, je ___ parle.","leur"],
["type","Tu vas à Lyon ? Oui, j'___ vais.","y"],
["type","Tu as des sœurs ? Oui, j'___ ai une.","en"],
["type","Le livre ___ je lis est génial.","que"],
["type","J'ai une amie ___ habite à Paris.","qui"],
["mc","Paris est ___ grand ___ Lyon.",["plus · que","plus · de","aussi · comme"],0],
["type","C'est ma ___ amie. (bon, Superlativ)","meilleure"],
["mc","Elle parle ___ français.",["couramment","courant","courantement"],0],
["mc","Ich habe nur 5 Euro.",["Je n'ai que cinq euros.","Je n'ai pas que cinq euros.","J'ai seulement que cinq euros."],0],
["mc","Ich lerne seit drei Monaten Französisch.",["J'apprends le français depuis trois mois.","J'ai appris le français depuis trois mois.","J'apprends le français il y a trois mois."],0],
["mc","Ich bin vor einer Woche angekommen.",["Je suis arrivée il y a une semaine.","Je suis arrivée depuis une semaine.","J'ai arrivé il y a une semaine."],0],
["mc","Il me demande : « Tu viens ? » → indirekt",["Il me demande si je viens.","Il me demande que je viens.","Il me demande est-ce que je viens."],0],
["type","Il faut que tu ___ (être) à l'heure.","sois"],
["mc","Du solltest dich ausruhen.",["Tu devrais te reposer.","Tu dois te reposer.","Tu devras te reposer."],0],
["mc","Ich vermisse dich.",["Tu me manques.","Je te manque.","Je manque toi."],0],
["mc","Gib es mir! (le)",["Donne-le-moi !","Donne-moi-le !","Me le donne !"],0],
["mc","Ich habe die Prüfung bestanden.",["J'ai réussi l'examen.","J'ai passé l'examen.","Je suis réussie l'examen."],0]
]}
],

grammar: {
a2son:{t:"Aussprache auf A2",s:"Bindung, e muet, Nasale, Zeiten hören",x:`<table><tr><td>Enchaînement</td><td>Endkonsonant wird an den nächsten Vokal gebunden: elle arrive (ä-la-riw) · avec elle</td></tr><tr><td>Liaison immer</td><td>Artikel/Pronomen + Nomen/Verb: les amis, nous avons, ils ont · nach kurzen Wörtern: très intéressant, en été · Zahlen: deux ans</td></tr><tr><td>Liaison nie</td><td>nach et · vor h aspiré: les | haricots, en | haut · nach Nomen im Singular</td></tr><tr><td>e muet</td><td>fällt oft weg: samedi → sam'di · petit → p'tit · je ne sais pas → j'sais pas</td></tr><tr><td>Gesprochen</td><td>tu as → t'as · il y a → y a · il ne faut pas → faut pas · ne fällt fast immer weg: C'est pas grave.</td></tr><tr><td>é oder è?</td><td>j'ai parlé (é, geschlossen) · je parlais (è, offen)</td></tr><tr><td>Drei Nasale</td><td>an/en (vent) · on (vont) · in/ain/un (vin)</td></tr><tr><td>-ent ist stumm</td><td>ils parlent = il parle · aber ils finissent, ils prennent: Plural hörbar</td></tr><tr><td>Satzmelodie</td><td>Aussage: fällt · Ja/Nein-Frage: steigt</td></tr></table>`,q:[["Wo gibt es eine Liaison?",["les amis","et il","les haricots"],0,"Artikel + Nomen mit Vokal: Liaison."],["Wie spricht man samedi meistens?",["sam'di","sa-me-di","sam-di-e"],0,"Das e muet fällt weg."],["Was bedeutet „t'as“?",["tu as","tu es","ta"],0,"Gesprochen für tu as."],["Wo hört man den Plural?",["ils prennent","ils parlent","ils mangent"],0,"Bei prennent hört man nn."]]},
a2mail:{t:"Mails & Nachrichten",s:"Anrede, Einstieg, Schluss, Gruß",x:`<table><tr><td></td><td><b>informell (tu)</b></td><td><b>formell (vous)</b></td></tr><tr><td>Anrede</td><td>Salut Léa, · Coucou ! · Cher Paul, / Chère Marie,</td><td>Madame, Monsieur, · Bonjour Madame Roux,</td></tr><tr><td>Einstieg</td><td>Merci pour ton message ! · Ça fait longtemps !</td><td>Je vous écris au sujet de … · Suite à votre annonce, …</td></tr><tr><td>Schluss</td><td>J'attends ta réponse ! · À bientôt !</td><td>Dans l'attente de votre réponse, … · Je vous remercie par avance.</td></tr><tr><td>Gruß</td><td>Bises · Bisous · À plus</td><td>Cordialement · Bien cordialement</td></tr></table><p><b>DELF A2:</b> 2 Texte mit je mind. 60 Wörtern: (1) etwas erzählen, (2) auf eine Nachricht antworten (einladen, danken, entschuldigen, ablehnen, um etwas bitten).</p>`,q:[["Formelle Anrede:",["Madame, Monsieur,","Salut,","Coucou !"],0,"Formell: Madame, Monsieur."],["Gruß an eine Vermieterin:",["Cordialement","Bises","À plus"],0,"Formell: Cordialement."],["Ich schreibe Ihnen wegen …",["Je vous écris au sujet de …","Je t'écris pour …","Je vous écris à cause que …"],0,"au sujet de = wegen."],["Wie viele Wörter braucht ein DELF-A2-Text mindestens?",["60","40","100"],0,"Je mindestens 60 Wörter."]]},
a2depuis:{t:"depuis, il y a, pendant",s:"Zeitangaben richtig benutzen",x:`<table><tr><td>depuis + Präsens</td><td>seit (dauert noch an): J'apprends le français depuis deux mois.</td></tr><tr><td>il y a + Passé composé</td><td>vor (abgeschlossen): Je suis arrivée il y a une semaine.</td></tr><tr><td>pendant</td><td>lang, während: J'ai travaillé pendant trois ans.</td></tr><tr><td>en</td><td>innerhalb von: J'ai lu le livre en deux jours.</td></tr><tr><td>dans</td><td>in (Zukunft): dans dix minutes</td></tr><tr><td>pour</td><td>für (geplant): Je pars pour six mois.</td></tr></table><p>Typischer Fehler: <s>J'ai appris le français depuis deux mois</s> → J'apprends le français depuis deux mois.</p>`,q:[["Ich lerne seit drei Monaten Französisch.",["J'apprends le français depuis trois mois.","J'ai appris le français depuis trois mois.","J'apprends le français il y a trois mois."],0,"depuis + Präsens, weil es noch andauert."],["Ich bin vor einer Woche angekommen.",["Je suis arrivée il y a une semaine.","Je suis arrivée depuis une semaine.","Je suis arrivée dans une semaine."],0,"il y a = vor, abgeschlossen."],["Le cours commence ___ dix minutes.",["dans","en","il y a"],0,"dans = in (Zukunft)."],["J'ai lu le livre ___ deux jours.",["en","dans","depuis"],0,"en = innerhalb von, wie lange man braucht."]]},
a2imp:{t:"Imparfait",s:"Wie es früher war",x:`<p><b>Bildung:</b> nous-Form ohne -ons + <b>-ais, -ais, -ait, -ions, -iez, -aient</b></p><table><tr><td>parler</td><td>nous parlons → je parlais, ils parlaient</td></tr><tr><td>finir</td><td>nous finissons → je finissais</td></tr><tr><td>faire</td><td>nous faisons → je faisais</td></tr><tr><td>être (Ausnahme)</td><td>j'étais, tu étais, il était, nous étions</td></tr></table><p>Wichtig: il y avait (es gab) · il faisait beau · c'était (es war) · je mangeais (e bleibt vor a).</p><p>Gebrauch: Beschreibung und Gewohnheiten früher: Quand j'étais petite, j'habitais à la campagne.</p>`,q:[["Quand j'___ (être) petite, j'habitais à la campagne.",["étais","été","serais"],0,"être → ét- + -ais."],["Avant, nous ___ (jouer) au tennis.",["jouions","jouons","jouerons"],0,"Imparfait: -ions."],["Es gab viele Leute.",["Il y avait beaucoup de monde.","Il y a eu beaucoup de monde.","Il était beaucoup de monde."],0,"il y avait = es gab."],["Je ___ (manger) souvent des crêpes.",["mangeais","mangais","mangé"],0,"e bleibt vor a: mangeais."]]},
a2pc:{t:"Passé composé komplett",s:"Partizipien und Verneinung",x:`<p>avoir/être im Präsens + Partizip.</p><table><tr><td>-er → -é</td><td>parlé, mangé</td></tr><tr><td>-ir → -i</td><td>fini, dormi, parti</td></tr><tr><td>-re → -u</td><td>attendu, vendu, perdu</td></tr><tr><td>auf -u</td><td>eu, bu, connu, lu, pu, su, vu, voulu, venu, reçu, vécu</td></tr><tr><td>-is / -it</td><td>pris, mis, dit, écrit, fait</td></tr><tr><td>Sonderformen</td><td>été, né, mort, ouvert, offert</td></tr></table><p><b>Verneinung</b> um das Hilfsverb: Je n'ai pas mangé. · Elle n'est jamais allée à Paris.</p><p><b>Kurze Adverbien</b> zwischen Hilfsverb und Partizip: J'ai bien dormi. · Tu as déjà mangé ?</p>`,q:[["J'ai ___ (lire) ce livre.",["lu","lit","lisé"],0,"lire → lu."],["Nous avons ___ (prendre) le train.",["pris","prendu","prit"],0,"prendre → pris."],["Ich habe nicht gegessen.",["Je n'ai pas mangé.","Je n'ai mangé pas.","Je ne pas ai mangé."],0,"ne … pas umschließt das Hilfsverb."],["Tu as ___ fini ?",["déjà","jamais","encore pas"],0,"déjà steht zwischen Hilfsverb und Partizip."],["Elle a ___ (ouvrir) la fenêtre.",["ouvert","ouvri","ouvré"],0,"ouvrir → ouvert."]]},
a2etre:{t:"Passé composé mit être",s:"Bewegung, Zustand, reflexiv",x:`<table><tr><td>aller · venir</td><td>allé · venu</td></tr><tr><td>arriver · partir</td><td>arrivé · parti</td></tr><tr><td>entrer · sortir</td><td>entré · sorti</td></tr><tr><td>monter · descendre</td><td>monté · descendu</td></tr><tr><td>naître · mourir</td><td>né · mort</td></tr><tr><td>rester · tomber</td><td>resté · tombé</td></tr><tr><td>+ rentrer, revenir, devenir, retourner, passer</td><td>und alle reflexiven Verben</td></tr></table><p><b>Angleichung</b> ans Subjekt: elle est allée · ils sont allés · elles sont allées.</p><p>Reflexiv: je me suis levé(e) · elle s'est levée · nous nous sommes levé(e)s.</p><p><b>A2.2:</b> Mit direktem Objekt nimmt man avoir: J'ai sorti le chien. · J'ai passé un examen.</p>`,q:[["Hier, Sophie ___ au cinéma.",["est allée","a allé","est allé"],0,"aller mit être, Angleichung -e."],["Nous ___ tôt ce matin.",["nous sommes levés","avons levé","sommes levé"],0,"Reflexiv mit être."],["Ich habe den Hund rausgebracht.",["J'ai sorti le chien.","Je suis sortie le chien.","J'ai sortie le chien."],0,"Mit direktem Objekt: avoir."],["Elles ___ hier soir.",["sont parties","ont parti","sont parti"],0,"partir mit être, f Pl.: -ies."]]},
a2pcimp:{t:"Passé composé oder Imparfait?",s:"Hintergrund oder Ereignis",x:`<table><tr><td><b>Imparfait</b> = Film, Hintergrund</td><td><b>Passé composé</b> = Foto, Ereignis</td></tr><tr><td>Beschreibung: Il faisait beau. J'étais fatiguée.</td><td>Einzelne Handlung: J'ai acheté un livre.</td></tr><tr><td>Gewohnheit: Chaque été, nous allions à la mer.</td><td>Einmal: Un été, nous sommes allés en Italie.</td></tr><tr><td>Lief gerade: Je lisais …</td><td>… kam dazwischen: … quand le téléphone a sonné.</td></tr><tr><td>Signalwörter: d'habitude, souvent, toujours, tous les jours</td><td>Signalwörter: soudain, tout à coup, un jour, hier, d'abord, enfin</td></tr></table><p>Höflich mit Imparfait: Je voulais vous demander … · Si on allait au cinéma ?</p>`,q:[["Je ___ (lire) quand le téléphone ___ (sonner).",["lisais · a sonné","ai lu · sonnait","lisais · sonnait"],0,"Lief gerade (Imparfait) + Ereignis (Passé composé)."],["Chaque été, nous ___ à la mer.",["allions","sommes allés","irons"],0,"Gewohnheit früher: Imparfait."],["Soudain, il ___ à pleuvoir.",["a commencé","commençait","commence"],0,"soudain = Ereignis: Passé composé."],["Il ___ beau et j'étais contente.",["faisait","a fait","fera"],0,"Beschreibung des Wetters: Imparfait."]]},
a2pqp:{t:"Plus-que-parfait",s:"hatte … gemacht",x:`<p><b>A2.2:</b> Imparfait von avoir/être + Partizip. Für etwas, das <b>vor</b> einer anderen vergangenen Handlung passiert ist.</p><table><tr><td>j'avais mangé</td><td>ich hatte gegessen</td></tr><tr><td>elle était partie</td><td>sie war gegangen</td></tr><tr><td>nous nous étions levés</td><td>wir waren aufgestanden</td></tr></table><p>Quand je suis arrivée à la gare, le train était déjà parti.</p>`,q:[["Der Zug war schon abgefahren.",["Le train était déjà parti.","Le train est déjà parti.","Le train partait déjà."],0,"Vorvergangenheit: était + parti."],["J'ai lu le livre que tu m'___ offert.",["avais","as","aurais"],0,"Schenken war vorher: Plus-que-parfait."],["Elle ___ déjà mangé quand je suis arrivée.",["avait","a","était"],0,"manger mit avoir: avait mangé."]]},
a2futur:{t:"Futur proche & futur simple",s:"Was passieren wird",x:`<p><b>Futur proche:</b> aller + Infinitiv: Je vais passer le DELF. (nah, sicher, gesprochen)</p><p><b>Futur simple:</b> Infinitiv + <b>-ai, -as, -a, -ons, -ez, -ont</b> (bei -re fällt das e weg: je prendrai)</p><table><tr><td>être · avoir · aller</td><td>je serai · j'aurai · j'irai</td></tr><tr><td>faire · venir · voir</td><td>je ferai · je viendrai · je verrai</td></tr><tr><td>pouvoir · vouloir · devoir</td><td>je pourrai · je voudrai · je devrai</td></tr><tr><td>savoir · envoyer</td><td>je saurai · j'enverrai</td></tr><tr><td>il faut · il pleut</td><td>il faudra · il pleuvra</td></tr></table><p><b>quand + Futur:</b> Quand je serai à Paris, je visiterai le Louvre.</p>`,q:[["Demain, il ___ beau.",["fera","faira","va faire pas"],0,"faire → fer-."],["Quand je ___ à Paris, je visiterai le Louvre.",["serai","suis","vais être"],0,"Nach quand steht das Futur."],["Nous ___ (aller) en France l'été prochain.",["irons","allerons","allons aller"],0,"aller → ir-."],["Je t'___ (appeler) ce soir.",["appellerai","appelerai","appellai"],0,"appeler → appeller- (doppeltes l)."]]},
a2cond:{t:"Conditionnel",s:"höflich, Wünsche, Rat",x:`<p><b>Bildung:</b> Futur-Stamm + Imparfait-Endungen: je parlerais · j'aurais · je serais · je ferais · j'irais · je pourrais · il faudrait</p><table><tr><td>Höflich</td><td>Je voudrais un renseignement. · Pourriez-vous m'aider ?</td></tr><tr><td>Wunsch</td><td>J'aimerais vivre à Paris. · Ce serait génial !</td></tr><tr><td>Rat</td><td>Tu devrais te reposer. · À ta place, je partirais.</td></tr><tr><td>Vorschlag</td><td>On pourrait aller au cinéma ? · Ça te dirait de venir ?</td></tr></table>`,q:[["Du solltest dich ausruhen.",["Tu devrais te reposer.","Tu dois te reposer.","Tu devras te reposer."],0,"Rat: devoir im Conditionnel."],["___-vous m'aider ?",["Pourriez","Pourrez","Pouvez pas"],0,"Höflich: Conditionnel."],["Ich würde gern in Paris leben.",["J'aimerais vivre à Paris.","J'aimerai vivre à Paris.","J'aime vivre à Paris."],0,"aimerais (mit s) = würde gern."],["Ce ___ génial !",["serait","sera","soit"],0,"être → ser- + -ait."]]},
a2si:{t:"si-Sätze",s:"Wenn … dann",x:`<table><tr><td>Typ 1 (real)</td><td>si + Präsens → Präsens / Futur / Imperativ: S'il fait beau demain, on ira à la plage.</td></tr><tr><td>Typ 2 (Traum)</td><td>si + Imparfait → Conditionnel: Si j'avais plus de temps, je lirais plus.</td></tr></table><p><b>Nie</b> Futur oder Conditionnel direkt nach si: <s>Si j'aurais</s> → Si j'avais.</p><p>si + il/ils → s'il, s'ils (aber: si elle).</p>`,q:[["Si j'avais le temps, je ___ (voyager) plus.",["voyagerais","voyagerai","voyageais"],0,"Typ 2: Conditionnel."],["S'il pleut, nous ___ à la maison.",["resterons","resterions","restions"],0,"Typ 1: Futur (oder Präsens)."],["Wenn ich reich wäre, …",["Si j'étais riche, …","Si je serais riche, …","Si je suis riche, …"],0,"Nach si nie Conditionnel."],["___ fait beau, on sort.",["S'il","Si il","Si'l"],0,"si + il = s'il."]]},
a2subj:{t:"il faut que + Subjonctif",s:"müssen, wollen, sich freuen",x:`<p><b>A2.2:</b> Nach <b>il faut que, je veux que, je suis content(e) que, pour que, avant que</b> folgt der Subjonctif.</p><p>Bildung: ils-Form ohne -ent + <b>-e, -es, -e, -ions, -iez, -ent</b>: que je parle · que je finisse · que je prenne</p><table><tr><td>être</td><td>que je sois, que tu sois, qu'il soit</td></tr><tr><td>avoir</td><td>que j'aie, qu'il ait</td></tr><tr><td>aller · faire</td><td>que j'aille · que je fasse</td></tr><tr><td>pouvoir · savoir</td><td>que je puisse · que je sache</td></tr></table><p>Gleiches Subjekt → Infinitiv: Je veux partir. (nicht: je veux que je parte)</p>`,q:[["Il faut que tu ___ à l'heure.",["sois","es","seras"],0,"être → que tu sois."],["Ich muss gehen.",["Il faut que je parte.","Il faut que je pars.","Il faut je partir."],0,"il faut que + Subjonctif."],["Je suis contente que tu ___.",["viennes","viens","viendras"],0,"Gefühl + que: Subjonctif."],["Il faut que nous ___ les courses.",["fassions","faisons","ferons"],0,"faire → que nous fassions."]]},
a2pron:{t:"Objektpronomen",s:"le, la, les, lui, leur",x:`<table><tr><td></td><td>direkt (wen?)</td><td>indirekt (wem? à + Person)</td></tr><tr><td>er/es</td><td>le (l')</td><td>lui</td></tr><tr><td>sie/es</td><td>la (l')</td><td>lui</td></tr><tr><td>sie (Pl.)</td><td>les</td><td>leur</td></tr><tr><td>ich, du, wir, ihr</td><td>me, te, nous, vous</td><td>me, te, nous, vous</td></tr></table><p>Indirekt mit: parler à, téléphoner à, écrire à, répondre à, donner à, dire à, demander à.</p><p><b>Stellung:</b> vor dem konjugierten Verb (Je le vois.), im Passé composé vor dem Hilfsverb (Je l'ai vu.), bei Verb + Infinitiv vor dem Infinitiv (Je vais le faire.).</p>`,q:[["Tu as vu Paul ? Oui, je ___ ai vu hier.",["l'","lui","le"],0,"voir qn = direkt, vor Vokal l'."],["Tu parles à tes parents ? Oui, je ___ parle.",["leur","les","lui"],0,"parler à + Personen (Pl.) = leur."],["Ich rufe ihn an.",["Je lui téléphone.","Je le téléphone.","Je téléphone le."],0,"téléphoner à = indirekt."],["Je vais ___ faire demain.",["le","lui","en"],0,"Vor dem Infinitiv, zu dem es gehört."]]},
a2yen:{t:"y und en",s:"dorthin, davon",x:`<table><tr><td><b>y</b></td><td>ersetzt Ort oder à + Sache: Tu vas à Paris ? Oui, j'y vais. · Tu penses à l'examen ? Oui, j'y pense.</td></tr><tr><td><b>en</b></td><td>ersetzt de + Sache, Teilungsartikel, Mengen: Tu veux du café ? Oui, j'en veux. · Tu as des frères ? J'en ai deux.</td></tr></table><p>Bei Personen betonte Pronomen: Je pense à lui. · Je parle de toi.</p><p><b>A2.2</b> Reihenfolge: me/te → le/la/les → lui/leur → y → en: Il y en a. · Je le lui donne.</p>`,q:[["Tu vas à Lyon ? Oui, j'___ vais.",["y","en","le"],0,"Ort = y."],["Tu as des sœurs ? Oui, j'___ ai une.",["en","y","les"],0,"Menge = en, die Zahl bleibt."],["Tu as besoin d'aide ? Non, je n'___ ai pas besoin.",["en","y","l'"],0,"avoir besoin de = en."],["Ich denke an ihn.",["Je pense à lui.","J'y pense.","Je lui pense."],0,"Personen nach à: betontes Pronomen."]]},
a2rel:{t:"qui, que, où, dont",s:"Relativsätze",x:`<table><tr><td>qui</td><td>Subjekt, danach ein Verb: une amie qui habite à Lyon</td></tr><tr><td>que (qu')</td><td>Objekt, danach ein Subjekt: le livre que je lis</td></tr><tr><td>où</td><td>Ort und Zeit: la ville où j'habite · le jour où …</td></tr><tr><td>dont (A2.2)</td><td>ersetzt de: le livre dont je t'ai parlé</td></tr><tr><td>ce qui / ce que</td><td>das, was: Je fais ce que je veux.</td></tr></table><p>qui wird nie zu qu' verkürzt.</p>`,q:[["J'ai une amie ___ habite à Paris.",["qui","que","où"],0,"Danach ein Verb: qui."],["Le livre ___ je lis est génial.",["que","qui","dont"],0,"Danach ein Subjekt: que."],["La ville ___ j'habite est calme.",["où","que","qui"],0,"Ort: où."],["C'est le livre ___ je t'ai parlé.",["dont","que","où"],0,"parler de → dont."]]},
a2comp:{t:"Vergleich & Superlativ",s:"plus, moins, aussi, meilleur",x:`<table><tr><td>plus … que</td><td>mehr / -er als: Paris est plus grand que Lyon.</td></tr><tr><td>moins … que</td><td>weniger als: Le train est moins cher que l'avion.</td></tr><tr><td>aussi … que</td><td>so … wie: Elle est aussi grande que moi.</td></tr><tr><td>plus de / autant de + Nomen</td><td>J'ai plus de travail que toi.</td></tr><tr><td>Superlativ</td><td>C'est le plus grand musée de France.</td></tr><tr><td>bon → meilleur</td><td>Adjektiv: C'est ma meilleure amie.</td></tr><tr><td>bien → mieux</td><td>Adverb: Elle chante mieux que moi.</td></tr></table>`,q:[["Paris est ___ grand ___ Lyon.",["plus · que","plus · de","aussi · comme"],0,"Komparativ: plus … que."],["C'est ma ___ amie.",["meilleure","mieux","plus bonne"],0,"bon → meilleur(e)."],["Elle chante ___ que moi.",["mieux","meilleure","plus bien"],0,"Verb → Adverb mieux."],["J'ai ___ travail que toi.",["plus de","plus que","plus du"],0,"Mit Nomen: plus de."]]},
a2adv:{t:"Adverbien auf -ment",s:"lentement, vraiment",x:`<table><tr><td>weibliche Form + -ment</td><td>lent → lentement · heureux → heureusement · seul → seulement</td></tr><tr><td>auf Vokal: männl. + -ment</td><td>vrai → vraiment · facile → facilement</td></tr><tr><td>-ant → -amment</td><td>courant → couramment</td></tr><tr><td>-ent → -emment</td><td>évident → évidemment · récent → récemment</td></tr><tr><td>unregelmäßig</td><td>bon → bien · mauvais → mal · gentil → gentiment</td></tr></table><p>Falscher Freund: <b>actuellement</b> = zurzeit.</p>`,q:[["Elle parle ___ français.",["couramment","courantement","courant"],0,"-ant → -amment."],["sérieux → ?",["sérieusement","sérieuxment","sérieument"],0,"Weibliche Form + -ment."],["Zum Glück!",["Heureusement !","Heureuxment !","Bienheureux !"],0,"heureuse + -ment."],["Was heißt actuellement?",["zurzeit","aktuell","tatsächlich"],0,"Falscher Freund."]]},
a2neg:{t:"Verneinung erweitert",s:"ne … que, aucun, ni … ni",x:`<table><tr><td>ne … que</td><td>nur: Je n'ai que dix euros.</td></tr><tr><td>ne … aucun(e)</td><td>kein einziger: Je n'ai aucune idée.</td></tr><tr><td>ne … ni … ni</td><td>weder … noch: Je ne bois ni café ni thé.</td></tr><tr><td>ne … nulle part</td><td>nirgendwo</td></tr><tr><td>ne … pas encore</td><td>noch nicht</td></tr><tr><td>ne … pas du tout</td><td>überhaupt nicht</td></tr><tr><td>Personne ne … · Rien ne …</td><td>als Subjekt: Personne ne m'appelle.</td></tr></table><p>Vor dem Infinitiv beide Teile davor: J'ai décidé de ne plus fumer.</p>`,q:[["Ich habe nur 5 Euro.",["Je n'ai que cinq euros.","Je n'ai pas que cinq euros.","J'ai que cinq euros ne."],0,"ne … que = nur."],["Ich trinke weder Kaffee noch Tee.",["Je ne bois ni café ni thé.","Je ne bois pas ni café ni thé.","Je ne bois ni du café ni du thé."],0,"ne … ni … ni, ohne Artikel."],["Ich habe keine Ahnung.",["Je n'ai aucune idée.","Je n'ai aucun idée.","Je n'ai pas aucune idée."],0,"aucune (f), ohne pas."],["J'ai décidé de ___ fumer.",["ne plus","ne fumer plus","plus ne"],0,"Vor dem Infinitiv: ne plus."]]},
a2imper:{t:"Imperativ mit Pronomen",s:"Gib es mir!",x:`<table><tr><td>bejaht</td><td>Pronomen nach dem Verb, me/te → moi/toi: Donne-moi ton numéro ! Appelle-le ! Vas-y !</td></tr><tr><td>verneint</td><td>Pronomen davor: Ne me donne pas ça ! Ne l'appelle pas !</td></tr><tr><td>reflexiv</td><td>Lève-toi ! · Ne te lève pas ! · Asseyez-vous !</td></tr><tr><td>Rezepte, Schilder</td><td>Infinitiv: Mélanger la farine. · Ne pas fumer.</td></tr></table>`,q:[["Gib es mir! (le)",["Donne-le-moi !","Donne-moi-le !","Me le donne !"],0,"Bejaht: Verb-le-moi."],["Steh auf! (tu)",["Lève-toi !","Te lève !","Lève-te !"],0,"te → toi nach dem Verb."],["Ruf ihn nicht an!",["Ne l'appelle pas !","N'appelle-le pas !","Appelle-le pas !"],0,"Verneint: Pronomen davor."],["Geh hin! (y, tu)",["Vas-y !","Va-y !","Y va !"],0,"Vor y bekommt va ein -s."]]},
a2gerondif:{t:"Gérondif",s:"en + -ant",x:`<p><b>A2.2:</b> en + nous-Stamm + -ant: nous parlons → en parlant · en faisant · Ausnahmen: en étant, en ayant, en sachant.</p><p>Bedeutung: gleichzeitig, indem, wenn: J'écoute de la musique en travaillant. · On apprend une langue en parlant.</p>`,q:[["Beim Arbeiten höre ich Musik.",["J'écoute de la musique en travaillant.","J'écoute de la musique en travailler.","J'écoute de la musique pendant travaillant."],0,"en + -ant."],["faire → en ___",["faisant","fairant","fassant"],0,"nous faisons → faisant."],["être → en ___",["étant","êtant","soyant"],0,"Ausnahme: étant."]]},
a2konn:{t:"Konnektoren",s:"Grund, Folge, Gegensatz",x:`<table><tr><td>Grund</td><td>parce que · car · comme (am Satzanfang) · grâce à (positiv) · à cause de (negativ)</td></tr><tr><td>Folge</td><td>donc · alors · c'est pourquoi · du coup</td></tr><tr><td>Gegensatz</td><td>mais · pourtant (trotzdem) · par contre · même si · malgré</td></tr><tr><td>Zeit</td><td>pendant que · avant de + Inf. · après avoir + Partizip · dès que</td></tr><tr><td>Ziel</td><td>pour + Inf. · afin de</td></tr><tr><td>Ordnen</td><td>d'abord · ensuite · enfin · d'un côté … de l'autre</td></tr></table>`,q:[["___ il pleuvait, je suis restée à la maison.",["Comme","Parce que","Donc"],0,"Grund am Satzanfang: comme."],["J'ai réussi ___ toi.",["grâce à","à cause de","malgré"],0,"Positiver Grund: grâce à."],["Il fait froid, ___ je sors.",["pourtant","parce que","car"],0,"Gegensatz: pourtant."],["___ partir, je ferme la fenêtre.",["Avant de","Avant que","Après"],0,"avant de + Infinitiv."]]},
a2verbprep:{t:"Verben mit Präposition",s:"à, de oder nichts?",x:`<table><tr><td>+ à</td><td>commencer à · réussir à · apprendre à · penser à · s'intéresser à · téléphoner à · répondre à</td></tr><tr><td>+ de</td><td>arrêter de · essayer de · oublier de · décider de · rêver de · avoir besoin de · s'occuper de</td></tr><tr><td>ohne (anders als Deutsch)</td><td>attendre qn (warten auf) · chercher qc (suchen nach) · écouter · regarder · payer qc</td></tr></table><p><b>Falle:</b> passer un examen = ablegen, réussir = bestehen.</p>`,q:[["J'ai décidé ___ passer le DELF.",["de","à","pour"],0,"décider de."],["Ich warte auf den Bus.",["J'attends le bus.","J'attends pour le bus.","J'attends au bus."],0,"attendre ohne Präposition."],["Ich habe die Prüfung bestanden.",["J'ai réussi l'examen.","J'ai passé l'examen.","J'ai fait l'examen."],0,"réussir = bestehen."],["Elle a commencé ___ apprendre le piano.",["à","de","pour"],0,"commencer à."]]},
a2indir:{t:"Indirekte Rede & Fragen",s:"Er sagt, dass … / fragt, ob …",x:`<table><tr><td>« Je suis fatiguée. »</td><td>Elle dit qu'elle est fatiguée.</td></tr><tr><td>« Tu viens ? »</td><td>Il demande si je viens.</td></tr><tr><td>« Où tu habites ? »</td><td>Il me demande où j'habite.</td></tr><tr><td>« Qu'est-ce que tu fais ? »</td><td>Il demande ce que je fais.</td></tr><tr><td>« Viens ! »</td><td>Il me dit de venir.</td></tr></table><p>Keine Inversion, kein est-ce que: Je ne sais pas où il habite.</p>`,q:[["« Tu viens ? » → Il me demande ___ je viens.",["si","que","ce que"],0,"Ja/Nein-Frage → si."],["« Qu'est-ce que tu fais ? » → Il demande ___ je fais.",["ce que","qu'est-ce que","que"],0,"qu'est-ce que → ce que."],["« Viens ! » → Il me dit ___.",["de venir","que viens","venir"],0,"Imperativ → de + Infinitiv."],["Ich weiß nicht, wo er wohnt.",["Je ne sais pas où il habite.","Je ne sais pas où habite-t-il.","Je ne sais pas où est-ce qu'il habite."],0,"Keine Inversion in indirekten Fragen."]]},
a2delf:{t:"So läuft DELF A2",s:"Aufbau und Punkte",x:`<table><tr><td>Hören (CO)</td><td>ca. 25 Min., Alltagstexte, jeder 2× gespielt</td></tr><tr><td>Lesen (CE)</td><td>30 Min., Anzeigen, Mails, Programme, kurze Artikel</td></tr><tr><td>Schreiben (PE)</td><td>45 Min., 2 Texte mit je mind. 60 Wörtern: Erlebnis erzählen + Mail (einladen, danken, entschuldigen …)</td></tr><tr><td>Sprechen (PO)</td><td>6–8 Min. + 10 Min. Vorbereitung: Gespräch über dich, kurzer Vortrag, Rollenspiel</td></tr></table><p><b>Bestanden</b> ab 50 von 100 Punkten, in keinem Teil unter 5 von 25.</p><p>Vortrag: Einleitung (Je vais vous parler de …) → 2–3 Punkte mit Beispielen → Schluss (Pour conclure, …).</p>`,q:[["Ab wie vielen Punkten ist DELF A2 bestanden?",["50 von 100","60 von 100","40 von 100"],0,"50 Punkte, kein Teil unter 5."],["Wie lang müssen die Texte im Schreibteil sein?",["mind. 60 Wörter","mind. 40 Wörter","mind. 120 Wörter"],0,"A2: je 60 Wörter."],["Wie beginnst du den Vortrag?",["Je vais vous parler de …","Pour conclure, …","Bref, …"],0,"Einleitung mit Je vais vous parler de."]]},
a2fehler:{t:"Typische Fehler",s:"was Deutschsprachige oft falsch machen",x:`<table><tr><td><s>J'ai allé</s></td><td>Je suis allé(e)</td></tr><tr><td><s>Je suis 20 ans</s></td><td>J'ai 20 ans</td></tr><tr><td><s>Je vais visiter ma grand-mère</s></td><td>Je vais rendre visite à ma grand-mère</td></tr><tr><td><s>Je pense de toi</s></td><td>Je pense à toi</td></tr><tr><td><s>Je lui vois</s></td><td>Je le / la vois</td></tr><tr><td><s>Si j'aurais le temps</s></td><td>Si j'avais le temps</td></tr><tr><td><s>Elle chante meilleure</s></td><td>Elle chante mieux</td></tr><tr><td><s>Je suis bien</s></td><td>Je vais bien</td></tr><tr><td><s>Quand je vais être à Paris</s></td><td>Quand je serai à Paris</td></tr><tr><td><s>Je me suis cassé mon bras</s></td><td>Je me suis cassé le bras</td></tr></table>`,q:[["Welcher Satz ist richtig?",["Je suis allée au cinéma.","J'ai allé au cinéma.","J'ai allée au cinéma."],0,"Bewegungsverben mit être."],["Ich besuche meine Oma.",["Je rends visite à ma grand-mère.","Je visite ma grand-mère.","Je visite à ma grand-mère."],0,"visiter nur für Orte."],["Mir geht es gut.",["Je vais bien.","Je suis bien.","J'ai bien."],0,"Befinden mit aller."],["Ich habe mir den Arm gebrochen.",["Je me suis cassé le bras.","Je me suis cassé mon bras.","J'ai cassé mon bras."],0,"Körperteil mit bestimmtem Artikel."]]}
},

ref: {
"a2-son":`<h4>So hörst du besser</h4><p>Französische Podcasts und Videos mit langsamer Sprache: RFI Français facile, InnerFrench, TV5Monde Apprendre le français (Niveau A2). Erst ohne Untertitel, dann mit französischen Untertiteln, dann laut nachsprechen (Shadowing).</p><p>In Ansagen und Prüfungstexten auf Zahlen, Uhrzeiten, Orte, Preise und Wörter wie mais, pourtant, finalement achten: dort steckt die Antwort.</p><h4>je parlerai oder je parlerais?</h4><p>Futur (é) und Conditionnel (è) klingen im Alltag oft gleich, der Kontext hilft.</p>`,
"a2-ecrire":`<h4>Erlebnis erzählen (Forum / Blog)</h4><p>Le week-end dernier, je suis allée à Strasbourg avec une amie pour fêter son anniversaire. Le matin, nous avons visité la cathédrale, puis nous avons mangé dans un petit restaurant italien. L'après-midi, il faisait très beau, alors nous nous sommes promenées au bord de l'eau. Le soir, nous sommes allées à un concert. C'était une journée géniale ! Je n'ai qu'un regret : on a dépensé trop d'argent !</p><h4>Einladung annehmen</h4><p>Salut Camille ! Merci beaucoup pour ton invitation, ça me fait très plaisir ! Bien sûr, je viendrai à ta fête samedi. Est-ce que je peux apporter quelque chose ? Je pourrais faire un gâteau au chocolat ou une salade. Dis-moi aussi à quelle heure je dois arriver et si je peux venir avec une amie. J'ai hâte de te voir ! Grosses bises, Lena</p><h4>Einladung ablehnen + Vorschlag</h4><p>Coucou Léa, merci pour ton message et pour l'invitation au cinéma ! Malheureusement, je ne peux pas venir vendredi soir, parce que je dois réviser pour un examen important lundi. Je suis vraiment désolée ! Mais si tu veux, on pourrait aller au cinéma le week-end prochain ? Samedi après-midi, je suis libre. Dis-moi si ça te va ! Bisous, Lena</p><h4>Sich bedanken</h4><p>Chère Madame Dubois, je voulais vous remercier pour votre accueil pendant mon séjour à Lyon. Grâce à vous, j'ai découvert la ville et j'ai beaucoup progressé en français. J'ai adoré vos repas, surtout la quiche ! J'espère que vous viendrez un jour en Allemagne : je serais ravie de vous faire visiter ma ville. Encore merci pour tout ! Bien cordialement, Lena Weber</p><h4>Formelle Anfrage</h4><p>Madame, Monsieur, je suis étudiante en gestion et je vais faire un semestre d'échange à Lyon de février à juin. Je cherche une chambre en résidence universitaire. Pourriez-vous me dire s'il reste des places et quel est le prix du loyer ? Quels documents dois-je envoyer ? Je vous remercie par avance de votre réponse. Cordialement, Lena Weber</p><h4>Sich entschuldigen</h4><p>Salut Tom, je suis vraiment désolée pour hier : j'ai complètement oublié notre rendez-vous ! J'ai eu une journée très chargée et je n'ai pas regardé mon portable. Je ne l'ai pas fait exprès. Pour me faire pardonner, je t'invite au resto la semaine prochaine. Tu es libre jeudi soir ? Encore pardon ! Bises, Lena</p><h4>Checkliste für deinen Text</h4><p>Alle Punkte der Aufgabe beantwortet (wer, was, wann, wo, warum)? · Mindestens 60 Wörter · Passende Anrede und Gruß (tu oder vous?) · Absätze für Einstieg, Hauptteil, Schluss · Mindestens zwei Zeiten (Passé composé + Imparfait, Futur) · Konnektoren (d'abord, ensuite, parce que, mais, donc, finalement) · Am Ende kontrollieren: Akzente, Angleichungen, être/avoir im Passé composé, Plural-s</p>`,
"a2-avant":`<h4>depuis oder il y a?</h4><p><b>depuis</b> + Präsens = es dauert noch an („seit“). <b>il y a</b> + Passé composé = einmaliger Zeitpunkt („vor“).</p><h4>Früher und heute (Prüfungsthema)</h4><p>Quand j'étais petite, j'habitais à la campagne et j'allais à l'école à pied. Maintenant, c'est différent : je vais à la fac et le soir je fais du sport.</p><h4>Zahlen und Statistik</h4><p>la majorité · la plupart des gens (Verb im Plural!) · 20 % = vingt pour cent · une hausse / une baisse de 3 % · deux millions d'habitants (mit de)</p>`,
"a2-recit":`<h4>Muster: ein Erlebnis erzählen</h4><p>Samedi dernier, il faisait beau et j'étais de bonne humeur. Je me promenais au bord du fleuve quand j'ai rencontré une ancienne camarade de classe. Nous avons bu un café et nous avons parlé pendant deux heures. C'était super !</p><p>Imparfait = Hintergrund (Wetter, Gefühl, was gerade lief). Passé composé = was passiert ist.</p>`,
"a2-futur":`<h4>Wetterbericht (Futur!)</h4><p>Demain, il fera beau dans le sud, mais il pleuvra dans le nord. Les températures seront comprises entre 10 et 15 degrés.</p>`,
"a2-pron":`<h4>Wo steht das Pronomen?</h4><table><tr><td>Präsens</td><td>Je le vois. · Je ne le vois pas.</td></tr><tr><td>Passé composé</td><td>Je l'ai vu. · J'y suis allée.</td></tr><tr><td>Verb + Infinitiv</td><td>Je vais le faire. · Je veux lui parler.</td></tr><tr><td>Imperativ bejaht</td><td>Fais-le ! · Dis-lui !</td></tr></table><p><b>A2.2:</b> Steht ein direktes Objekt vor avoir, passt sich das Partizip an: Les photos ? Je les ai vues.</p>`,
"a2-portrait":`<h4>Adjektiv-Endungen</h4><p>-eux → -euse · -if → -ive · -eur → -euse · -er → -ère · -el → -elle · -on → -onne · -en → -enne</p><h4>Muster</h4><p>Ma meilleure amie est petite, elle a les cheveux bouclés. Elle est très drôle et toujours de bonne humeur, mais un peu têtue. Ce que j'aime chez elle, c'est qu'elle est honnête.</p>`,
"a2-sentiments":`<h4>manquer: andersherum als im Deutschen!</h4><p><b>Tu me manques.</b> = Ich vermisse dich (wörtlich: du fehlst mir). · Mon frère me manque. = Ich vermisse meinen Bruder. Wer vermisst wird, ist das Subjekt.</p>`,
"a2-logement":`<h4>Wohnungsanzeige lesen</h4><p>à louer · T1/T2 · cuisine équipée · SdB (salle de bains) · proche transports · 2e étage sans ascenseur · dispo le 1er mars · caution 1 mois</p><p>In Frankreich ist die <b>assurance habitation</b> Pflicht. Beim Einzug macht man ein <b>état des lieux</b> (Übergabeprotokoll).</p>`,
"a2-cuisine":`<h4>Rezept: Crêpes</h4><p>Mélanger 250 g de farine, 4 œufs et une pincée de sel. Ajouter petit à petit un demi-litre de lait. Laisser reposer une heure. Faire cuire dans une poêle chaude. Bon appétit !</p><h4>Reklamieren</h4><p>J'ai acheté ce pull la semaine dernière et il est abîmé. Je voudrais l'échanger ou être remboursée. Voici le ticket de caisse.</p>`,
"a2-sante":`<h4>Körperteile mit bestimmtem Artikel</h4><p>Je me suis cassé <b>le</b> bras (nicht: mon bras). · J'ai mal <b>à la</b> tête / <b>au</b> dos / <b>aux</b> dents.</p>`,
"a2-voyage":`<h4>visiter oder rendre visite?</h4><p><b>visiter</b> nur für Orte: visiter Paris, un musée. Personen: <b>rendre visite à qn</b> oder Je viens te voir.</p><h4>Muster: Urlaub erzählen</h4><p>L'été dernier, je suis partie une semaine à Nice avec une amie. On a logé dans une petite auberge. Il faisait très chaud, alors on allait à la plage tous les jours. Le dernier jour, on a raté le train, mais finalement, on a pris le suivant !</p>`,
"a2-travail":`<h4>passer un examen = eine Prüfung ablegen</h4><p>passer heißt nur „ablegen“. Bestehen = <b>réussir</b>, durchfallen = <b>rater</b> / échouer à.</p><h4>Vorstellungsgespräch</h4><p>Parlez-moi de vous. · Pourquoi voulez-vous ce poste ? · Quelles sont vos qualités ? Je suis organisée, fiable et j'aime travailler en équipe.</p>`,
"a2-loisirs":`<h4>Feste in Frankreich</h4><table><tr><td>24./31.12.</td><td>le réveillon (Festessen)</td></tr><tr><td>6.1.</td><td>galette des rois: Wer die Figur (la fève) findet, ist König(in).</td></tr><tr><td>2.2.</td><td>Chandeleur: Man isst Crêpes.</td></tr><tr><td>21.6.</td><td>Fête de la musique: Konzerte auf der Straße</td></tr><tr><td>14.7.</td><td>Nationalfeiertag mit Parade und Feuerwerk</td></tr></table>`,
"a2-delf":`<h4>Muster-Vortrag: Mes dernières vacances</h4><p>Je vais vous parler de mes dernières vacances. L'été dernier, je suis partie une semaine à Barcelone avec une amie. Nous avons logé dans un petit hôtel près de la plage. Il faisait très chaud, alors le matin, nous allions à la plage, et l'après-midi, nous visitions la ville. Le seul problème, c'est que j'ai perdu mes lunettes de soleil. Pour conclure, c'étaient des vacances super !</p><h4>Falsche Freunde</h4><table><tr><td>actuellement</td><td>zurzeit</td></tr><tr><td>éventuellement</td><td>möglicherweise</td></tr><tr><td>la librairie</td><td>Buchhandlung</td></tr><tr><td>le stage</td><td>Praktikum</td></tr><tr><td>la location</td><td>Miete, Vermietung</td></tr><tr><td>sensible</td><td>empfindlich</td></tr><tr><td>brave</td><td>mutig</td></tr></table>`
},

groups: [
["A2 · Zeiten",["a2pc","a2etre","a2imp","a2pcimp","a2pqp","a2futur","a2cond","a2si","a2subj"]],
["A2 · Sätze & Pronomen",["a2pron","a2yen","a2rel","a2comp","a2adv","a2neg","a2indir","a2imper","a2gerondif"]],
["A2 · Zeit, Verben & Prüfung",["a2depuis","a2konn","a2verbprep","a2delf","a2fehler"]],
["A2 · Sprechen & Schreiben",["a2son","a2mail"]]
]
};
