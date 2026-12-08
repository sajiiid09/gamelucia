/**
 * December 2026 articles: two side-by-side comparison guides sourced from
 * final_clips gameplay tests (MindsEye and Red Dead Redemption 2), one news
 * breakdown of Rockstar's major post-launch patch (Update 01.003.000), and
 * three more: the BMX bike glide glitch, breaking up with Lucia and the
 * endings it unlocks, and the "nothing to spend money on" complaint.
 * Every claim is tied to the listed sources; nothing is invented.
 */
import type { SeedArticle } from "./articles";
import { createBuilder, flat } from "./blocks";
import { MEDIA } from "./media";

const LINK = {
  physics: "/games/gta-6/comparisons/gta-6-vs-gta-5-physics",
  mindseye: "/games/gta-6/comparisons/gta-6-vs-mindseye",
  rdr2: "/games/gta-6/comparisons/gta-6-vs-rdr2-physics-details",
  mechanics: "/games/gta-6/guides/hidden-mechanics-controls",
  pc: "/games/gta-6/news/gta-6-pc-release-date",
  missions: "/games/gta-6/guides/lucia-romance-missions",
};

/* ------------------------------------------------------------------ 1. GTA 6 vs MindsEye */
const me = createBuilder("me");
export const mindseyeComparison: SeedArticle = {
  slug: "gta-6-vs-mindseye",
  title: "GTA 6 vs MindsEye: Fire, Hydrants, Explosions and Water Tested Side by Side",
  seoTitle: "GTA 6 vs MindsEye Comparison: Is It Really a GTA 6 Killer?",
  excerpt: "MindsEye was pitched by fans as a rival to GTA 6 because of its ex-Rockstar leadership. Four side-by-side physics tests show where each engine stands.",
  contentType: "comparison",
  category: "comparisons",
  mainImage: MEDIA.burningCar,
  publishedAt: "2026-12-07T19:00:00Z",
  quickAnswer:
    "In side-by-side physics tests covering fire, fire hydrants, explosions and water, GTA 6's RAGE engine is ahead of MindsEye's Unreal Engine 5 setup on systemic world reactions: fire spreads onto the player, hydrant water turns dirt into wet mud that tyres dig into, explosions throw up larger fireballs and water rolls in waves rather than simple splashes.",
  body: flat(
    me.p("MindsEye drew instant comparisons to Grand Theft Auto VI because Build a Rocket Boy was founded by former Rockstar North president Leslie Benzies. Once both games were playable, comparison channels put them through the same sandbox stress tests. Here is how GTA 6 and MindsEye compare across four core physics tests from Realistic GameZ's 4K side-by-side footage."),
    me.table("GTA 6 vs MindsEye: 4 physics tests at a glance", ["Test", "MindsEye (Unreal Engine 5)", "GTA 6 (RAGE)"], [
      ["Fire", "Car burns in place without spreading to the player", "Fire spreads outward and catches the player, leading to Wasted"],
      ["Fire hydrants", "Shoots a vertical water geyser straight up", "Shoots a geyser and turns surrounding ground into wet mud tyres dig into"],
      ["Explosions", "Throws debris outward on impact", "Sends a large fireball into the sky with heavier blast reaction"],
      ["Water physics", "Splashes around your feet when wading", "Generates rolling waves that push past your legs"],
    ]),
    me.h2("1. Fire propagation"),
    me.p("Set a car alight in MindsEye and the flames stay mostly contained to the vehicle shell. In GTA 6, fire behaves as a spreading hazard: stand too close and it catches onto your character, turning a simple wreck into a quick Wasted screen."),
    me.h2("2. Fire hydrants and wet ground"),
    me.p("Both games send a column of water into the air when you smash a street hydrant. The difference is what happens on the ground around it. In GTA 6, the runoff softens the surface into wet mud and tyres visibly dig into it as you drive through."),
    me.image({ ...MEDIA.policeDrift, caption: "Vice City street pursuit from the GTA 6 launch trailer." }),
    me.h2("3. Explosions"),
    me.p("MindsEye leans on Unreal Engine 5 particle bursts that scatter debris cleanly across the street. GTA 6's explosions are heavier and more theatrical, sending a tall fireball upward and shaking the immediate surroundings."),
    me.h2("4. Water physics"),
    me.p("Walk into shallow water in MindsEye and you get local splashes around your feet. In GTA 6, the water surface reacts with rolling waves that move past your legs as you wade, matching the fluid upgrades we documented in our [GTA 6 vs GTA 5 physics comparison](" + LINK.physics + ")."),
    me.h2("Different design goals"),
    me.p("Part of the gap comes down to genre and scope. MindsEye is built around tighter, narrative-driven sci-fi action sequences in Unreal Engine 5, whereas GTA 6 is an open-world sandbox engineered from the ground up in Rockstar's RAGE engine for emergent chaos across Leonida."),
    me.h2("Watch the side-by-side comparison"),
    me.video("LGpSYIdkoz4", "GTA 6 vs MindsEye - So THIS Is The 'GTA 6 Killer'? (Realistic GameZ)"),
    me.h2("Verdict"),
    me.p("MindsEye delivers clean cinematic set pieces, but in open-world physics and environmental reactivity it is not a GTA 6 killer. For a closer benchmark against Rockstar's own previous gold standard, see our [GTA 6 vs Red Dead Redemption 2 comparison](" + LINK.rdr2 + ")."),
    me.h2("GTA 6 vs MindsEye FAQ"),
    me.faq([
      ["Why do people compare MindsEye to GTA 6?", "MindsEye was developed by Build a Rocket Boy, the studio founded by former Rockstar North president Leslie Benzies, who produced earlier Grand Theft Auto games."],
      ["Which engine does each game use?", "GTA 6 runs on Rockstar's proprietary RAGE engine. MindsEye is built on Unreal Engine 5."],
      ["Which game has better open-world physics?", "In side-by-side tests of fire spread, hydrants, explosions and water simulation, GTA 6 shows deeper environmental reactivity."],
    ]),
  ),
  sources: [
    { label: "Realistic GameZ, GTA 6 vs MindsEye - So THIS Is The 'GTA 6 Killer'? (YouTube)", url: "https://youtu.be/LGpSYIdkoz4" },
  ],
  tags: ["gta 6 vs mindseye", "mindseye", "physics", "comparison", "unreal engine 5"],
};

