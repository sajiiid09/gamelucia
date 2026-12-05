/**
 * Official Grand Theft Auto VI imagery: stills taken from Rockstar Games' own
 * trailers plus press key art, served from /public/media/gta6. © Rockstar Games.
 * Used at the site owner's discretion; credit and source travel with every image.
 */
import type { Img } from "../types";

const T1 = { credit: "Rockstar Games, Grand Theft Auto VI Trailer 1", sourceUrl: "https://www.youtube.com/watch?v=QdBZY2fkU-0" };
const T2 = { credit: "Rockstar Games, Grand Theft Auto VI Trailer 2", sourceUrl: "https://www.youtube.com/watch?v=VQRLujxTm3c" };
const LT = { credit: "Rockstar Games, Grand Theft Auto VI Launch Trailer", sourceUrl: "https://www.youtube.com/watch?v=rz1B4B2yBZY" };
const PRESS = { credit: "Rockstar Games (official artwork)", sourceUrl: "https://www.rockstargames.com/VI" };

const img = (file: string, width: number, height: number, alt: string, src: typeof T1): Img => ({ src: `/media/gta6/${file}`, width, height, alt, ...src });

export const MEDIA = {
  keyArt: img("key-art-jason-lucia.jpg", 1080, 1600, "Official key art of Lucia and Jason sitting on the bonnet of a car under palm trees at sunset", PRESS),
  collage: img("key-art-collage.jpg", 1920, 1080, "Grand Theft Auto VI collage artwork with characters, vehicles and the game logo", PRESS),
  neonStrip: img("neon-strip-sports-cars.jpg", 1920, 1080, "A light-blue convertible and a white supercar parked on a neon-lit Vice City strip at dusk", T1),
  keysBridge: img("keys-bridge-aerial.jpg", 1920, 1080, "Aerial view of a long bridge crossing turquoise water between islands in the Leonida Keys, with a seaplane below", T1),
  nightDrive: img("night-drive.jpg", 1920, 1080, "A woman in a yellow dress leans out of a moving car on a highway at night under neon lights", T1),
  sunsetHighway: img("sunset-highway.jpg", 1920, 1080, "Traffic crossing a Vice City highway bridge under a pink and orange sunset sky", T1),
  jasonLucia: img("jason-lucia-red-coupe.jpg", 1920, 960, "Jason and Lucia leaning against a red classic coupe in front of stacked shipping containers", LT),
  greenSupercar: img("red-supercar-street.jpg", 1920, 960, "A lime-green supercar speeding along a palm-lined Vice City street past parked cars", LT),
  policeDrift: img("police-car-drift.jpg", 1920, 960, "A Vice City police cruiser sliding sideways across a sunny beachfront street", LT),
  biplane: img("biplane-beach.jpg", 1920, 960, "A stunt biplane trailing pink smoke flies low over a crowded Vice City beach", LT),
  burningCar: img("burning-car-cop.jpg", 1920, 864, "A burning car wreck seen through a smashed windscreen as a police car closes in", T2),
  pickupNight: img("pickup-night-sparks.jpg", 1920, 864, "A pickup truck dragging sparks along a dark, tree-lined road at night", T2),
  oceanDrive: img("ocean-drive-supercars.jpg", 1920, 864, "A green supercar and a red sedan parked outside a pastel art deco hotel while people dance on the corner", T2),
} satisfies Record<string, Img>;
