/**
 * Relationship articles: Jason & Lucia (two) and Mandy (one). Built from
 * published guides and gameplay videos, cross-checked; single-source claims and
 * disagreements are flagged in the text. Nothing here was invented.
 */
import type { SeedArticle } from "./articles";
import { createBuilder, flat } from "./blocks";
import { MEDIA } from "./media";

const LINK = {
  missions: "/games/gta-6/guides/lucia-romance-missions",
  bond: "/games/gta-6/guides/lucia-relationship-intimate-scenes",
  mandy: "/games/gta-6/secrets/mandy-scenes-pipework",
  mechanics: "/games/gta-6/guides/hidden-mechanics-controls",
  growler: "/games/gta-6/vehicles/vanessas-growler-missable-garage",
};

const SRC = {
  conquest: { label: "ConquestCapped, GTA 6 Romance: Relationship Levels & Mandy Guide", url: "https://conquestcapped.com/guides/gta-6/relationships/" },
  vgtimes: { label: "VGTimes, How to Have Sex in GTA 6: Every Sex and Romance Scene", url: "https://vgtimes.com/top-and-the-best/175833-how-to-have-sex-in-gta-6.html" },
  beebom: { label: "Beebom, How to Have Sex in GTA 6", url: "https://beebom.com/how-to-have-sex-in-gta-6/" },
  ixbt: { label: "ixbt.games, Jason and Lucia's relationship: all interactions and missable scenes", url: "https://ixbt.games/en/articles/2026/11/26/kak-vyzat-maksimum-iz-otnosenii-dzeisona-i-lusii-v-gta-vi-vse-vzaimodeistviia-i-propuskaemye-sceny.html" },
  gamerant: { label: "Game Rant, How to Have Sex in GTA 6", url: "https://gamerant.com/gta-6-sex-lucia-romance/" },
  keen: { label: "KeenGamer, GTA 6 Relationship Guide", url: "https://www.keengamer.com/articles/guides/gta-6-relationship-guide-how-to-raise-jason-and-lucias-bond/" },
  powerpyx: { label: "PowerPyx, GTA 6 Pipework (Collect Mandy's Rent) Walkthrough", url: "https://www.powerpyx.com/gta-6-pipework-collect-mandys-rent-walkthrough/" },
  hintatlas: { label: "HintAtlas, GTA 6 Mandy: All Interactions, Scenes & House Location", url: "https://hintatlas.com/gta-6/mandy/" },
  progamer: { label: "Pro-Gamer, GTA 6 Mandy Guide: All Scenes, Interactions & Romance", url: "https://pro-gamer.gg/gta-6-mandy-guide-all-scenes-interactions-romance-key-lento/" },
  insider: { label: "Insider Gaming, All Mandy Scenes & Interactions in GTA 6", url: "https://insider-gaming.com/mandy-scenes-gta-6/" },
  house: { label: "gta6.house, All Mandy scenes and interactions in GTA 6", url: "https://gta6.house/guides/gta-6-mandy-scenes-interactions" },
  kami: { label: "Kami Labs, Mandy's sink in GTA 6: a finger, clues, no proof", url: "https://kami-labs.fr/en/grand-theft-auto-6/evier-de-mandy-gta-6-doigt-pipework/" },
  nerd: { label: "Tech Nerdiness, GTA 6 Mandy serial killer theory", url: "https://www.technerdiness.com/gta/gta-6-mandy-serial-killer-theory/" },
  joking: { label: "Joking Joystick, Optional Lucia dialogue hints at Jason and Mandy's past", url: "https://jokingjoystick.com/news/gta-vi/gta-6-s-optional-lucia-dialogue-hints-jason-and-mandy-had-a-brief-past/" },
};

