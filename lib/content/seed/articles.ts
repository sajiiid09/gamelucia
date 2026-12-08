/**
 * Launch articles for GTA VI. Every claim is taken from the sources listed on
 * each article (gameplay videos and published guides, cross-checked). Where
 * sources disagree the article says so. Nothing here was invented to fill space.
 */
import type { Body, ContentType, Img, Source } from "../types";
import { createBuilder, flat } from "./blocks";
import { MEDIA } from "./media";
import { luciaBond, luciaMissions, mandy } from "./articles-romance";
import {
  bikeGlide,
  luciaBreakup,
  mindseyeComparison,
  rdr2Comparison,
  spendingProblem,
  update01003News,
} from "./articles-december";

export type SeedArticle = {
  slug: string;
  title: string;
  excerpt: string;
  contentType: ContentType;
  category: string;
  mainImage: Img;
  publishedAt: string;
  quickAnswer: string;
  body: Body;
  sources: Source[];
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
};

const V = "/games/gta-6/vehicles";
const LINK = {
  growler: `${V}/vanessas-growler-missable-garage`,
  tank: `${V}/presidential-tank-secret-bunker`,
  rare: `${V}/rare-cars-locations`,
  physics: "/games/gta-6/comparisons/gta-6-vs-gta-5-physics",
  mechanics: "/games/gta-6/guides/hidden-mechanics-controls",
  pc: "/games/gta-6/news/gta-6-pc-release-date",
  satan: "/games/gta-6/secrets/satan-boss-fight-circles-of-hell",
};

/* ------------------------------------------------------------------ 1. Vanessa's Growler */
const g = createBuilder("vg");
const growler: SeedArticle = {
  slug: "vanessas-growler-missable-garage",
  title: "GTA 6 Vanessa's Growler: How to Unlock the Missable Pink Pfister and Secret Garage",
  seoTitle: "GTA 6 Vanessa's Growler Location, Password and Garage Code (92665)",
  excerpt: "Vanessa's Growler is a pink Pfister locked in a hidden La Perle garage. Here is the Chapter 3 password order, the 92665 keypad code and the full route.",
  contentType: "guide",
  category: "vehicles",
  mainImage: MEDIA.neonStrip,
  publishedAt: "2026-12-05T14:00:00Z",
  quickAnswer:
    "During Chapter 3, unlock Vanessa's computer with the passwords Muffins, Queen and 15, then photograph the clue in the Unknown chat. Drive to the garage next to Auntie's Place in La Perle and enter 92665. Vanessa's Growler is inside, and the garage becomes extra vehicle storage.",
  body: flat(
    g.p("Vanessa's Growler is a pink Pfister Growler, GTA 6's Porsche-style sports car, hidden behind a keypad door. Getting it takes a short puzzle: a photo, a book, a computer login and a phone message. Players are calling it missable because the computer step sits in Chapter 3. Do it while you are there."),
    g.h2("What you need before you start"),
    g.ul([
      "**Story progress:** Chapter 3, with access to the main house where Vanessa's computer is.",
      "**A phone camera:** you photograph the clue so you can read it again later.",
      "**About ten minutes,** plus the drive to La Perle.",
    ]),
    g.callout("warning", "Treat it as missable", "Guides that cover this garage tie the computer to Chapter 3. Finish it before you move the story on."),
    g.h2("How to unlock Vanessa's Growler, step by step"),
    g.steps(undefined, [
      ["Find the small table in the main-house hallway", "In Chapter 3, go into the main house and look for the little table in the hallway."],
      ["Inspect the picture frame and the book", "The photo gives you the first password, Muffins. The book beside it helps you work out the rest of the login."],
      ["Use Vanessa's computer in the back room", "Walk through the bedroom to the back room. The login asks for three passwords, each picked from a set of choices."],
      ["Enter Muffins, then Queen, then 15", "Pick them in that order to unlock the desktop."],
      ["Open the Unknown conversation and photograph the clue", "Take a photo of the message. It points you to La Perle."],
      ["Drive to the garage beside Auntie's Place in La Perle", "The garage sits right next to Auntie's Place in Vice-Dale County, and the map marks the spot."],
      ["Enter 92665 on the garage keypad", "The door opens on Vanessa's Growler. Take it, or leave it parked: the garage now works as a place to store your vehicles."],
    ]),
    g.table("Vanessa's Growler: every answer at a glance", ["Step", "Answer"], [
      ["Password 1", "Muffins (from the photo frame)"],
      ["Password 2", "Queen"],
      ["Password 3", "15"],
      ["Garage location", "Next to Auntie's Place, La Perle"],
      ["Garage keypad", "92665"],
      ["Reward", "Vanessa's Growler plus a new storage garage"],
    ]),
    g.h2("Video: the whole route"),
    g.p("JFM's gameplay run shows each step, from the hallway table to the garage door."),
    g.video("hhZQq6ccbec", "GTA 6: Secret Missable Garage and Vanessa's Growler (JFM)"),
    g.h2("Where is the garage? Guides disagree"),
    g.p("Most write-ups, and the gameplay above, put the garage beside Auntie's Place in La Perle. One large rare-car database lists the pink Growler in a Rockridge lockup instead. We follow the route shown in the footage. If the La Perle door stays shut, check that you finished the computer step in Chapter 3."),
    g.h2("Is it worth the detour?"),
    g.p("Yes. You get a named one-off car with a pink finish, and a garage you can use to store vehicles. Hunting more unique cars? Our [GTA 6 rare car locations list](" + LINK.rare + ") covers 15 more, and the [presidential tank bunker guide](" + LINK.tank + ") unlocks the biggest vehicle in the game's secret list."),
    g.h2("Vanessa's Growler FAQ"),
    g.faq([
      ["What is the computer password for Vanessa's Growler?", "Muffins, then Queen, then 15. The first answer comes from the photo frame on the hallway table."],
      ["What is the La Perle garage code in GTA 6?", "92665. You learn it from the clue in the Unknown conversation on Vanessa's computer."],
      ["Can you miss Vanessa's Growler?", "Guides call it missable because the computer step happens in Chapter 3. Do it before you move past that chapter."],
      ["What kind of car is Vanessa's Growler?", "A pink Pfister Growler, the game's take on a Porsche-style sports car."],
    ]),
  ),
  sources: [
    { label: "JFM, GTA 6: Secret Missable Garage and Vanessa's Growler (YouTube)", url: "https://youtu.be/hhZQq6ccbec" },
    { label: "Allthings.how, GTA 6 secret Easter egg cars", url: "https://allthings.how/gta-6-secret-easter-egg-cars/" },
    { label: "Detonated, GTA 6 best car locations", url: "https://detonated.com/gta-6-best-car-locations/" },
  ],
  tags: ["vanessa's growler", "pfister growler", "secret garage", "la perle", "chapter 3"],
};

