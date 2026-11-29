# Hani's Crochet — Site Update Package (prepared 2026-11-29)

Drop-in assets for haniscrochet.vercel.app (Astro). The live site currently uses SVG
placeholder images; these are real product photos.

## public/images/products/ — direct replacements for the current placeholders
Update the image references from .svg to .jpg (same base names):
- rose-bouquet-1.jpg — single red rose bouquet (studio edit)
- tulip-bouquet-1.jpg — pastel tulip bouquet (studio edit)
- sunflower-bouquet-1.jpg — sunflower bouquet (studio edit)
- daisy-tote-1.jpg — red daisy handbag (studio edit)
- twin-daisy-1.jpg — PHOTO IS TWIN BUNNY KEYCHAINS (studio edit). Pending Hussain's
  decision: rename product "Twin Daisy Keychain" -> "Twin Bunny Keychains", or keep name.
- bear-plushie-1.jpg — PHOTO IS WHITE BUNNY PLUSHIE (studio edit). Pending decision:
  rename "Crochet Bear Plushie" -> "Bunny Plushie", or keep name.
- sunflower-keychain-1 — NO PHOTO EXISTS (not in Hussain's uploads, not on Instagram).
  Keep placeholder or remove product until Hani supplies a photo.
- crochet-shirt-1 — no exact match; extras/watermelon-cardigan-1.jpg is the closest
  apparel shot.

## extras/ — more real products (enhanced photos, ready to list)
51 enhanced product photos + 2 extra studio edits (spiderman-bouquet-1-pro,
lilies-1-pro): Spider-Man bouquet & charm, Batman/penguin/teddy/cat/bunny keychains,
lavender & mixed bouquets, lilies, flower pot, rainbow tote, star crossbody,
geometric sling, watermelon cardigan, makeup pouch, bottle holders, purple pouch,
tulip bag charm, black lace gloves, maroon mesh top, phone bag, bookmarks, doily,
plus an about/workshop behind-the-scenes shot (about-workshop-1).

## instagram-covers/ — 121 images from @hanis_crochet_corner
40 product posts, 48 reel covers, 4 event/stall, 1 workshop, 27 story-highlight
covers, profile picture. Full index: ../instagram/INDEX.md.
NOTE: these are cover/thumbnail images.

## public/videos/ — 8 reel MP4s (downloaded 2026-11-29 via signed-in browser)
For the In Action section:
- Slot "Pop-up Stall Highlights" -> stall-highlights-takhleeq-ucp.mp4
  (or stall-highlights-atoz-popup.mp4, Fortress Square Mall)
- Slot "Daisy Tote Close-Up" -> tote-daisy.mp4 (red daisy tote) or tote-closeup.mp4
- Slot "Packing a Tulip Bouquet" -> NO such reel exists on the account (all 45
  reels checked). Closest packing/order content is in stories/order-*.mp4.
- Extras: stall-bts.mp4, stall-vision.mp4, stall-day.mp4, workshop-reel.mp4
  (workshop-reel is a small 178 KB file — verify playback before publishing).

## stories/ — all 27 saved-story items from the 5 highlights
- reviews-1..13: real customer review stories (best material for the Reviews
  section — actual review screenshots/videos from the Reviews highlight)
- order-1..5, workshop-1..3, pr-1..2, prices-1..4 (price images: sunflower Rs 700,
  roses Rs 500, cherry keychain Rs 350 — useful for shop prices)
- Note: reviews-3.mp4 and reviews-11.mp4 appear to be the same file (same size).

## reviews-real.md — real Instagram comments for the Reviews section
The 4 reviews currently on the site (Ayesha K., Zainab R., Maham S., Hira T.) look
like sample text. Real comments from Instagram are shorter praise — see the file.

## Other fix
- WhatsApp number on the site is a placeholder (wa.me/923000000000). Real business
  number from the Instagram profile: +92 319 7658148 -> wa.me/923197658148.
- Business email on the Instagram profile: haniscrochetcorner@gmail.com.

## To apply
Needs the Astro project source (not in Muse's workspace) or Vercel access.
Once Hussain shares the repo/folder or connects Vercel, Muse will apply the
package, fix the references and number, and deploy.