/* ------------------------------------------------------------------ 2. GTA 6 vs RDR 2 */
const rd = createBuilder("rd");
export const rdr2Comparison: SeedArticle = {
  slug: "gta-6-vs-rdr2-physics-details",
  title: "GTA 6 vs Red Dead Redemption 2: 14 Physics and Detail Tests Compared",
  seoTitle: "GTA 6 vs RDR 2 Physics and Details: 14 Side-by-Side Tests",
  excerpt: "Rockstar's 2018 detail benchmark meets Leonida. Fourteen side-by-side tests from Realistic GameZ and Comparaholic covering water, gators, ragdolls, fire, robberies and Focus Mode.",
  contentType: "comparison",
  category: "comparisons",
  mainImage: MEDIA.keysBridge,
  publishedAt: "2026-12-07T19:05:00Z",
  quickAnswer:
    "GTA 6 builds directly on Red Dead Redemption 2's RAGE foundation rather than replacing it: both games share deep mud, foliage, fire and ragdoll systems, while GTA 6 pushes fluid splashes, urban robbery AI, modern combat animations and Focus Mode further on PS5 and Xbox Series X|S hardware.",
  body: flat(
    rd.p("For eight years, Red Dead Redemption 2 was the standard every open-world game — including GTA 5 — was measured against. Now that GTA 6 is out on PS5 and Xbox Series X|S, two separate side-by-side breakdowns from Realistic GameZ and Comparaholic put 14 matching scenarios head to head. Here is every test covered across both videos."),
    rd.h2("Part 1: Nature, combat and water (7 tests)"),
    rd.p("Realistic GameZ tested seven outdoor and combat systems that RDR 2 was famous for, repeating each action in GTA 6's Grassrivers and Vice City areas:"),
    rd.table("Realistic GameZ: 7 physics tests", ["Test", "What is compared"], [
      ["Bullets vs water", "Impact plumes, ripples and surface splash behaviour when firing into water"],
      ["Gator attack", "Swamp alligator lunge animations and predator reactions in Lemoyne vs Grassrivers"],
      ["Fist fight", "Melee hit weight, dodges and knockdowns in close-quarters brawls"],
      ["Grass fire", "How flames catch dry vegetation and spread across open ground"],
      ["Bush physics", "Foliage bending and parting as the character pushes through dense brush"],
      ["Swimming", "Water displacement, stroke animations and wake trails while swimming"],
      ["Hunting shot", "Wildlife reactions and ballistic impact when shooting animals at range"],
    ]),
    rd.video("39xFJINH5YY", "GTA 6 vs RDR 2 - Graphics and Details Comparison (Realistic GameZ)"),
    rd.h2("Part 2: Ragdolls, crime and Focus Mode (7 tests)"),
    rd.p("Comparaholic ran a second set of seven tests focused on falls, law enforcement, store hold-ups and Rockstar's slow-motion targeting systems:"),
    rd.table("Comparaholic: 7 obsessive tests", ["Test", "What is compared"], [
      ["Cliff fall", "How the character loses footing and tumbles down steep terrain"],
      ["Waterfall jump", "Mid-air ragdoll transition and splash impact from height"],
      ["Ragdoll tumble", "Momentum, limb recovery and ground friction after high-speed knocks"],
      ["Getting busted", "How lawmen and Vice City police arrest a surrendering player"],
      ["Store robbery", "Clerk reactions, intimidation prompts and witness escalation"],
      ["Set on fire", "Character panic animations and burn progression when catching fire"],
      ["Dead Eye vs Focus Mode", "Slow-motion threat highlighting in RDR 2 compared with GTA 6's L3 + R3 Focus Mode"],
    ]),
    rd.image({ ...MEDIA.oceanDrive, caption: "Vice City street life and lighting from GTA 6 Trailer 2." }),
    rd.h2("Where GTA 6 pulls ahead — and where RDR 2 still holds up"),
    rd.p("GTA 6's biggest gains are in **fluid dynamics**, **crowd and robbery AI**, and **modern hardware density** (higher-resolution foliage, denser reflections and faster streaming across Vice City and the Leonida Keys). If you have not used GTA 6's **Focus Mode** yet, press **L3 + R3** together during a robbery to highlight safe-code holders, guards and cameras — we list the full controls in our [25 GTA 6 hidden mechanics guide](" + LINK.mechanics + ")."),
    rd.p("At the same time, the tests show why Red Dead Redemption 2 aged so well: its slower pace, heavy melee animations and wildlife behaviour still stand remarkably close to GTA 6 in isolated outdoor comparisons."),
    rd.video("2MNFMkA0coQ", "Obsessive Comparison: GTA VI vs. Red Dead Redemption 2 (Comparaholic)"),
    rd.h2("More GTA 6 comparisons"),
    rd.p("Want to see how far the Grand Theft Auto series itself jumped? Read our [GTA 6 vs GTA 5 physics comparison](" + LINK.physics + ") or our [GTA 6 vs MindsEye breakdown](" + LINK.mindseye + ")."),
    rd.h2("GTA 6 vs RDR 2 FAQ"),
    rd.faq([
      ["Do GTA 6 and RDR 2 use the same engine?", "Both games run on Rockstar's proprietary RAGE engine, with GTA 6 using a newer generation built specifically for PS5 and Xbox Series X|S."],
      ["Does GTA 6 have Dead Eye like RDR 2?", "GTA 6 has Focus Mode (activated by pressing L3 + R3 together), which slows things down and highlights threats, armed NPCs, cameras and safe-code holders."],
      ["Are alligators in GTA 6 like in RDR 2?", "Yes. Alligators inhabit the Grassrivers wetlands in Leonida and can ambush players near the water just as they do in RDR 2's Bayou Nwa."],
    ]),
  ),
  sources: [
    { label: "Realistic GameZ, GTA 6 vs RDR 2 - Graphics and Details Comparison (YouTube)", url: "https://youtu.be/39xFJINH5YY" },
    { label: "Comparaholic, Obsessive Comparison: GTA VI vs. Red Dead Redemption 2 (YouTube)", url: "https://youtu.be/2MNFMkA0coQ" },
  ],
  tags: ["gta 6 vs rdr2", "red dead redemption 2", "physics", "graphics", "comparison"],
};