/* ------------------------------------------------------------------ 2. Presidential tank */
const t = createBuilder("pt");
const tank: SeedArticle = {
  slug: "presidential-tank-secret-bunker",
  title: "GTA 6 Presidential Tank: Secret Bunker Easter Egg Guide With Every Code",
  seoTitle: "GTA 6 Presidential Tank and Secret Bunker Codes (010317, 2975, 085355)",
  excerpt: "Unlock GTA 6's secret presidential tank and the Cold War 5.56. Every step of the two-bunker Easter egg, with codes 010317, 2975 and 085355.",
  contentType: "guide",
  category: "vehicles",
  mainImage: MEDIA.keysBridge,
  publishedAt: "2026-12-05T13:00:00Z",
  quickAnswer:
    "Start at Friends of Freedom in daytime and ask the stranger about Russo, then play the tape in Little Cuba. Open the Shark Tooth Island bunker with 010317 and its safe with 2975. The safe photo leads to a forest hatch near Big Pine (code 085355 on the tree opposite). Restore power, replay the recordings, crouch through the storage-room wall and press the red button for the tank and the Cold War 5.56.",
  body: flat(
    t.p("GTA 6 hides a presidential tank at the end of a two-bunker Easter egg. It runs from a conversation at Friends of Freedom to an island bunker and then a hatch in the woods. Below is the full route in order, with all three codes."),
    t.h2("Rewards"),
    t.ul(["**The presidential tank**, claimed at the end of the second bunker.", "**The Cold War 5.56** rifle, picked up in the same room."]),
    t.h2("All presidential tank codes"),
    t.table("GTA 6 secret bunker codes", ["Where", "Code"], [
      ["Shark Tooth Island bunker keypad", "010317"],
      ["Office safe (first bunker)", "2975"],
      ["Forest hatch near Big Pine (keypad on the opposite tree)", "085355"],
    ]),
    t.h2("Part 1: Friends of Freedom and Little Cuba"),
    t.steps(undefined, [
      ["Visit Friends of Freedom during the day", "Talk to the stranger. Ask what happened, then ask about Russo."],
      ["Go to the building in Little Cuba", "Take the stairs to the second door on the right and play the tape inside."],
      ["Inspect the Shark Tooth Island photo", "It points you to the first bunker."],
    ]),
    t.h2("Part 2: the Shark Tooth Island bunker"),
    t.steps(undefined, [
      ["Enter 010317 on the bunker keypad", undefined],
      ["Restore the power", "The bunker is dead until you switch it back on."],
      ["Search the office", "Sit at the desk, check the drawer, pick up the phone and play the recording."],
      ["Open the safe with 2975", "Take the photo inside. It shows the second location."],
    ]),
    t.h2("Part 3: the forest hatch near Big Pine"),
    t.steps(undefined, [
      ["Find the hatch in the woods near Big Pine", "The keypad is not on the hatch. It is on the tree opposite. Enter 085355."],
      ["Use a flashlight to find the power lever", "The second bunker is dark, so search with the light on."],
      ["Replay the office recordings", "Keep playing them until you hear your own character's voice."],
      ["Crouch through the storage-room wall", "Press the red button behind it."],
      ["Take the Cold War 5.56 and claim the tank", "Both are waiting at the end of the route."],
    ]),
    t.callout("tip", "Bring a flashlight", "The power lever in the second bunker is easy to walk past in the dark."),
    t.h2("Video walkthrough"),
    t.p("MrDalekJD's full gameplay guide shows every code being entered."),
    t.video("c8rx2LD6AX0", "GTA 6 Secret Bunker Easter Egg Guide (MrDalekJD)"),
    t.callout("note", "How we checked this", "The steps and codes are taken from the gameplay in MrDalekJD's video. If a step behaves differently on your save, email the corrections address in the footer with your platform."),
    t.h2("More unique vehicles"),
    t.p("The tank is the headline, but GTA 6 has plenty of one-off cars. Start with [Vanessa's Growler](" + LINK.growler + ") in Chapter 3, then work through our [rare car locations](" + LINK.rare + ")."),
    t.h2("Presidential tank FAQ"),
    t.faq([
      ["What is the bunker code in GTA 6?", "010317 for the Shark Tooth Island bunker, and 085355 for the forest hatch near Big Pine. The second keypad is on the tree opposite the hatch."],
      ["What is the safe code in the GTA 6 bunker?", "2975. The photo inside the safe shows where the second bunker is."],
      ["What do you get for the bunker Easter egg?", "The presidential tank and the Cold War 5.56 rifle."],
      ["Where does the presidential tank quest start?", "At Friends of Freedom, during the day. Ask the stranger what happened, then about Russo."],
    ]),
  ),
  sources: [{ label: "MrDalekJD, GTA 6 Secret Bunker Easter Egg Guide (YouTube)", url: "https://youtu.be/c8rx2LD6AX0" }],
  tags: ["presidential tank", "secret bunker", "easter egg", "shark tooth island", "cold war 5.56"],
};