/* ------------------------------------------------------------------ 1. Lucia romance missions */
const r = createBuilder("lr");
export const luciaMissions: SeedArticle = {
  slug: "lucia-romance-missions",
  title: "GTA 6 Lucia Romance Missions: Every Story Mission and Choice That Affects Jason and Lucia",
  seoTitle: "GTA 6 Lucia Romance Missions: Every Choice That Affects Your Bond",
  excerpt: "Every GTA 6 story mission with a romantic moment or relationship choice for Jason and Lucia, from Coming Home to It's A Date!, plus the missable scenes and the breakup choice.",
  contentType: "guide",
  category: "guides",
  mainImage: MEDIA.jasonLucia,
  publishedAt: "2026-12-05T20:15:00Z",
  quickAnswer:
    "Coming Home in Chapter 1 is the first romantic night: drinks and a dance at the Rusty Anchor, then a scripted night together. After that, choices in Buck Me, Day Release, Swamped, Thrillbillies, Afternoon Delight, Mami Knows Best, Meet the Heders, Safe Word and It's A Date! raise or lower the bond. Two scenes are easy to miss: the Chapter 1 meditation and Lucia's Chapter 3 pole dance.",
  body: flat(
    r.p("GTA 6's romance is not a side system you can ignore. Story missions hand you small choices that move Jason and Lucia's shared relationship meter, and a few romantic scenes only exist if you go looking for them. We compared six published guides and kept what at least two agree on. Where only one guide reports something, we say so."),
    r.p("New to the meter itself? Our [Lucia relationship guide](" + LINK.bond + ") explains the four levels and how the optional intimate scenes unlock. This page is the mission-by-mission list."),

    r.h2("Before Lucia gets out: the Chapter 1 errands"),
    r.p("While you play as Jason in Chapter 1, optional errands get the house ready for Lucia's release. Each one adds a heart, so she comes home to a stronger relationship. ConquestCapped, Beebom and ixbt.games all list these, with small differences:"),
    r.ul([
      "**Fix the house**: front steps, roof, bedroom wall and railing.",
      "**Collect Lucia's clothes from Andy.**",
      "**Buy a necklace**: ConquestCapped prices it at $475 from The Siren's Chest in Key Lento.",
      "**Buy flowers** and **get a haircut**.",
      "**Stock the fridge**: groceries in ixbt.games and ConquestCapped, alcohol in Beebom.",
      "**Fix the car.**",
    ]),
    r.callout("warning", "Do not be late for the pickup", "ConquestCapped reports that if Jason has not reached Lucia by about 2:20 p.m. in game, she offers to take the bus and you lose a heart. Ignore that too and the mission fails with \"You abandoned Lucia\"."),

    r.h2("Every romance mission and the choice that matters"),
    r.table(
      "GTA 6 missions that change Jason and Lucia's relationship",
      ["Mission", "Chapter", "Do this", "Avoid this"],
      [
        ["Coming Home", "1", "Dance with Lucia, defend her at pool, buy the beer she asks for", "Forgetting the beer"],
        ["Buck Me", "Not stated", "Pick the Saved Cash option, then sit on the couch with Lucia", "-"],
        ["Day Release", "1", "Ride the jet ski together and hold hands on the cruise", "Riding solo, refusing his hand"],
        ["Swamped", "Not stated", "Tell Lucia about Brian's retirement", "Keeping it from her"],
        ["Thrillbillies", "Not stated", "Buy clothes for your partner and hold hands after the race", "-"],
        ["Afternoon Delight", "2", "As Lucia, end Mario's lap dance quickly", "-"],
        ["Mami Knows Best", "Not stated", "Give Lorena $5,000", "-"],
        ["Meet the Heders", "Not stated", "Order the Surf and Turf Lucia suggests", "-"],
        ["Safe Word", "3", "Choose Don't Participate", "Choosing Participate (Lucia gets angry)"],
        ["It's A Date!", "4", "Buy a drink together at the Courtyard Bar in Stockyard", "-"],
      ],
    ),
    r.p("The table follows ConquestCapped's mission list. Chapters come from ConquestCapped and VGTimes; where neither names one, we left it blank rather than guess. Separately, ConquestCapped says putting money into the **BuckMe Family Savings** account pays out hearts at $5,000 and $100,000."),

    r.h3("Coming Home (Chapter 1)"),
    r.p("Lucia is out of prison, and this is the couple's first night back. You spend the evening at the **Rusty Anchor** bar: dance when she asks, stand up for her during the pool game, and remember her beer. The night ends with a scripted scene together, and VGTimes reports Jason wakes the next morning to a flaming-heart relationship bonus."),
    r.callout("note", "Guides disagree on what Coming Home counts for", "VGTimes says the Coming Home night plays whatever your level and does not count toward the level-gated scenes. Beebom treats the same night as the route to levels 3 and 4. Both agree the dance and the pool moment add points."),

    r.h3("Day Release (Chapter 1)"),
    r.p("Kat and Mattia invite the couple out. Ride the jet ski **with** Jason and take his hand on the cruise. VGTimes adds that the mission ends with Lucia searching the hotel corridors for Jason, reacting to each room she checks."),

    r.h3("Afternoon Delight (Chapter 2)"),
    r.p("Lucia gets into the club as a customer while Jason can join Mario, Lucky and the others on stage or refuse. VGTimes says refusing is faster and Vicki pays the same either way. ConquestCapped's tip for a heart: as Lucia, cut Mario's lap dance short."),

    r.h3("Safe Word (Chapter 3)"),
    r.p("Jason is mistaken for an actor at an adult film shoot in Gil's mansion. Choose **Don't Participate** and he heads for the safe, with a heart for the relationship. Choose **Participate** and he stays longer, Lucia is unhappy and the meter drops. ConquestCapped and VGTimes agree on this one."),

    r.h3("It's A Date! (Chapter 4)"),
    r.p("Exactly what the name promises. ConquestCapped says buying a drink as a couple at the Courtyard Bar in Stockyard earns a heart."),

    r.h2("Missable romantic scenes"),
    r.p("These are not tied to a mission prompt, so they are easy to skip. Treat the single-source ones as leads until more players confirm them."),
    r.table(
      "Romantic scenes outside the main mission flow",
      ["Scene", "How to see it", "Deadline", "Reported by"],
      [
        ["Morning meditation", "After Down to Earth, talk to Lucia in the kitchen in the morning, follow her to the gym balcony and accept her invite", "End of Chapter 1", "ixbt.games"],
        ["Lucia's pole dance", "In the Vice City apartment with the dance pole, come home as Jason while Lucia is practising. It can lead to an intimate scene", "End of Chapter 3", "ixbt.games"],
        ["Motel night", "Follows a robbery spree through a small town", "Not stated", "VGTimes (video below)"],
        ["New apartment bedtime", "After moving in, Jason gets a \"Go to bed\" objective with Lucia waiting", "Not stated", "VGTimes"],
        ["V Hotel and beach date", "Needs the maximum relationship level", "Not stated", "VGTimes"],
        ["Club slow dance", "Slow dance to a live band at Hot Together", "Not stated", "VGTimes"],
      ],
    ),
    r.callout("tip", "Use a manual save", "KeenGamer notes the game has 15 manual save slots and suggests saving before big story beats. That is the cheapest way to protect a missable scene."),
    r.video("rHckRV3d6ak", "GTA 6 - Jason & Lucia's Motel Romance Scene & Robbery Spree", "Dan Allen Gaming's capture of the motel night that follows a small-town robbery spree."),

    r.h2("Can Jason and Lucia break up?"),
    r.p("ConquestCapped reports one chance: in Chapter 5's **Protective Custody**, on the street before Abe's law office, either of them can end it, and only if the meter is at Not So Hot or Running on Empty. After a split the meter shows **Breakdown**. ixbt.games says the couple cannot break up at all, so if you are near the bottom of the meter, save before Protective Custody."),

    r.h2("Does the relationship change the ending?"),
    r.p("According to ConquestCapped, yes. It says Crazy in Love is enough for the best ending as long as the couple stays together, alongside both Criminal Profiles and $2,000,000 in Family Savings, and that the meter locks with a padlock once you accept the finale. No other guide we read covers the ending yet, so treat the exact requirements as one guide's findings."),

    r.h2("What about Mandy?"),
    r.p("Jason's neighbour flirts hard in Pipework, but every guide agrees she is not a romance option. Our [Mandy guide](" + LINK.mandy + ") covers every scene with her, including the one Lucia can walk into."),

    r.h2("GTA 6 Lucia romance FAQ"),
    r.faq([
      ["What is the first romance mission in GTA 6?", "Coming Home in Chapter 1, the night Lucia gets out of prison. It ends with a scripted night together after the Rusty Anchor."],
      ["Which mission choice hurts the relationship most?", "Guides single out Safe Word: choosing Participate makes Lucia angry and costs a heart. Abandoning her at the prison pickup can fail the mission outright."],
      ["Are any Lucia scenes missable?", "Yes. ixbt.games reports the morning meditation (before Chapter 1 ends) and Lucia's pole dance in the Vice City apartment (before Chapter 3 ends)."],
      ["Can you romance anyone other than Lucia?", "No. Every guide we read says Jason and Lucia are the only romance. Other characters, Mandy included, stop at flirting."],
    ]),
  ),
  sources: [SRC.conquest, SRC.vgtimes, SRC.beebom, SRC.ixbt, SRC.keen, { label: "Dan Allen Gaming, Jason & Lucia's Motel Romance Scene (YouTube)", url: "https://youtu.be/rHckRV3d6ak" }],
  tags: ["lucia", "jason", "romance", "relationship", "missions", "coming home", "safe word"],
};