/* ------------------------------------------------------------------ 3. GTA 6 Update 01.003.000 */
const up = createBuilder("u3");
export const update01003News: SeedArticle = {
  slug: "gta-6-update-01-003-000-patch-notes",
  title: "GTA 6 Update 01.003.000 Patch Notes: Story Blockers, Phone Bug and Robbery Fixes",
  seoTitle: "GTA 6 Update 01.003.000 Patch Notes (PS5 & Xbox Series X|S)",
  excerpt: "Rockstar's major post-launch patch (Title Update 930.087.001) addresses over 100 bugs across PS5 and Xbox Series X|S, including Chapter 3 mission locks, black screens and store robbery prompts.",
  contentType: "news",
  category: "news",
  mainImage: MEDIA.sunsetHighway,
  publishedAt: "2026-12-07T19:10:00Z",
  quickAnswer:
    "GTA 6 Update 01.003.000 on PS5 (~1.18 GB) and 1.0.3.0 on Xbox Series X|S (~2.34 GB) — Rockstar Title Update 930.087.001 — ships over 100 fixes. Headline changes include story-mission progression blockers (Catering Truck, Missing Tourists, It's a Date), Xbox suspend/resume frame-rate drops, a first-person phone lock bug, and removing the cooldown on the Threaten prompt during store robberies.",
  body: flat(
    up.p("Rockstar Games has rolled out **Title Update 930.087.001** for Grand Theft Auto VI on PlayStation 5 and Xbox Series X|S, appearing as **version 01.003.000** on PS5 and **1.0.3.0** on Xbox. It is the largest post-launch stability pass since the November 19 launch, targeting story blockers, crashes, weather glitches and several frustrating gameplay quirks."),
    up.table("Update 01.003.000 download info", ["Platform", "Version", "Approximate size"], [
      ["PlayStation 5", "01.003.000", "~1.18 GB (phased rollout)"],
      ["Xbox Series X|S", "1.0.3.0", "~2.34 GB"],
    ]),
    up.h2("Story and mission progression fixes"),
    up.p("The bulk of the patch focuses on preventing soft-locks across main chapters and optional side missions:"),
    up.ul([
      "**Catering Truck:** Fixed a bug where the mission could appear twice and block completion. If you already saw the duplicate prompt, rebooting the game after updating clears it.",
      "**Missing Tourists (Chapter 3):** Fixed a character-switch lock that stopped players from switching between Jason and Lucia after finishing the mission.",
      "**It's a Date:** Fixed an issue where the mission map blip disappeared completely. (If you are tracking relationship choices in this mission, see our [Lucia romance missions guide](" + LINK.missions + ").)",
      "**General story and side missions:** Resolved multiple triggers across chapters where story missions failed to appear or optional objectives became stuck.",
    ]),
    up.h2("Crashes, black screens and Xbox performance"),
    up.ul([
      "Fixed multiple crashes, freezes and infinite **black screen** hangs.",
      "Fixed an **Xbox Series X|S** issue where frame rates dropped or behaved erratically after resuming the game from a suspended state.",
      "Fixed audio bugs causing missing or out-of-sync dialogue and sound effects.",
    ]),
    up.image({ ...MEDIA.collage, caption: "Grand Theft Auto VI official key art." }),
    up.h2("Gameplay, phone and robbery improvements"),
    up.ul([
      "**Store robberies:** Removed the multi-second cooldown delay on the **Threaten** prompt when aiming at cashiers, making hold-ups flow far more smoothly.",
      "**First-person phone lock:** Fixed a bug that trapped players permanently in first-person view while using the in-game phone, plus a bug where phone apps incorrectly showed as unavailable.",
      "**Police witnesses:** Addressed wanted-system issues where police could react without proper witnesses.",
      "**Weather and time of day:** Fixed weather cycles freezing or changing too rapidly, plus a Chapter 2 bug that froze the in-game clock.",
      "**Character quirks:** Fixed a bug leaving characters permanently sweaty, and an issue where Jason could lose the bag containing Lucia's clothes.",
      "**GPS and map markers:** Fixed navigation routing glitches and missing map markers.",
    ]),
    up.callout("note", "What about the screen vignette?", "Players have also debated the darkened screen edges (vignette) during gameplay. While Rockstar patched bugs that made it overly aggressive, the studio treats the subtle vignette as an intentional visual choice, and there is still no official toggle slider as of this update."),
    up.h2("What comes next"),
    up.p("Rockstar has been shipping post-launch patches on a weekly cadence, so expect additional stability and quality-of-life updates through December. Still waiting on a PC version? Check our [GTA 6 PC release date tracker](" + LINK.pc + ") for the latest official status."),
    up.h2("Update 01.003.000 FAQ"),
    up.faq([
      ["What is the latest GTA 6 patch version?", "Title Update 930.087.001, listed as 01.003.000 on PS5 and 1.0.3.0 on Xbox Series X|S."],
      ["How big is GTA 6 Update 01.003.000?", "Around 1.18 GB on PlayStation 5 and 2.34 GB on Xbox Series X|S."],
      ["Did Update 01.003.000 fix the Catering Truck bug?", "Yes. Update the game and reboot if the duplicate mission prompt was already on your save."],
    ]),
  ),
  sources: [
    { label: "Rockstar Games Support", url: "https://support.rockstargames.com/" },
    { label: "Push Square, GTA 6 Update 01.003.000 coverage", url: "https://www.pushsquare.com/" },
    { label: "Rockstar Intel, GTA 6 Title Update coverage", url: "https://rockstarintel.com/" },
  ],
  tags: ["patch notes", "update 01.003.000", "ps5", "xbox series x", "news"],
};