/* ------------------------------------------------------------------ 3. Rare cars */
const r = createBuilder("rc");
const rare: SeedArticle = {
  slug: "rare-cars-locations",
  title: "GTA 6 Rare Cars: 15 Hidden and Unique Vehicles and Where to Find Them",
  seoTitle: "GTA 6 Rare Car Locations: 15 Hidden and Unique Cars",
  excerpt: "GTA 6 rare car locations that more than one guide agrees on: Royal Ruby Emerus, Drifter Elegy, Black Widow Emerus, Brian's Penumbra FF and more.",
  contentType: "list",
  category: "vehicles",
  mainImage: MEDIA.greenSupercar,
  publishedAt: "2026-12-05T15:00:00Z",
  quickAnswer:
    "The rare cars most guides agree on include Brian's '97 Maibatsu Penumbra FF (a villa garage on Vespucci Island), the Royal Ruby Emerus (Vespucci Island), the Purple Drank Emerus (Waxman Island), the Black Widow Emerus (a yellow container at Port Vice City) and the Drifter Elegy (Gellhorn International Raceway). Many are guarded or tracked, so register them with Moses from Chapter 2.",
  body: flat(
    r.p("Leonida is packed with placed vehicles, and early guides disagree on a lot of them. To build this list we compared five published rare-car guides and kept only the cars that **at least two of them place in the same spot**. Where they disagree, we say so. We have not yet driven every one of these on our own save, so check the notes before you cross the map."),
    r.h2("How to keep a rare car"),
    r.ul([
      "**Register it with Moses.** Moses in Port Gellhorn registers stolen cars from Chapter 2, so they stay yours.",
      "**Watch for trackers.** Some high-end cars carry an advanced tracker. Tracker removal opens in Chapter 3, so leave tracked cars until then.",
      "**Some doors need a cloned key.** The Key Cloner unlocks later in the story.",
      "**One container needs a cutting tool.** The Black Widow Emerus needs the cut-off tool from the Chapter 3 mission \"Meet the Heders\".",
    ]),
    r.table("GTA 6 rare car locations (agreed by two or more guides)", ["Car", "Location", "What to expect"], [
      ["Royal Ruby Emerus", "Patio garage behind a hedge, Vespucci Island", "Guards at the front gate"],
      ["Purple Drank Emerus", "Chatfield Storage & Logistics, Waxman Island", "Clear the site first"],
      ["Black Widow Emerus", "Yellow container, east side of Port Vice City", "Cut-off tool from Chapter 3"],
      ["Big Cat Furia", "Front of the top-right house, Starfish Island", "Leopard-print paint"],
      ["'97 Maibatsu Penumbra FF", "Villa garage, north side of Vespucci Island", "Alarm panel inside"],
      ["Love Fist Youga", "Hangar at VCIA", "Unguarded"],
      ["Ghosts Exposed Parkland", "Halloween house, Capri", "Parked in the driveway"],
      ["DriveShaft Gauntlet", "Shed behind Sid Thompson's house, Grayson", "Unguarded"],
      ["Drifter Elegy", "Garage at Gellhorn International Raceway", "About $14,000 to register"],
      ["Firebug Dominator", "Abandoned hotel near Port Gellhorn", "Kolt & Associates on site"],
      ["Charred Toros", "Fenced trap house, La Perle", "Guarded by San4San"],
      ["Cherry Bomb Chino", "Saber Shipping compound, Little Cuba", "Clear the compound"],
      ["Gunrunner Kamacho", "Leonida Carrier Warehouse, west Vice City", "About $9,000 at Pay 'n' Spray"],
      ["Gilded Dubsta", "House garage, Starfish Island", "Clone the key"],
      ["Monarch Avarus", "Final Chapter hideout, east of Ambrosia", "Clear the hideout"],
    ]),
    r.image({ ...MEDIA.oceanDrive, caption: "Supercars on a Vice City street in Trailer 2." }),
    r.h2("Supercars"),
    r.h3("Royal Ruby Emerus"),
    r.p("Four guides agree it sits in a patio garage behind a hedge on Vespucci Island, at a drug lord's home in the Rialto Islands area. Guards cover the front gate, so go around the side."),
    r.h3("Purple Drank Emerus"),
    r.p("Stashed by car thieves at Chatfield Storage & Logistics on Waxman Island, east of Vice City. Expect to clear the location before you can drive out."),
    r.h3("Black Widow Emerus"),
    r.p("Locked in a yellow Scoop shipping container on the east side of Port Vice City, watched by one guard. You need the cut-off tool from the Chapter 3 mission \"Meet the Heders\". One guide reports it has no tracker and puts registration at the Waxman Island Pay 'n' Spray at about $29,900."),
    r.h3("Big Cat Furia"),
    r.p("The leopard-print supercar is parked in front of the top-right house on Starfish Island."),
    r.h2("Movie and music tribute cars"),
    r.h3("Brian's '97 Maibatsu Penumbra FF"),
    r.p("The Fast & Furious nod. It is in a villa garage on the north side of the Vespucci Island road. Use the small green gate, go in through the side door, switch off the alarm panel on the left wall and hotwire it. It can be registered with Moses from Chapter 2."),
    r.h3("Love Fist Youga"),
    r.p("A '74 Bravado Youga van parked in a hangar at VCIA."),
    r.h3("Ghosts Exposed Parkland"),
    r.p("A '71 Declasse Parkland with a ghost-hunter look, in the driveway of a Halloween-decorated house in Capri."),
    r.h3("DriveShaft Gauntlet"),
    r.p("A '69 Bravado Gauntlet Custom in an open wooden shed behind Sid Thompson's house in Grayson, by the highway. One guide lists a similar car north of Port Gellhorn instead."),
    r.h2("Muscle and street cars"),
    r.h3("Drifter Elegy"),
    r.p("A '90 Annis Elegy in the garage at Gellhorn International Raceway. Go in through the side door and the offices. Two guides put the Moses registration at about $14,000."),
    r.h3("Firebug Dominator"),
    r.p("At an abandoned hotel near Port Gellhorn that Kolt & Associates have taken over. One guide names it La Cascara Motel and says the car has no tracker."),
    r.h3("Charred Toros"),
    r.p("In the front yard of a fenced trap house in La Perle, kept by the San4San crew. It is guarded, so come in over the side or back fence. Reported registration costs range from $9,000 to $14,000."),
    r.h3("Cherry Bomb Chino"),
    r.p("Inside the Saber Shipping compound in Little Cuba. Clear the compound first."),
    r.h2("SUVs and bikes"),
    r.h3("Gunrunner Kamacho"),
    r.p("In the back garage of the Leonida Carrier Warehouse in west Vice City, stored by arms dealers. Clear the location; registration at a Pay 'n' Spray is about $9,000."),
    r.h3("Gilded Dubsta"),
    r.p("In a house garage on Starfish Island. Break in and clone the key."),
    r.h3("Monarch Avarus"),
    r.p("A purple chopper behind the Final Chapter biker hideout east of Ambrosia. Clear the hideout before you take it."),
    r.h2("Two more unique vehicles, with full guides"),
    r.ul([
      "[Vanessa's Growler](" + LINK.growler + "): a pink Pfister behind a keypad garage in La Perle, tied to Chapter 3.",
      "[The presidential tank](" + LINK.tank + "): the reward for a two-bunker Easter egg with three codes.",
    ]),
    r.h2("Where guides disagree"),
    r.ul([
      "**Lustrous Toros:** a mansion on south Casanova Island in two guides, a Rialto Islands residence in another.",
      "**Gauntlet Hellfire:** an M7 scrapyard in Hamlet in one guide, the guarded Hog Stars building in Ambrosia (entered from the roof) in two others.",
      "**Thrax:** a trailer at Boone Speedway in two guides, a Starfish Island mansion garage in two more. These may be two different cars.",
    ]),
    r.h2("GTA 6 rare cars FAQ"),
    r.faq([
      ["What is the rarest car in GTA 6?", "There is no official rarity list. The cars above are one-offs or custom versions that guides agree are hard to find."],
      ["How do you keep stolen cars in GTA 6?", "Register them with Moses in Port Gellhorn from Chapter 2. Cars with an advanced tracker have to wait for tracker removal in Chapter 3."],
      ["Where is Paul Walker's car in GTA 6?", "Brian's '97 Maibatsu Penumbra FF is in a villa garage on the north side of Vespucci Island. Disable the alarm panel inside before you hotwire it."],
    ]),
  ),
  sources: [
    { label: "Allthings.how, GTA 6 secret Easter egg cars", url: "https://allthings.how/gta-6-secret-easter-egg-cars/" },
    { label: "Gameta, Where to find rare and secret cars in GTA 6", url: "https://gameta.gg/gta6/guides/rare-cars/" },
    { label: "GTA Scoop, GTA 6 rare car locations", url: "https://gtascoop.com/guides/gta-6-rare-car-locations/" },
    { label: "GTA-Xtreme, Rare and hidden cars in GTA 6", url: "https://www.gta-xtreme.com/gta-6/locations/hidden-cars" },
    { label: "Detonated, GTA 6 best car locations", url: "https://detonated.com/gta-6-best-car-locations/" },
  ],
  tags: ["rare cars", "secret cars", "car locations", "emerus", "moses"],
};