/* ------------------------------------------------------------------ 2. Lucia relationship and intimate scenes */
const b = createBuilder("lb");
export const luciaBond: SeedArticle = {
  slug: "lucia-relationship-intimate-scenes",
  title: "GTA 6 Lucia Relationship Guide: Levels, What Raises the Bond and How to Unlock Intimate Scenes",
  seoTitle: "GTA 6 Lucia Relationship Guide: Levels and Intimate Scenes",
  excerpt: "How Jason and Lucia's four-level relationship meter works, what raises and lowers it, and the three ways to trigger the optional intimate scenes at home.",
  contentType: "guide",
  category: "guides",
  mainImage: MEDIA.keyArt,
  publishedAt: "2026-12-05T20:10:00Z",
  quickAnswer:
    "Get the shared meter to Crazy in Love (3/4) or Hot Together (4/4). Spend 15 to 20 minutes together doing positive things, like holding hands, dates, drinks or a joint robbery, then focus on your partner and pick Head Home; the scene plays when you reach the safehouse. You can also use the two-heart prompt at home or in bed. Expect a cooldown of a few real-time hours.",
  body: flat(
    b.p("Jason and Lucia share one relationship meter, and both of them can fill it or drain it. It decides which romantic interactions are open to you, unlocks the optional intimate scenes, and, according to one guide, feeds into the ending. Here is how it works, built from six published guides. The scenes themselves are non-interactive cutscenes."),

    b.h2("The four relationship levels"),
    b.table(
      "Jason and Lucia relationship levels",
      ["Level", "Name", "What it unlocks"],
      [
        ["1/4", "Running on Empty", "The floor. The meter cannot go lower unless the couple splits"],
        ["2/4", "Not So Hot", "Basic interactions. Some guides call it Partners in Crime"],
        ["3/4", "Crazy in Love", "Intimate scenes unlock, and fade to black early"],
        ["4/4", "Hot Together", "Longer intimate scenes, plus extra scenes such as the club slow dance"],
      ],
    ),
    b.p("Level names follow KeenGamer, Beebom, ConquestCapped and VGTimes. ixbt.games uses different translations (Road to Nowhere, Partners in Crime, Madly in Love, Hot Couple). KeenGamer is the only guide that says scenes need Hot Together; the other four say Crazy in Love is enough."),
    b.p("To check your level, hold **right on the D-pad** for the quick menu, or open the map and go to the **Jason & Lucia** tab. A pink heart with a plus means you gained ground, a purple broken heart means you lost some, and a flaming heart is a big jump."),

    b.h2("How to raise the relationship"),
    b.table(
      "Actions that raise the bond (PS5 / Xbox)",
      ["Action", "How"],
      [
        ["Hold hands", "Hold R2 / RT while walking together"],
        ["Hug or kiss", "Hold L2 / LT to focus on your partner, then Square / X"],
        ["Talk while driving", "D-pad up"],
        ["Invite your partner out", "Hold D-pad right for the Partner Menu"],
        ["Buy them food, drinks or clothes", "Buying an outfit for the other character counts as a gift"],
        ["Go to bed at the same time", "Often a flaming heart"],
        ["Rob a store or bank together", "KeenGamer calls this the best value"],
        ["Answer texts and calls", "Switch to the other character to reply"],
      ],
    ),
    b.p("Dates and activities also count: mini golf, the shooting range, the gym, dancing, meditation, kayaking, scuba diving and beach walks all appear in at least one guide. Before Lucia's release, Jason's Chapter 1 errands give you a head start. They are listed in our [Lucia romance missions guide](" + LINK.missions + ")."),
    b.callout("tip", "Play both characters", "The meter needs effort from both sides. Game Rant suggests splitting your time roughly evenly between Jason and Lucia, and KeenGamer says to switch to the other character regularly so their texts get answered."),

    b.h2("What lowers it"),
    b.ul([
      "**Ignoring texts and calls**, or declining invitations.",
      "**Long stretches apart.**",
      "**Driving off and leaving your partner behind**, or abandoning them mid-outing.",
      "**Hitting your partner with your car.** KeenGamer says the bond drops fast.",
      "**Mission choices your partner dislikes**, with Safe Word the clearest example.",
      "**Failed joint heists**, according to ixbt.games.",
    ]),
    b.callout("note", "Strip clubs: guides disagree", "ConquestCapped and KeenGamer say strip clubs are not cheating and the couple can go together, though KeenGamer warns frequent solo visits count as ignoring your partner. Beebom says buying private dances can drag the meter down to level 1 or 2. Play it safe and go together."),

    b.h2("How to trigger intimate scenes"),
    b.p("Once you are at Crazy in Love or above, there are three routes. Game Rant, Beebom and VGTimes describe the first one almost identically."),
    b.steps("Route 1: Head Home after a hangout", [
      ["Spend 15 to 20 minutes together", "Hold hands, dance, talk in the car, buy drinks or food, or pull a robbery together. Avoid anything negative."],
      ["Focus on your partner", "Hold L2 / LT. A Head Home prompt appears, shown as a house with a small heart."],
      ["Select Head Home", "Beebom says press R1 / RB. A waypoint is set to your safehouse."],
      ["Drive home and walk in", "The scene plays when you enter."],
    ]),
    b.steps("Route 2: The two-heart prompt at home", [
      ["Be at the safehouse together", "Game Rant says the evening, roughly 7 to 9 p.m., is the best time to find Lucia at the apartment."],
      ["Approach your partner", "If they are relaxing in bed, choose Sleep. A double-heart icon marks the intimate option."],
      ["Pick the two-heart option", "Beebom says hold Triangle / Y; ixbt.games says press Triangle."],
    ]),
    b.steps("Route 3: The shower invite", [
      ["Take a shower at home", "At level 3 or 4, your partner may knock and offer to join."],
      ["Accept or decline", "ixbt.games says the invite is random, so leaving and re-entering the bathroom will not force it."],
    ]),
    b.callout("warning", "There is a cooldown", "After a scene, the next optional one opens a few real-time hours later. VGTimes and Game Rant say \"a few hours\", Beebom \"a couple of hours\"."),
    b.p("Some scenes need no trigger at all. Game Rant says several play automatically after certain story missions, big robberies or Family Savings milestones, as long as the relationship is on track."),

    b.h2("What does not exist"),
    b.ul([
      "**No other romance.** Every guide agrees Jason and Lucia are the only couple. [Mandy](" + LINK.mandy + ") flirts but always gets turned down.",
      "**No cheating mechanic.** KeenGamer and Beebom both say so.",
      "**No interactive scenes.** They are all cutscenes.",
      "**No difference outside Japan.** VGTimes reports the Japanese CERO Z release is censored; other regions are not.",
    ]),

    b.h2("The Hot Together club scene"),
    b.video("QL52Y2nkQiU", "GTA 6 Jason & Lucia 'Hot Together' Club Scene", "GTA Workshop's capture of the slow dance that opens up at the top relationship level."),

    b.h2("GTA 6 Lucia relationship FAQ"),
    b.faq([
      ["What relationship level do you need for intimate scenes in GTA 6?", "Most guides say Crazy in Love (3/4), where the scene fades to black early. Hot Together (4/4) plays a longer version."],
      ["How long do you need to hang out with Lucia?", "About 15 to 20 real-time minutes of positive activity before the Head Home prompt appears."],
      ["Can you lose the relationship in GTA 6?", "The meter can drop to Running on Empty. One guide reports a single breakup choice in Chapter 5, available only at the two lowest levels."],
      ["Do strip clubs hurt the relationship?", "Guides disagree. ConquestCapped and KeenGamer say they do not count as cheating. Beebom says private dances can lower the meter."],
    ]),
  ),
  sources: [SRC.gamerant, SRC.keen, SRC.beebom, SRC.vgtimes, SRC.conquest, SRC.ixbt, { label: "GTA Workshop, Jason & Lucia 'Hot Together' Club Scene (YouTube)", url: "https://youtu.be/QL52Y2nkQiU" }],
  tags: ["lucia", "jason", "relationship", "romance", "hot together", "crazy in love"],
};