/* ------------------------------------------------------------------ 4. How to bike glide */
const LINK2 = {
  breakup: "/games/gta-6/guides/break-up-with-lucia-endings",
  bond: "/games/gta-6/guides/lucia-relationship-intimate-scenes",
};

const bg = createBuilder("bg");
export const bikeGlide: SeedArticle = {
  slug: "how-to-bike-glide-bmx-glitch",
  title: "How to Bike Glide in GTA 6: The Flying BMX Glitch, Step by Step",
  seoTitle: "How to Bike Glide in GTA 6 (Flying BMX Glitch + Cheat Method)",
  excerpt: "GTA 5's floating BMX trick is back. Here is the Sea Sparrow helicopter method, the faster cheat-code version from the radio tower, and the wheelie controls that make the glide work.",
  contentType: "guide",
  category: "guides",
  mainImage: MEDIA.biplane,
  publishedAt: "2026-12-08T18:00:00Z",
  quickAnswer:
    "Ride a BMX onto the side skids of a Sea Sparrow as Jason, switch to Lucia and fly as high as you can, switch back to Jason, then fall backwards off the helicopter and hold a wheelie (left stick back) in the air. The bike floats down slowly instead of dropping. With the story finished you can skip the helicopter: spawn a BMX with a cheat and launch off the radio tower instead.",
  body: flat(
    bg.p("Bike gliding was one of GTA 5's best-known physics glitches: hold a wheelie in mid-air on a BMX and the bike floats down like a paraglider instead of falling. Players found it still works in Grand Theft Auto VI within two weeks of launch. Insider Gaming published the full method on December 4, crediting a tutorial by LeonidaStunts. Below is that method, the shortcut, and the controls you need."),
    bg.callout("note", "It is a glitch, not a feature", "Rockstar has not documented bike gliding, and title updates have already changed other physics quirks. If a later patch removes it, this guide will say so."),

    bg.h2("The controls that make it work"),
    bg.p("The glide is just a wheelie held while airborne. GTA Playbook lists the BMX controls (tested on PS5, version 1.002.001):"),
    bg.table("GTA 6 BMX controls", ["Action", "PlayStation", "Xbox"], [
      ["Pedal", "R2", "RT"],
      ["Sprint pedal", "Cross", "A"],
      ["Wheelie (lift front wheel)", "Left stick back", "Left stick back"],
      ["Bunny hop", "Circle", "B"],
      ["Get off", "Triangle", "Y"],
    ]),
    bg.p("Pull too far back on the ground and the rider falls off the back, so practise finding the balance point before you try it from height."),

    bg.h2("Method 1: The Sea Sparrow helicopter (any time)"),
    bg.p("This version needs both protagonists, so it works mid-story as long as you can switch freely between Jason and Lucia."),
    bg.steps("Bike glide with a helicopter", [
      ["Get a BMX", "Insider Gaming says one is always left at the BMX circuit in Hamlet, north of Key Lento, for the nearby BMX stunt challenge. The poorer outskirts of Vice City are another place to find one."],
      ["Get a Sea Sparrow", "The same article says a Sea Sparrow always spawns at a drone race site not far from the Hamlet BMX track. Park it on open, flat ground."],
      ["Ride onto the skids as Jason", "Pedal the BMX up onto the helicopter's side skids and stop there."],
      ["Switch to Lucia and fly up", "Take Lucia into the pilot seat and climb as high as you can. More height means a longer glide."],
      ["Switch back to Jason", "He is still sitting on the BMX on the skid."],
      ["Fall backwards and hold a wheelie", "Roll off the back of the skid and hold the left stick back the whole way down. The bike should float rather than drop."],
    ]),
    bg.callout("tip", "If you drop like a rock", "You have probably let go of the wheelie. The front wheel has to stay up for the whole fall; a short release usually ends the glide."),

    bg.image({ ...MEDIA.keysBridge, caption: "The Keys, where the Hamlet BMX track sits north of Key Lento." }),

    bg.h2("Method 2: The BMX cheat and the radio tower (post-story)"),
    bg.p("Once cheats are unlocked you can spawn a BMX anywhere and skip the helicopter entirely. Insider Gaming says to take it to the top of the radio tower, which it calls the tallest tower in the game, and launch from there with either character on their own."),
    bg.steps("Spawn the BMX", [
      ["Open the phone", "Hold L1 and press R1 (LB and RB on Xbox) from the phone menu, as Insider Gaming describes it."],
      ["Enter the code", "LEFT, UP, RIGHT, DOWN, LEFT, LEFT, UP, RIGHT."],
      ["Climb and launch", "Ride or carry the BMX up the radio tower, roll off the edge and hold the wheelie."],
    ]),
    bg.callout("warning", "Cheats switch off saving", "Sources disagree on how cheats unlock. Insider Gaming says you need the story completed plus five fitness challenges; the snowjob comparison video says finishing the story and 100 workouts. Both agree using one disables saving, so save first."),

    bg.h2("Other reported methods"),
    bg.p("Short-form clips describe a simpler version: reverse a BMX off a very high ledge and hold reverse the whole way down. We have not seen this confirmed by a written guide yet, so treat it as unverified and try the helicopter method if it does not work for you."),

    bg.h2("Bike glide FAQ"),
    bg.faq([
      ["Does bike gliding work on motorcycles in GTA 6?", "Every working method reported so far uses a BMX. We have found no source confirming a glide on motorbikes like the Maibatsu dirt bike."],
      ["Do I need cheats to bike glide?", "No. The Sea Sparrow method uses no cheats and does not disable saving."],
      ["Can I bike glide with only one character?", "Only with the cheat method. The helicopter method needs Jason on the bike and Lucia flying."],
      ["Where is the best place to bike glide?", "Insider Gaming recommends the radio tower, the tallest structure it found, for the cheat method. With a helicopter, height is limited only by how high you fly."],
    ]),
  ),
  sources: [
    { label: "Insider Gaming, How To Do The Bike Glitch in GTA 6: Flying BMX Trick, Explained", url: "https://insider-gaming.com/how-to-do-the-bike-glitch-in-gta-6-flying-bmx-trick-explained/" },
    { label: "GTA Playbook, How to Wheelie in GTA 6: Dirt Bikes, BMX and the Challenge", url: "https://gtaplaybook.com/gta6/guides/riding-motorcycles/" },
    { label: "snowjob, GTA 6 Has One Problem… It's Called San Andreas (YouTube)", url: "https://youtu.be/lQJqmCf7vOE" },
  ],
  tags: ["bike glide", "bmx", "glitch", "sea sparrow", "cheats", "stunts"],
};