/* ------------------------------------------------------------------ 4. GTA 6 vs GTA 5 */
const c = createBuilder("cp");
const physics: SeedArticle = {
  slug: "gta-6-vs-gta-5-physics",
  title: "GTA 6 vs GTA 5: 8 Physics and Detail Upgrades Compared Side by Side",
  seoTitle: "GTA 6 vs GTA 5 Physics Comparison: Water, Explosions, Damage and More",
  excerpt: "Water, explosions, fire hydrants, carjacking, robberies, glass, ragdolls and car damage. What changed between GTA 5 and GTA 6, test by test.",
  contentType: "comparison",
  category: "comparisons",
  mainImage: MEDIA.burningCar,
  publishedAt: "2026-12-05T11:00:00Z",
  quickAnswer:
    "GTA 6 is ahead of GTA 5 in all eight side-by-side tests: water splashes harder, cars burn before they explode, hydrants can lift a car, drivers fight back, robberies make you keep aiming, glass breaks piece by piece, ragdolls keep their momentum and car damage builds up in stages.",
  body: flat(
    c.p("GTA 5 came out in 2013 and GTA 6 in November 2026. We went through a side-by-side comparison video one test at a time, with GTA 5 and GTA 6 doing the same thing in the same situation. Here is what changed."),
    c.table("GTA 6 vs GTA 5 at a glance", ["Test", "GTA 5", "GTA 6"], [
      ["Water", "Barely splashes", "Big, next-gen splashes"],
      ["Explosions", "Cars pop instantly", "Cars burn first, then tear up the street"],
      ["Fire hydrants", "A basic stream", "The jet can lift a car"],
      ["Stealing cars", "Drivers give up", "Drivers fight back; newer cars need tools"],
      ["Robberies", "Grab the cash", "Keep aiming to hold control"],
      ["Glass", "Cracks in one flat pattern", "Shatters piece by piece"],
      ["Ragdolls", "Stiff falls", "Tumbles with real momentum"],
      ["Car damage", "Shrugs off hits", "Crumples in stages"],
    ]),
    c.h2("1. Water"),
    c.p("Drive or crash into water in GTA 5 and you get a small, flat splash. GTA 6 throws up a far bigger splash and spray, which is the clearest sign of the generational jump."),
    c.h2("2. Explosions"),
    c.p("In GTA 5 a car pops the moment it takes enough damage. In GTA 6 it burns first, then goes up and damages the street around it."),
    c.h2("3. Fire hydrants"),
    c.p("Knock over a hydrant in GTA 5 and you get a simple stream. In GTA 6 the jet is strong enough to lift a car."),
    c.h2("4. Stealing cars"),
    c.p("GTA 5 drivers fold as soon as you pull them out. GTA 6 drivers fight back, and newer cars need special tools to steal. That ties into the Key Cloner and tracker systems covered in our [rare car locations guide](" + LINK.rare + ")."),
    c.image({ ...MEDIA.policeDrift, caption: "Police pursuit on a Vice City beachfront, from the launch trailer." }),
    c.h2("5. Robberies"),
    c.p("A GTA 5 hold-up is grab and go. In GTA 6 you have to keep aiming to stay in control of the room. Clerks can also call the police, and our [hidden mechanics guide](" + LINK.mechanics + ") explains how to stop a 911 call before it connects."),
    c.h2("6. Glass"),
    c.p("GTA 5 windows crack in one flat pattern. GTA 6 glass shatters piece by piece around the impact."),
    c.h2("7. Ragdolls"),
    c.p("Jump from a moving car in GTA 5 and the fall looks stiff. In GTA 6 the body tumbles and keeps the car's momentum."),
    c.h2("8. Car damage"),
    c.p("GTA 5 cars absorb hit after hit with little change. In GTA 6 they crumple in stages, so you can see a car wearing down over a chase."),
    c.h2("Watch the comparison"),
    c.video("vYRKqXzEZXM", "GTA 6 vs GTA 5: Details and Physics Comparison"),
    c.h2("What about GTA 4?"),
    c.p("GTA 4's physics are still the benchmark many players remember. A separate side-by-side runs seven tests against GTA 6: a helicopter hitting water, a car driving into water, falling down stairs, car bumps, bike crashes, shot tyres and a helicopter crash."),
    c.video("GOwvwDtIfpY", "GTA 6 vs GTA 4: Ultimate Physics Comparison (ENXGMA)"),
    c.h2("Verdict"),
    c.p("GTA 6 does not just look better. Its world reacts more: fire spreads, metal deforms gradually and people resist. For more of the systems the game never explains, see [25 GTA 6 hidden mechanics](" + LINK.mechanics + ")."),
    c.h2("GTA 6 vs GTA 5 FAQ"),
    c.faq([
      ["Are GTA 6 physics better than GTA 5?", "Yes. In side-by-side tests GTA 6 is ahead on water, explosions, glass, ragdolls and car damage, and NPCs react more during carjackings and robberies."],
      ["Can you still steal any car in GTA 6?", "You can still steal cars, but drivers may fight back, and newer cars need special tools to take."],
      ["How many years are there between GTA 5 and GTA 6?", "Thirteen. GTA 5 launched in 2013 and GTA 6 on November 19, 2026."],
    ]),
  ),
  sources: [
    { label: "GTA 6 vs GTA 5: Details and Physics Comparison (YouTube)", url: "https://youtu.be/vYRKqXzEZXM" },
    { label: "ENXGMA, GTA 6 vs GTA 4: Ultimate Physics Comparison (YouTube)", url: "https://youtu.be/GOwvwDtIfpY" },
  ],
  tags: ["gta 6 vs gta 5", "physics", "comparison", "graphics"],
};

