// Optional club photographs. With nothing here, no photo markup is written at all.
// Use only photographs that the club supplied and that everyone in them approved for publication.
// Each photo: { src (absolute /assets/ path), width, height, alt, caption (optional), focus (optional: 'top' or 'bottom', the part to keep when cropping) }
export const photos = {
  home: null,       // one landscape photograph. 3:2 on phones. About 6:5 beside the text on wider screens, so the sides are cropped
  events: [],       // one to three landscape photographs on Home, between Upcoming events and the results, cropped to 3:2
  board: {},        // one portrait per member, keyed by name, cropped to a circle. Used only when every member has one
  gallery: [],      // any number of landscape photographs for About, cropped to 3:2
};