/* ------------------------------------------------------------------ 5. Breaking up with Lucia */
const bu = createBuilder("bu");
export const luciaBreakup: SeedArticle = {
  slug: "break-up-with-lucia-endings",
  title: "Can You Break Up With Lucia in GTA 6? Every Breakup Choice and the Endings It Unlocks",
  seoTitle: "GTA 6 Break Up With Lucia: How to Split Up and Every Ending",
  excerpt: "Yes, Jason and Lucia can split up. How to drop the relationship low enough, the Stay Together / Split Up choice before Abe's office, and every ending that is only possible once they are broken up.",
  contentType: "guide",
  category: "guides",
  mainImage: MEDIA.nightDrive,
  publishedAt: "2026-12-08T18:10:00Z",
  quickAnswer:
    "Let the relationship meter fall to its lowest levels, then in Chapter 5's Protective Custody, on the way to meet Abe, the couple has the talk and you get two buttons: Stay Together or Split Up. Pick Split Up and Lucia asks \"We done?\" From there the breakup-only endings open up, including the only ending where Jason gets away: on the road with Rocco, while Lucia surrenders and raises Tommy without him.",
  body: flat(
    bu.p("Jason and Lucia share one relationship meter, and if you neglect it badly enough the game lets you end things for good. It is the only route to some of GTA 6's endings, including the one where Jason actually escapes. We built this from Blin.'s breakup short and four published ending guides. They agree on the choice itself but not on every requirement, and we flag the gaps."),
    bu.p("For how the meter works day to day, see our [Lucia relationship guide](" + LINK2.bond + ") and the mission-by-mission [romance missions list](" + LINK.missions + ")."),

    bu.h2("Step 1: Drive the relationship down"),
    bu.p("There is no break-up button you can press any time. games.gg says neglect first turns the romance platonic while they stay criminal partners. To reach a split, you need the hearts at the bottom. Reported ways to lower them:"),
    bu.ul([
      "**Hide that Brian retired.** In Day Release, let the timer run out without telling Lucia (games.gg and Blin.).",
      "**Show up late to pick Lucia up from prison** (Blin.).",
      "**Leave the house unfinished** in Chapter 1, such as an unpainted wall or no walls (games.gg).",
      "**Choose Participate in Safe Word** (games.gg).",
      "**Ignore each other.** Beebom says skipping hangouts and ignoring calls and texts breaks the heart icon between them.",
    ]),
    bu.callout("note", "How low is low enough?", "Our romance missions guide cites ConquestCapped saying the option needs Not So Hot or Running on Empty. games.gg says no exact cutoff is confirmed. Beebom watches for the heart icon to break."),

    bu.h2("Step 2: The talk before Abe's office"),
    bu.p("In Chapter 5's **Protective Custody**, right before you go in to meet Abe, the two of them stop to talk. Blin.'s clip shows two versions of the scene:"),
    bu.ul([
      "**Jason opens:** he asks how Lucia is feeling and she tells him it has all been too much.",
      "**Lucia opens:** she asks for another shot, and the game gives you two buttons: **Stay Together** or **Split Up**.",
    ]),
    bu.p("Hit Split Up and Lucia asks, \"So, that's it then. We done?\" Jason answers that they are. The meter then shows the broken-up state for the rest of the story. Save before Protective Custody if you want to see both sides."),
    bu.callout("warning", "Older guides say you can't", "VGC's launch-day guide and ixbt.games said the couple cannot split. Later guides, Blin.'s gameplay and Beebom all show the Split Up choice, so it does exist; it just needs a low enough meter."),

    bu.h2("Every ending you can reach after a breakup"),
    bu.p("ScreenRant counts eight major endings driven by three things: the relationship, each character's Criminal Profile and BuckMe Family Savings. Four of them need the couple to be broken up or on bad terms:"),
    bu.table("GTA 6 breakup endings", ["Ending", "What happens", "Reported requirements"], [
      ["Jason Escapes With Rocco", "Lucia surrenders and takes a deal; Jason gets away with Nico's dog Rocco as Leonida's most wanted fugitive", "Broken up, both Criminal Profiles at Professional, $500,000+ in savings"],
      ["The Sacrifice (Stay Down)", "Jason dies; Lucia is arrested, takes a plea deal and later returns to crime", "Poor or broken-up relationship, Hardened profile or worse, choose Stay Down"],
      ["Defend Jason", "Lucia defends her ex and both die", "Poor or broken-up relationship, choose Defend Jason"],
      ["Méndez's Betrayal", "The couple is cuffed and taken to the swamps; only two skulls appear in the credits", "Any relationship, choose Take Deal with Méndez (ScreenRant)"],
    ]),
    bu.h3("The ending only a breakup unlocks"),
    bu.p("Blin. calls it the only way to get the ending where Jason actually gets away: on the road with a beard and Rocco riding shotgun, while Lucia turns herself in and raises their son Tommy without him. ScreenRant adds that below $2 million Jason leaves a bag of money outside her home; at $2 million Lucia buys a new house."),
    bu.callout("warning", "Guides disagree on the Méndez choice", "The Tab and games.gg say you must accept Méndez's deal for the Rocco ending. ScreenRant's table lists Shoot. Beebom gives different profile conditions too (Jason's profile lower than Lucia's, or a non-lethal escape). Keep a manual save before the finale."),

    bu.h2("If you want the family ending instead"),
    bu.p("Keep the hearts up. The happiest endings in ScreenRant's and The Tab's lists, Jason Takes the Fall and Two Years Later, need the couple together at Hot Together, with $2 million in Family Savings for the full reunion. Our [relationship guide](" + LINK2.bond + ") covers how to raise the meter."),

    bu.h2("Watch the breakup scene"),
    bu.video("wUi7dIcCfrI", "What Happens If You Break Up With Lucia In GTA 6? (Blin.)", "Both versions of the talk, the Stay Together / Split Up choice and the ending it leads to.", "2026-11-27"),

    bu.h2("GTA 6 breakup FAQ"),
    bu.faq([
      ["Can Jason and Lucia break up in GTA 6?", "Yes. With a low relationship meter, Chapter 5's Protective Custody offers Stay Together or Split Up before you meet Abe."],
      ["Is there a break-up button?", "No. You only get the choice once, during the talk before Abe's office, and only if the meter is low."],
      ["Which ending needs a breakup?", "Jason Escapes With Rocco, the only ending where Jason gets away free, needs the couple broken up. Guides also list Professional profiles and $500,000 in savings."],
      ["Can you undo the breakup?", "No source reports a way to get back together afterwards. Save before Protective Custody."],
    ]),
  ),
  sources: [
    { label: "Blin., What Happens If You Break Up With Lucia In GTA 6? (YouTube)", url: "https://youtube.com/shorts/wUi7dIcCfrI" },
    { label: "Beebom, Can Jason and Lucia Break Up in GTA 6? Answered", url: "https://beebom.com/gta-6-jason-lucia-break-up/" },
    { label: "games.gg, Grand Theft Auto 6 Breakup Endings: Choices and Requirements", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-breakup-endings-choices-relationship-requirements/" },
    { label: "ScreenRant, GTA 6: All Endings & How To Get Them", url: "https://screenrant.com/gta-6-complete-ending-guide/" },
    { label: "The Tab, There are eight possible GTA VI endings", url: "https://thetab.com/2026/11/30/there-are-eight-possible-gta-vi-endings-and-these-choices-decide-if-jason-and-lucia-survive" },
  ],
  tags: ["lucia", "jason", "breakup", "endings", "protective custody", "rocco"],
};

/* ------------------------------------------------------------------ 6. Nothing to spend money on */
const sp = createBuilder("sp");
export const spendingProblem: SeedArticle = {
  slug: "nothing-to-spend-money-on",
  title: "GTA 6 Has Nothing to Spend Money On? Why Players Miss San Andreas' Properties and Casinos",
  seoTitle: "GTA 6 Nothing to Spend Money On: Players Want Properties and Casinos",
  excerpt: "Finish GTA 6 and your bank balance has almost nowhere to go: eight garages, no businesses, no stock market and casinos you can't gamble in. Here is what players are saying and how it stacks up against San Andreas.",
  contentType: "explainer",
  category: "news",
  mainImage: MEDIA.oceanDrive,
  publishedAt: "2026-12-08T18:20:00Z",
  quickAnswer:
    "Players report that once the story ends, GTA 6 money has few uses: vehicle mods, clothes, weapons and up to eight garages. There are no buyable businesses, no working stock market, and Leonida's casinos are on the map but closed to gambling. Rockstar said Jason and Lucia's story \"didn't feel like the right place\" to introduce gambling. San Andreas, by contrast, let CJ buy safehouses and income-paying businesses and gamble at blackjack, roulette, slots, video poker and the horses.",
  body: flat(
    sp.p("GTA 6 hands out money constantly: robberies, heists, side jobs, Family Savings. The complaint growing since launch is that there is not much to do with it. A Reddit thread on November 23 titled \"There is nothing to spend money on\" got the ball rolling, a viral post on November 27 said the poster could not buy cars, properties, planes, boats or stocks after the credits, and outlets including 3DM and IGGM have since written it up."),

    sp.h2("What you can actually buy"),
    sp.p("It is not literally nothing. IGGM lists the money sinks players have found:"),
    sp.ul([
      "**Vehicle customisation** at mod shops.",
      "**Clothing and weapons.**",
      "**Garages:** eight of them according to the snowjob video, bought through an app. IGGM calls them the main purchasable real estate.",
    ]),
    sp.p("What players say is missing: houses or apartments to buy, businesses that pay you back, aircraft and boats to own, and a stock market. IGGM says launch guides have not found a working one. Safehouses exist, but they come with the story, which makes sense for two fugitives."),
    sp.callout("note", "Money does matter for the ending", "Family Savings is not pointless: reported endings need $500,000 or $2 million saved. The complaint is about what money does after that."),
    sp.p("Which endings need which savings total is covered in our [breakup and endings guide](" + LINK2.breakup + ")."),

    sp.h2("The casino you can't gamble in"),
    sp.p("Casinos are on Leonida's map, but you can't play anything inside. As quoted in snowjob's comparison video, Rockstar's explanation is that \"Jason and Lucia's story didn't feel like the right place for us to introduce gambling.\" That closes off the classic GTA way to burn through a fortune."),

    sp.h2("How San Andreas handled it in 2004"),
    sp.p("The comparison players keep reaching for is GTA San Andreas. Snowjob's video, \"GTA 6 Has One Problem… It's Called San Andreas\", scores the two games 15 to 4 in San Andreas' favour on freedom to mess around. Money is a big part of that:"),
    sp.table("Spending money: San Andreas vs GTA 6", ["", "GTA San Andreas (2004)", "GTA 6 (2026)"], [
      ["Property", "Safehouses all over the state", "Eight garages; safehouses come with the story"],
      ["Businesses", "Assets that pay income, such as an airstrip, a car showroom and a toy shop", "None reported"],
      ["Gambling", "Blackjack, roulette, slots, video poker and horse betting", "Casinos on the map, but no gambling"],
      ["Cheats", "Available from the first minute", "Must be unlocked; using one disables saving"],
      ["Cities", "Three: Los Santos, San Fierro, Las Venturas", "One huge city plus surrounding towns"],
    ]),
    sp.p("The video also lists dual wielding, the jetpack, drivable trains, six girlfriends, working ambulance and firetruck side jobs, recruitable gang members, 50+ capturable territories, RC toys, skill schools and three chooseable fighting styles. GTA 6 has none of these in the same form."),

    sp.h2("Is this a fair complaint?"),
    sp.p("Partly. GTA 6 is the far better-looking, more reactive game, and the same video concedes the map is \"way bigger\". The reasoning behind fewer purchases is also consistent: Jason and Lucia are a couple on the run, not empire builders. But the reward loop suffers. If every robbery ends with a bigger number and nothing to spend it on, the incentive to keep robbing fades once the story is done."),
    sp.p("Rockstar has not announced any property, business or stock-market additions for story mode. Producer Rob Nelson's November interview with The Verge, as summarised by IGGM, says the game returns you to a point before the finale with access to a safehouse that has a garage, helipad and gym, but no new spending systems."),

    sp.h2("Watch the San Andreas comparison"),
    sp.video("lQJqmCf7vOE", "GTA 6 Has One Problem… It's Called San Andreas (snowjob)", "15 things San Andreas does that GTA 6 doesn't, from dual wielding to the casino.", "2026-12-04"),

    sp.h2("GTA 6 money FAQ"),
    sp.faq([
      ["Can you buy property in GTA 6?", "Only garages, eight in total, bought through an app. Houses and businesses are not for sale; safehouses come with the story."],
      ["Can you gamble in GTA 6?", "No. Casinos appear on the map but have no playable games. Rockstar said the story wasn't the right place to introduce gambling."],
      ["Is there a stock market in GTA 6?", "No working stock market has been found in story mode as of early December 2026."],
      ["What should I spend money on in GTA 6?", "Garages, vehicle mods, clothes and weapons, and Family Savings, which decides which endings you can get."],
    ]),
  ),
  sources: [
    { label: "snowjob, GTA 6 Has One Problem… It's Called San Andreas (YouTube)", url: "https://youtu.be/lQJqmCf7vOE" },
    { label: "IGGM, GTA 6 Players Are Asking One Big Question: What Is the Point of Making Money?", url: "https://www.iggm.com/news/gta-6-money-endgame-spending-problem" },
    { label: "3DM, Players Say There's Nothing to Do After Beating GTA 6: No Way to Spend Money", url: "https://en.3dmgame.com/news/11879" },
  ],
  tags: ["money", "properties", "casino", "san andreas", "endgame", "garages"],
};