/* ------------------------------------------------------------------ 5. Hidden mechanics */
const m = createBuilder("hm");
const mechanics: SeedArticle = {
  slug: "hidden-mechanics-controls",
  title: "GTA 6 Hidden Mechanics: 25 Controls and Tricks the Game Never Explains",
  seoTitle: "GTA 6 Hidden Mechanics and Controls: 25 Tricks You Probably Missed",
  excerpt: "Leave the engine running, let your partner drive, half-press for the speed limiter, stop 911 calls and more. The GTA 6 controls nobody tells you about.",
  contentType: "guide",
  category: "guides",
  mainImage: MEDIA.nightDrive,
  publishedAt: "2026-12-05T12:00:00Z",
  quickAnswer:
    "Double-tap Triangle/Y to leave a car with the engine running, half-press R2/RT to hold the speed limit, hold Circle/B to lean or sit, hold D-pad right to tell your partner to drive, and press L3 + R3 together for Focus Mode during robberies.",
  body: flat(
    m.p("GTA 6 has a lot of controls the tutorials skip. Below are 15 with confirmed buttons, then 10 more seen in gameplay footage. Controls are for the default PlayStation 5 and Xbox Series X|S layouts."),
    m.h2("Driving tricks"),
    m.h3("1. Leave the engine running"),
    m.p("Double-tap **Triangle / Y** as you get out. The engine and headlights stay on, so you can drive straight off when you come back."),
    m.h3("2. Speed limiter"),
    m.p("Press **R2 / RT halfway** to hold the speed limit of the road you are on. On PS5 it is the first resistance point of the adaptive trigger."),
    m.h3("3. Let your partner drive"),
    m.p("Hold **D-pad right** to open the partner menu and tell them to drive. It saves you RydeMe fares. Tell them before you get into another vehicle and they will follow you. With no partner, the cinematic camera offers auto-drive: hold **Circle / B** and choose a speed."),
    m.h3("4. Duck in your car"),
    m.p("Hold **Circle / B** in a vehicle to duck below the windows and hide from the police."),
    m.h3("5. Turn signals and the vehicle menu"),
    m.p("Press **D-pad left or right** to signal. Hold **D-pad left** and push the right stick up for the vehicle menu: windows, convertible roofs and boat anchors."),
    m.h3("6. Door slams and bike kicks"),
    m.p("Press **Square / X**. On a motorbike you kick other riders off; in a car you push the door open into anyone standing beside it."),
    m.h3("7. Enter the back seat"),
    m.p("Hold **Triangle / Y** next to a rear door to get in the back instead of the driver's seat."),
    m.image({ ...MEDIA.pickupNight, caption: "Late-night driving in Trailer 2." }),
    m.h2("Robbery and combat tricks"),
    m.h3("8. Focus Mode"),
    m.p("Press **L3 + R3** together. It highlights who knows the safe code (green), guards (blue), armed people (red), and alarmed doors and cameras."),
    m.h3("9. Stop 911 calls"),
    m.p("The police only come if a caller finishes the call. Slap the phone away with an unarmed attack, or shoot it out of their hand."),
    m.h3("10. Tag enemies for your partner"),
    m.p("Aim at an enemy and press **D-pad right**."),
    m.h3("11. Let your partner fence loot"),
    m.p("Hold **D-pad right**, hand over the bags and tell them to fence it. You get a lower payout and cannot pick the buyer. Tyrone takes narcotics; Yasmani takes jewelry and marked bills."),
    m.h3("12. Swap aiming shoulder"),
    m.p("While aiming, press **D-pad left or right** to switch shoulders."),
    m.h2("Exploration and photo tricks"),
    m.h3("13. Lean and sit anywhere"),
    m.p("Hold **Circle / B** near a wall, railing or car to lean, or at a pier's edge to sit. It is mostly for photo mode, but it looks great."),
    m.h3("14. Snapmatic destinations"),
    m.p("Open a photo post's menu and choose **Set Destination** to drop a waypoint at the spot in the picture. Guides disagree on the button (one says Triangle / Y, another Square / X), so check the on-screen prompt."),
    m.h3("15. Scan the world with WAiNK"),
    m.p("Scan vehicles, magazines, ads and QR codes to unlock cosmetics and side missions."),
    m.h2("Ten more tricks seen in gameplay"),
    m.p("These all appear in gameplay footage, but we have not confirmed the exact controls yet:"),
    m.ol([
      "Rob an entire passenger train.",
      "Loot cargo trains.",
      "Shoot ATMs for cash. One guide says a tow hook from the Mod Shop lets you rob outdoor ATMs.",
      "Crush things with an excavator.",
      "Fire spreads, and you can disarm people.",
      "Keep driving on bare rims after the tyres are gone.",
      "Shove shopping carts.",
      "Break arms in melee.",
      "Throw people over railings.",
      "Jump flips and parkour moves.",
    ]),
    m.callout("note", "Platform note", "Buttons above are for the PS5 and Xbox Series X|S default controls."),
    m.p("GTA 6 is not on PC yet. Our [GTA 6 PC release explainer](" + LINK.pc + ") covers what has been reported so far."),
    m.h2("GTA 6 hidden mechanics FAQ"),
    m.faq([
      ["How do you use cruise control in GTA 6?", "Press R2 / RT halfway. The car holds the speed limit of the road you are on."],
      ["How do you leave your car running in GTA 6?", "Double-tap Triangle / Y when you get out."],
      ["How do you make your partner drive in GTA 6?", "Hold D-pad right to open the partner menu and tell them to drive."],
      ["How do you stop NPCs calling the police?", "Interrupt the call: slap the phone away or shoot it out of their hand before the call connects."],
    ]),
  ),
  sources: [
    { label: "TheGamer, Best hidden features in GTA 6", url: "https://www.thegamer.com/grand-theft-auto-6-best-hidden-features/" },
    { label: "TwistedVoxel, GTA 6 tips and tricks: 24 hidden controls", url: "https://twistedvoxel.com/gta-6-tips-tricks-hidden-controls-guide/" },
  ],
  tags: ["hidden mechanics", "controls", "tips", "speed limiter", "focus mode"],
};

