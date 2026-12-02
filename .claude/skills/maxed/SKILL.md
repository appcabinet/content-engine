---
name: maxed
description: The source of truth for the Maxed brand, company, and business. Use this skill whenever you need to know what Maxed is, who we serve, how we talk, our positioning, messaging, customer personas, competitive landscape, pricing, or how Maxed content should look. Reach for it any time you're writing copy, marketing, ads, product, or strategy content for Maxed, designing anything Maxed-branded, or any time a task touches the Maxed brand voice, our customers, or how we price, even if "Maxed" isn't named explicitly but the work is clearly for us.
---

# Maxed

Maxed is the all-in-one platform that turns your Instagram audience into paying clients. We build infrastructure for the modern creator entrepreneur: creators who sell and market their services on social media through their personal brands. One platform to consolidate their tooling, track their leads, and use AI to manage and scale their business.

In one line: turn your content into paying clients. Go from post to paid.

This skill is the source of truth for the Maxed brand and business. It uses progressive disclosure: this file is the high-level picture, and the source-of-truth documents live in Notion. Read the relevant Notion doc in full before work that depends on it, so you get the exact wording rather than paraphrasing from memory. Fetch a doc with `notion-fetch` on its URL.

## Source-of-truth documents in Notion

- Brand: https://zenith-oregano-c46.notion.site/Maxed-Brand-2e767cefc0e380fe95faf43153f84828
  The core of the Maxed brand. Why we exist: purpose, mission, vision, values. Who we serve: customer avatar and personas. Our brand voice and tone, the exact words to use and avoid. Our brand message and taglines, the transformation matrix, market positioning, and the competitive landscape.
  Read this whenever you write anything customer-facing, decide how Maxed should sound, describe who we serve, or position us against competitors.

- Pricing: https://app.notion.com/p/Maxed-Pricing-Model-2ce67cefc0e3800bb8b3d9acae4b3381
  The Maxed pricing model. The tiers, the pricing levers, the optimal price range, and the Services-as-Software thesis: how Maxed sells outcomes, not tools, via platform plus AI plus thin human oversight.
  Read this whenever you work on pricing, packaging, tiers, monetization, managed VIP services, or any revenue or business-model question.

- ICP for the VIP service tier: https://app.notion.com/p/ICP-3e567cefc0e3801db80ef11c531f8389
  Who buys the done-for-you managed service, the ~$3K system build-out and its upsells. The VIP buyer's disposition, demographics, psychographics, problem, voice-of-customer quotes, beliefs, buying trigger, and copy-ready pull quotes.
  Read this whenever you write VIP sales copy, target the managed-service buyer, or need real customer language.

- Offer, Maxed VIP: https://zenith-oregano-c46.notion.site/Maxed-VIP-36a67cefc0e38029a78ef0f0a2f4a84e
  The full Maxed VIP offer. Long document. Read only if the task needs the detailed offer, deliverables, or fulfillment specifics.

## Content and marketing pipeline in Notion

- Content Pipeline: https://app.notion.com/p/36e67cefc0e380daa15aecad55f84caf
  The live board of Maxed's own marketing content, organic and paid. Cards carry a Format tag (Static, Ad Creative, Reel, Story, Carousel) and a Status (Idea, Scripted, Filmed, Editing, Ready, Released). Two views matter: Organic is the founder-led reel and story content, and Marketing is the paid ad creative. Read this to see what angles and content are already in flight before proposing new ones.
  The board has a related Marketing Angles data source: the reusable angle library the content is built from. Today it leans toward the SaaS tool (replaces GoHighLevel, the CRM, all-in-one, anti-Stan, better landing pages). Service-tier angles are thinner. When you ideate paid angles for the VIP service, check this first, then build net-new.
## Design

How Maxed looks lives in `references/design.md`: high-contrast black, white and Maxed Green (`#85DF39`), Neue Montreal plus Space Grotesk for numbers, and the signature fading dot grid. The fonts are in `references/fonts/` and the official logos in `references/logos/`. Read it before designing anything Maxed-branded: ad creative, slides, thumbnails, graphics. It is separate from Marcelo's personal design system in `marcelo-brand`; never mix the two.

## How to use this skill

1. Figure out which docs the task touches. Brand, voice, positioning, personas → Brand. Pricing, tiers, monetization → Pricing. VIP buyer language and targeting → ICP. Detailed offer and deliverables → Offer. How it should look → `references/design.md`.
2. Fetch that Notion doc and read it in full with `notion-fetch` on the URL.
3. Ground your work in the exact language it uses. When writing copy, follow the "Words/phrases to USE" and "Words/phrases to AVOID" guidance in the Brand doc closely. The voice is a core part of the brand.
