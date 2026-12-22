import type { GoogleProfileKind } from "@/lib/google"

export type GoogleReview = {
  name: string
  stars: number
  date: string
  quote: string
}

export const googleScores: Record<
  GoogleProfileKind,
  { rating: string; count: number }
> = {
  cabin: { rating: "4.8", count: 19 },
  tours: { rating: "5.0", count: 22 },
}

export const googleReviews: Record<GoogleProfileKind, GoogleReview[]> = {
  cabin: [
    {
      name: "Bettina W",
      stars: 5,
      date: "2026-08-01",
      quote:
        "I highly recommend staying here! We had such a lovely stay. The hut is cosy and clean with a bathroom, the bed was comfy, there is a well equipped kitchen with fridge next to the room and a nice little garden in front of the hut. Junior and his family are friendly and helpful.",
    },
    {
      name: "Emelia Sky",
      stars: 5,
      date: "2025-05-30",
      quote:
        "We spent 2 wonderful nights in the cabin. The space is made with love and simplicity. The garden is thoughtfully constructed and lovely for drinking coffee in the morning, and the smallness of the cabin feels intimate, not cramped.",
    },
    {
      name: "Louis Shah-Ashworth",
      stars: 5,
      date: "2025-01-30",
      quote:
        "Junior was the most welcoming host I've had to date. Cabin was well equipped, kitchen had everything you needed, and the outdoor area was great for relaxing. The nights were a little bit loud but to be expected from a cabin.",
    },
    {
      name: "Vincent Gagnon",
      stars: 5,
      date: "2024-04-27",
      quote:
        "A quaint rustic cabana in a prime location! The owner is incredibly attentive to guests and their garden is lovely. It gives a little cocoon in the heart in the hustle of Balgue.",
    },
    {
      name: "Selina Heiniger",
      stars: 4,
      date: "2024-03-05",
      quote:
        "Junior is a very honest and helpful person. The Cabin is beautiful made and gets cleaned professionally every week. Sometimes the nights can be busy and loud. All in all I would definitely recommend the Cabin for a short stay.",
    },
    {
      name: "Joep D",
      stars: 5,
      date: "2023-01-26",
      quote:
        "Loved my stay in the cabin! The owner, Junior, was kind and he had some great tips to get around the island. Location is great and close to the highlights of Ometepe.",
    },
  ],
  tours: [
    {
      name: "Maxim Mö",
      stars: 5,
      date: "2026-12-13",
      quote: "Great Hike and Guide! I can really recommend it!",
    },
    {
      name: "Hector Luis Barrios",
      stars: 5,
      date: "2026-11-03",
      quote:
        "I had a great experience with the volcano tour! Junior was friendly, knowledgeable, and passionate about the island. He explained interesting things along the way and made the experience enjoyable and memorable.",
    },
    {
      name: "Emily Barlow",
      stars: 5,
      date: "2026-10-27",
      quote:
        "We hiked Volcan Concepción with Junior and it was a really great experience. He is a calm, friendly and knowledgeable guide. He shared a lot about the island and what life is like for locals.",
    },
    {
      name: "Marie Lugo",
      stars: 5,
      date: "2026-08-08",
      quote:
        "Hicimos dos tours con Junior, el del mirador y el del kayak, los dos nos encantaron. Junior es súper simpático, sabe mucho de la isla y te explica de las aves, las plantas.",
    },
    {
      name: "Kat",
      stars: 5,
      date: "2026-05-26",
      quote:
        "He took three of us to hike Maderas. He was knowledgeable, kind, and peaceful. We never felt rushed and we had plenty of time to relax in the crater.",
    },
    {
      name: "Anita Sieben",
      stars: 5,
      date: "2026-03-21",
      quote:
        "I did two tours with him: the Maderas hike and San Ramón waterfall, plus sunset kayaking. Communication was easy, everything was well-organized, and the prices were reasonable.",
    },
  ],
}
