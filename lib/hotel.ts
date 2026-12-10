export const hotel = {
  name: "Hotel Benizia",
  address: "1 Kingsley Emu Street, Central Area",
  city: "Asaba, Delta State, Nigeria",
  phone: "+234 813 406 2487",
  telephone: "tel:+2348134062487",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Hotel%20Benizia%2C%20Asaba&destination_place_id=ChIJRdkOdK3zQxAR8Ob2GeHvT9s",
  listing: "https://www.google.com/maps?cid=15803113367548651248",
  mapEmbed: "https://www.google.com/maps?q=Hotel%20Benizia%2C%20Asaba%2C%20Delta%20State%2C%20Nigeria&output=embed",
} as const;

export const navigation = [
  { label: "Rooms", href: "/rooms" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const rooms = [
  {
    id: "city",
    name: "The City Room",
    image: "/images/room.webp",
    alt: "Illustrative City Room with an ivory bed and warm timber finishes",
    description: "Ivory linen, warm timber and soft daylight set the tone for an unhurried stay.",
    detail: "The City Room brings soft light and warm timber into a simple guestroom concept. A pared-back palette keeps the focus on rest at the end of a day in Asaba.",
    features: ["Ivory linen", "Warm timber", "Soft daylight"],
    guests: 2,
    demoNightlyKobo: 4_800_000,
  },
  {
    id: "deluxe",
    name: "The Deluxe Room",
    image: "/images/deluxe.webp",
    alt: "Illustrative Deluxe Room with an arched headboard and a burgundy accent",
    description: "Arched details, burgundy cloth and tones of warm limestone.",
    detail: "The Deluxe Room concept draws on the arches in Benizia’s proposed façade. Deep burgundy and woven textures give the guestroom its character.",
    features: ["Arched headboard", "Woven textiles", "Burgundy accents"],
    guests: 2,
    demoNightlyKobo: 6_200_000,
  },
  {
    id: "executive",
    name: "The Executive Room",
    image: "/images/executive.webp",
    alt: "Illustrative Executive Room with a walnut desk under an arched window",
    description: "A writing desk by the window and a warmer palette for longer days.",
    detail: "The Executive Room concept puts a writing desk beside an arched window. Warm lighting and walnut finishes give the room a relaxed feel when the working day is done.",
    features: ["Window-side desk", "Walnut finishes", "Warm task lighting"],
    guests: 3,
    demoNightlyKobo: 7_800_000,
  },
  {
    id: "suite",
    name: "The Suite",
    image: "/images/suite.webp",
    alt: "Illustrative suite with a bed and soft neutral textiles",
    description: "An airy room concept with layered textures and space to take the day at your own pace.",
    detail: "The Suite concept uses a neutral palette and layered materials to suggest a generous place to unwind. It gives the proposal a distinct option for guests travelling together.",
    features: ["Layered textiles", "Soft neutral palette", "Spacious concept"],
    guests: 4,
    demoNightlyKobo: 9_600_000,
  },
] as const;

export type Room = typeof rooms[number];
export type PhotoCategory = "Arrival" | "Rooms" | "Interiors";
export type GalleryPhoto = { src: string; alt: string; title: string; category: PhotoCategory };

export const arrivalPhoto = { src: "/images/arrival.webp", alt: "Illustrative limestone hotel façade with tall arches and tropical palms", title: "An arrival in Asaba", category: "Arrival" } as const;

export const lobbyPhoto = { src: "/images/lobby.webp", alt: "Illustrative arrival salon with a burgundy sofa and tropical foliage", title: "The arrival salon", category: "Interiors" } as const;

export const gallery: GalleryPhoto[] = [
  arrivalPhoto,
  ...rooms.map((room) => ({ src: room.image, alt: room.alt, title: `${room.name} concept`, category: "Rooms" as const })),
  lobbyPhoto,
  { src: "/images/detail.webp", alt: "Illustrative sitting area with soft furnishings and natural timber", title: "A quieter corner", category: "Interiors" },
];

export function findRoom(id: unknown) {
  return rooms.find((room) => room.id === id);
}

export const roomPath = (room: Room) => `/rooms/${room.id}`;
export const bookingPath = (room: Room) => `/book?room=${room.id}`;
