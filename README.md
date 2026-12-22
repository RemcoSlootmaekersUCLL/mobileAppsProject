# AnoTalks

## Het Project

### De Probleemstelling

De eerste stap zetten naar psychologische hulp is vaak moeilijk. Er zit een hoge drempel aan verbonden voor velen. Dit kan zijn omdat je je niet snel op je gemak voelt bij een persoon die je niet kent of waarvan je denkt: "Die doet zijn/haar job ook maar gewoon".  
Een andere reden kan ook zijn dat je niet goed aan jezelf kan toegeven dat je het wil of nodig hebt. Als er iets in je zegt dat je het misschien moet doen, doe het. Het kan nooit kwaad om eens een gesprek te hebben met een psycholoog.

Naar de psycholoog gaan is een sterkte, geen teken van zwakte.

### Het Idee

AnoTalks wordt een platform waar je volledig anoniem een eerste gesprek kan hebben met een psycholoog. Wanneer je de site bezoekt, krijg je een willekeurige anonieme naam. Je kan dan aanduiden wat je het meest in de weg ligt en een gesprek beginnen met een officieel geregistreerde psycholoog / psychologe. Alles wat er in dat gesprek gezegd wordt, is tussen jou en de hulpverlenende.

## Doelgroep

Iedereen in Vlaanderen, maar vooral op jongeren gemikt.

## Tech Stack

- React Native
- Supabase

## Roadmap

| Week <sub>(aangeduid met de maandag van die week)</sub> | Objective                                                                |
| ------------------------------------------------------- | ------------------------------------------------------------------------ |
| 19/10                                                   | Rough draft Homepage + Supabase connection                               |
| 26/10                                                   | Figure out Supabase                                                      |
| 02/11                                                   | Create `About` page                                                      |
| 09/11                                                   | Finetuning of the two existing pages                                     |
| 16/11 - 23/11                                           | Figuring out how to verify psychologists and implementing login for them |
| 30/11                                                   | Creating chat feature                                                    |
| 07/12                                                   | GDPR                                                                     |
| 14/12                                                   | Getting the app Native                                                   |
| 21/12 - deadline                                        | Bughunting & testing                                                     |

## Competitors

BloomUp - Alleen wordt dit meer gebruikt door werkgevers en scholen.  
OpenUp - Begint in België op te komen. Heeft nu ook Belgische investeerders. Account nodig, dus niet anoniem.  
Awel - Kan anoniem als je dit wil, maar een forum is toch nog anders dan een 1-op-1 gesprek.

## Lector login:

```
email: niels.jacobs@ucll.be
wachtwoord: Edh1H10j9'yt
```

## Native Feature: Biometric verification

Wanneer je inlogt als psycholoog of admin, wordt er gevraagd je identiteit te verifiёren. Als je de app volledig sluit en weer opent, zal de app je opnieuw vragen om je identiteit te bevestigen.  
Dit werd toegevoegd omwille van het feit dat er met best gevoelige data gewerkt wordt, zoals het behandelen van psychologen hun status, of het chatten met mensen die zich in een mentaal zwakkere positie bevinden.

## Native Feature: System color scheme

In het profiel is er een weergave-instelling. Deze kun je op "Licht" of "Donker" zetten voor de respectievelijke weergavekleuren. Er is ook een optie "Systeem" die de weergavekleuren van je apparaat volgen.
