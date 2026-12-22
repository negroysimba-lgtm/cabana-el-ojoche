export const googleProfiles = {
  cabin: {
    maps: "https://maps.google.com/?cid=10333837313534785589",
    review:
      "https://search.google.com/local/writereview?placeid=ChIJ_YuYJiT5dI8RNfjqH0kqaY8",
  },
  tours: {
    maps: "https://maps.google.com/?cid=326895065897134768",
    review:
      "https://search.google.com/local/writereview?placeid=ChIJYRYafAD7dI8RsGqgmVRdiQQ",
  },
} as const

export type GoogleProfileKind = keyof typeof googleProfiles