/* ------------------------------------------------------------------ 6. PC */
const pc = createBuilder("pc");
const pcNews: SeedArticle = {
  slug: "gta-6-pc-release-date",
  title: "Is GTA 6 on PC? Release Date Status, the Q1 2027 Report and Fake Ports",
  seoTitle: "GTA 6 PC Release Date: Is GTA 6 on PC? (December 2026)",
  excerpt: "GTA 6 is not on PC. What Rockstar and Take-Two have and haven't said, where the Q1 2027 report comes from, and why 'PC ports' are a risk.",
  contentType: "news",
  category: "news",
  mainImage: MEDIA.sunsetHighway,
  publishedAt: "2026-12-05T10:00:00Z",
  quickAnswer:
    "No. GTA 6 launched on November 19, 2026 for PlayStation 5 and Xbox Series X|S only, and Rockstar has not announced a PC version. GamesBeat reported in October that a PC release is planned for Q1 2027, citing anonymous sources, but neither Rockstar nor Take-Two has confirmed it.",
  body: flat(
    pc.h2("GTA 6 platforms today"),
    pc.p("Rockstar's official GTA VI page lists two platforms: **PlayStation 5** and **Xbox Series X|S**, with a \"Plays Best on PlayStation 5\" badge. There is no PC listing and no PC date."),
    pc.h2("The Q1 2027 PC report"),
    pc.p("On October 13, GamesBeat reported that Rockstar plans to release GTA 6 on PC in the first quarter of 2027, citing four industry sources who asked not to be named. Take-Two's November 9 earnings materials listed only PS5 and Xbox Series X|S. Asked about PC, Take-Two said that kind of news comes from its labels, meaning Rockstar."),
    pc.callout("note", "Status as of December 5, 2026", "Reported, not confirmed. We will update this page when Rockstar announces a PC version or a date."),
    pc.h2("Rockstar has done this before"),
    pc.p("A console-first launch is Rockstar's usual pattern. GTA 5 launched on PS3 and Xbox 360 in September 2013 and reached PC in April 2015. Red Dead Redemption 2 launched on consoles in October 2018 and reached PC in November 2019."),
    pc.table("Rockstar console-to-PC gaps", ["Game", "Console launch", "PC launch"], [
      ["Grand Theft Auto V", "September 2013", "April 2015"],
      ["Red Dead Redemption 2", "October 2018", "November 2019"],
      ["Grand Theft Auto VI", "November 19, 2026", "Not announced (Q1 2027 reported)"],
    ]),
    pc.h2("What about the GTA 6 \"PC ports\" online?"),
    pc.p("Since launch, unofficial builds claiming to run GTA 6 on PC have spread online. None of them comes from Rockstar. Treat any download that promises GTA 6 on PC as unsafe: unofficial executables are a common way to spread malware, and the ones in circulation are reported to be buggy and full of spoilers."),
    pc.h2("The launch in numbers"),
    pc.p("Take-Two says GTA 6 generated **$3.79 billion in worldwide retail sales through the end of launch day** and sold **32.5 million units before release**, calling it the biggest entertainment launch in history. That figure is retail value, not the revenue Take-Two keeps after platform and store cuts."),
    pc.image({ ...MEDIA.collage, caption: "Grand Theft Auto VI official artwork." }),
    pc.h2("Wait for PC, or buy a console?"),
    pc.p("If you already own a PS5 or Xbox Series X|S, there is no reason to wait. If you only play on PC, a reported window is not a date, and Rockstar's last two PC versions arrived 13 to 19 months after console. While you decide, our [GTA 6 vs GTA 5 comparison](" + LINK.physics + ") shows what the new generation adds."),
    pc.h2("GTA 6 PC FAQ"),
    pc.faq([
      ["Is GTA 6 on PC?", "No. It is on PlayStation 5 and Xbox Series X|S only."],
      ["When is the GTA 6 PC release date?", "There is no official date. GamesBeat reported a Q1 2027 target, which Rockstar and Take-Two have not confirmed."],
      ["Is GTA 6 on PS4 or Xbox One?", "No. The official platforms are PlayStation 5 and Xbox Series X|S."],
      ["Are GTA 6 PC downloads real?", "No official PC version exists. Unofficial downloads are not from Rockstar and are a malware risk."],
    ]),
  ),
  sources: [
    { label: "Rockstar Games, Grand Theft Auto VI official site", url: "https://www.rockstargames.com/VI" },
    { label: "GamesBeat, Grand Theft Auto VI's PC release is slated for Q1 2027", url: "https://gamesbeat.com/grand-theft-auto-vis-pc-release-is-slated-for-q1-2027/" },
    { label: "Forbes, GTA 6 raked in $3.8 billion in sales on first day", url: "https://www.forbes.com/sites/antoniopequenoiv/2026/11/20/gta-6-raked-in-38-billion-sales-on-first-day-the-largest-entertainment-launch-ever/" },
  ],
  tags: ["gta 6 pc", "release date", "take-two", "news"],
};