/* ------------------------------------------------------------------ 3. Mandy */
const m = createBuilder("md");
export const mandy: SeedArticle = {
  slug: "mandy-scenes-pipework",
  title: "GTA 6 Mandy: Every Scene, Pipework Choices and the Serial Killer Theory",
  seoTitle: "GTA 6 Mandy: All Scenes, Pipework Choices and Can You Romance Her",
  excerpt: "Who Mandy is, every Pipework choice and what it changes, all her follow-up scenes (several are easy to miss) and what the sink, trunk and yard clues actually prove.",
  contentType: "guide",
  category: "secrets",
  mainImage: MEDIA.keysBridge,
  publishedAt: "2026-12-05T20:05:00Z",
  quickAnswer:
    "You can't romance Mandy. In Pipework (Chapter 1, mission 7) Jason fixes her sink so she will pay Brian's rent. Defuse or Provoke only changes her mood; he always turns her down. Grab the Macizo Cigars she throws outside. Later scenes: a night revisit, Lucia's detour to her house in the Chapter 1 finale, a text after the fire, a porch visit and a final talk.",
  body: flat(
    m.p("Mandy is the neighbour everyone is talking about: flirty, furious and possibly hiding something awful under her sink. She has one story mission and a handful of optional scenes, and most players miss at least one. We compared nine guides and news reports. Where they disagree, we say so."),

    m.h2("Who is Mandy?"),
    m.p("Mandy is one of **Brian Heder's tenants**, living a few doors from Jason in **North Key Lento**, Mariana County. HintAtlas and Pro-Gamer both put her pale bungalow on **Peach Palm Drive**, just north of Jason's stilt house, and both say she is voiced and motion-captured by **Lexie Shoaibi**. Pro-Gamer gives her surname as Russell; we have not seen that elsewhere."),

    m.h2("Pipework walkthrough (Chapter 1, mission 7)"),
    m.p("Pipework is the 7th main mission in Chapter 1, played as Jason. PowerPyx says it unlocks after Gear Up, Lab Fees, Just a Scratch and Unwanted Attention. Brian sends you to collect overdue rent; Pro-Gamer says you arrive to find Mandy arguing with her neighbour Bert about holiday rentals."),
    m.steps(undefined, [
      ["Talk to Mandy outside her house", "She refuses to pay until her sink is fixed and leads you inside."],
      ["Pick up the plunger", "It is on the bathroom floor, across from the bedroom."],
      ["Fix the sink", "Use the plunger, then the wrench on the pipe under the kitchen sink. PowerPyx gives R3, then R2 / RT."],
      ["Deal with Mandy", "She makes advances. Pick Defuse or Provoke. Jason turns her down either way."],
      ["Pick up the cigars", "She throws a box of Macizo Cigars into the street or yard. Grab it before you drive off."],
    ]),
    m.table(
      "Pipework dialogue choices",
      ["Choice", "What happens", "Changes the ending?"],
      [
        ["Defuse", "Jason tries to calm things down and Mandy stays more playful", "No"],
        ["Provoke", "The argument turns hostile and Mandy gets angrier", "No"],
        ["Interrupt or let her talk", "PowerPyx says you can do either", "No"],
      ],
    ),
    m.callout("tip", "Bathroom window Easter egg", "During Pipework, look at the bathroom window or point your phone camera at it. HintAtlas and Pro-Gamer both report Mandy snaps at Jason for being a creep. It is optional and easy to miss."),
    m.video("gyGEkYIcpYY", "GTA 6 Mission #7 - Pipework (Chapter 1) [Full Walkthrough - PS5 4K]", "GTA Series Videos' full playthrough of Pipework."),

    m.h2("Every Mandy scene, in order"),
    m.table(
      "All Mandy scenes in GTA 6",
      ["Scene", "When and how", "Play as", "Missable?"],
      [
        ["Pipework", "Chapter 1 story mission", "Jason", "No"],
        ["Night revisit", "After Pipework, go back to her house at night. She appears to be cleaning up", "Not stated", "Yes, nothing points you to it"],
        ["Lucia's detour", "Final Chapter 1 mission: as Lucia flees the burning house, go to Mandy's instead of Andy's car", "Lucia", "Yes"],
        ["Text after the fire", "Mandy messages Jason asking if he is OK. Exact trigger unknown", "Jason", "No, it arrives on its own"],
        ["Porch visit", "Visit the ruins of Jason's house, then Mandy's, without Lucia", "Jason", "Yes"],
        ["Last talk", "Go inside and talk to her. She says she is over Jason and goes to bathe", "Jason", "Yes"],
      ],
    ),
    m.p("The order follows Insider Gaming and gta6.house, which both count these scenes. HintAtlas and Pro-Gamer say the porch visit opens after Chapter 1 and offers two replies, Miss My Neighbors or That's Personal; either way Mandy goes inside and locks the door. ConquestCapped also describes a separate invite before Coming Home, where Mandy calls Jason in and says she is over him. That may be the same last-talk scene, reported at a different point."),

    m.h3("Lucia meets Mandy"),
    m.p("This is the scene most players miss. During the final Chapter 1 mission, Lucia escapes the fire with the police behind her. Skip the route to Andy's car and run to Mandy's house. Mandy is crying to police officers; Insider Gaming and gta6.house report she says she wanted to set Jason's house on fire many times. Joking Joystick says Lucia can confront her and warn her off Jason, and ConquestCapped says Lucia tells her to stay away from him."),
    m.video("eEtM_s_YxEo", "GTA 6 - Lucia Finds Out About Mandy and Goes Crazy", "Dan Allen Gaming's capture of the Lucia and Mandy encounter."),

    m.h2("Did Jason and Mandy have a past?"),
    m.p("Possibly. Joking Joystick reports an optional meditation scene, played as Lucia, where she remembers Jason admitting he hooked up once with a woman long ago and telling her not to worry about \"her\". Nobody is named. Insider Gaming and gta6.house say nothing ever happened between Jason and Mandy. It is a strong hint, not a confirmation."),

    m.h2("Is Mandy a serial killer?"),
    m.p("Rockstar has not said, and no scene shows her hurting anyone. Here is what the theory rests on:"),
    m.table(
      "The Mandy serial killer clues",
      ["Clue", "What is reported", "How solid"],
      [
        ["The sink", "Jason pulls an object shaped like a human finger out of the drain, and Mandy snatches it back", "Seen by everyone. The game never names it, and Kami Labs notes an adult toy as another reading"],
        ["Her car trunk", "A cleaver and duct tape, plus a cleaning chemical (bleach or acid, depending on the outlet)", "Outlets disagree on the list"],
        ["The yard", "Some reports describe a freshly dug grave", "Few sources. Most guides do not mention it"],
        ["The night revisit", "She appears to be cleaning up after Pipework", "Reported by two guides. It's suggestive, but proves nothing"],
      ],
    ),
    m.callout("warning", "About the \"Mandy's Dark Secrets\" mission", "Some sites repeat a claim that an optional Chapter 1 mission leads to a warehouse of missing-person photos. Kami Labs and Tech Nerdiness both trace it to a single outlet, and none of the walkthroughs we read lists it. Pro-Gamer says Mandy has no extra quest. Until someone shows it in gameplay, treat it as unconfirmed."),

    m.h2("Can you romance Mandy?"),
    m.p("No. Every guide agrees: Jason rejects her in Pipework whatever you choose, and there is no scene with her later. The only romance in GTA 6 is Jason and Lucia. Our [Lucia relationship guide](" + LINK.bond + ") covers how that works, and our [romance missions list](" + LINK.missions + ") covers every choice that affects it."),

    m.h2("GTA 6 Mandy FAQ"),
    m.faq([
      ["Where does Mandy live in GTA 6?", "In a pale bungalow on Peach Palm Drive in North Key Lento, Mariana County, just north of Jason's stilt house."],
      ["Does Defuse or Provoke matter in Pipework?", "No. It only changes Mandy's mood. Jason always turns her down and she always throws the cigars outside."],
      ["What is in Mandy's sink?", "An object shaped like a human finger. Players read it as a finger; the game never says what it is."],
      ["Can Lucia meet Mandy?", "Yes. In the final Chapter 1 mission, go to Mandy's house instead of Andy's car while escaping the fire."],
    ]),
  ),
  sources: [SRC.powerpyx, SRC.hintatlas, SRC.progamer, SRC.insider, SRC.house, SRC.conquest, SRC.joking, SRC.kami, SRC.nerd, { label: "GTA Series Videos, Pipework full walkthrough (YouTube)", url: "https://youtu.be/gyGEkYIcpYY" }],
  tags: ["mandy", "pipework", "jason", "lucia", "key lento", "serial killer theory"],
};
