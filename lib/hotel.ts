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

export const rooms = [
  {
    id: "city",
    name: "The City Room",
    image: "/images/room.webp",
    alt: "Concept guest room with an ivory bed and warm timber finishes",
    description: "Ivory linen, warm timber and soft daylight set the tone for an unhurried stay.",
  },
  {
    id: "suite",
    name: "The Suite",
    image: "/images/suite.webp",
    alt: "Illustrative suite interior with a bed and soft neutral textiles",
    description: "An airy room concept with layered textures and space to take the day at your own pace.",
  },
] as const;

export const gallery = [
  { src: "/images/arrival.webp", alt: "Illustrative limestone hotel façade with tall arches and tropical palms", title: "An arrival in Asaba" },
  { src: rooms[0].image, alt: rooms[0].alt, title: "The City Room concept" },
  { src: "/images/detail.webp", alt: "Illustrative interior with soft furnishings and natural timber", title: "A quieter corner" },
  { src: rooms[1].image, alt: rooms[1].alt, title: "The Suite concept" },
] as const;