/* ------------------------------------------------------------------ 7. Satan boss fight */
const s = createBuilder("sb");
const satan: SeedArticle = {
  slug: "satan-boss-fight-circles-of-hell",
  title: "GTA 6 Satan Boss Fight: How to Start the Circles of Hell Secret Quest",
  seoTitle: "GTA 6 Circles of Hell: Secret Satan Boss Fight Location and Rewards",
  excerpt: "Find the red-lit garage in Port Gellhorn after 1 a.m., join the ritual and beat Satan for the Hellspawn Comshot Twelve shotgun and a permanent health boost.",
  contentType: "guide",
  category: "secrets",
  mainImage: MEDIA.pickupNight,
  publishedAt: "2026-12-05T09:00:00Z",
  quickAnswer:
    "Go to the red-lit garage in northern Port Gellhorn shortly after 1 a.m. Talk to Beelzebub and Dave, drink the Patriot Beer, wait for Steve the Serpent and ride the van to the woods. Stare into the fire to enter the arena. Satan is immune while his health bar is black: clear his summoned enemies until it turns red, then attack.",
  body: flat(
    s.p("Circles of Hell is one of GTA 6's strangest secrets: a late-night quest in Port Gellhorn that ends in a boss fight with Satan. Here is how to start it, the one rule that wins the fight, and what you get."),
    s.h2("Circles of Hell rewards"),
    s.ul(["**Hellspawn Comshot Twelve** shotgun", "**Circles of Hell Top**", "A **unique tattoo**", "A **permanent boost to your maximum health**"]),
    s.h2("How to start the quest"),
    s.steps(undefined, [
      ["Go to northern Port Gellhorn shortly after 1 a.m.", "Look for the garage lit in red."],
      ["Talk to Beelzebub and Dave", "Drink the Patriot Beer they give you."],
      ["Wait for Steve the Serpent", "When Steve arrives, get in the van with the group. They drive you out to the woods."],
      ["Join the ritual", "Take what they offer, sit by the fire and keep staring into the flames."],
      ["Follow the path into the arena", "The fire pulls you into another dimension."],
    ]),
    s.h2("How to beat Satan"),
    s.callout("tip", "Watch the health bar colour", "When Satan's health bar is black, he is immune. When it turns red, you can damage him."),
    s.steps(undefined, [
      ["Ignore Satan while his bar is black", "Shooting him does nothing. Turn to the enemies he summons."],
      ["Clear the exploding enemies and black goats", "These are the waves he summons while he is immune."],
      ["Attack when the bar turns red", "Unload on Satan while the window is open."],
      ["Repeat until he goes down", "If the bar goes black again, clear another wave and wait for red."],
    ]),
    s.h2("Video walkthrough"),
    s.video("z7BAbUlQXgE", "GTA 6: Secret Satan Boss Fight Quest (Perfect Score)"),
    s.h2("More GTA 6 secrets"),
    s.p("Easter eggs with real rewards are worth chasing. The [presidential tank bunker](" + LINK.tank + ") hands you a tank and a rifle, and [Vanessa's Growler](" + LINK.growler + ") unlocks a car and a garage."),
    s.h2("Circles of Hell FAQ"),
    s.faq([
      ["What time does the GTA 6 Satan quest start?", "Shortly after 1 a.m. in game, at the red-lit garage in northern Port Gellhorn."],
      ["How do you damage Satan in GTA 6?", "Only while his health bar is red. When it is black, clear the enemies he summons until it turns red again."],
      ["What do you get for beating Satan?", "The Hellspawn Comshot Twelve shotgun, the Circles of Hell Top, a unique tattoo and a permanent maximum-health boost."],
    ]),
  ),
  sources: [{ label: "Perfect Score, GTA 6: Secret Satan Boss Fight Quest (YouTube)", url: "https://youtu.be/z7BAbUlQXgE" }],
  tags: ["circles of hell", "satan", "easter egg", "port gellhorn", "secret quest"],
};

export const SEED_ARTICLES: SeedArticle[] = [
  spendingProblem,
  luciaBreakup,
  bikeGlide,
  update01003News,
  rdr2Comparison,
  mindseyeComparison,
  luciaMissions,
  luciaBond,
  mandy,
  rare,
  growler,
  tank,
  physics,
  mechanics,
  pcNews,
  satan,
];
