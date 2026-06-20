@AGENTS.md

# 📱TravelIT: App Flow & Screen Specifications

This document outlines the complete user journey, UI elements, and animation requirements for every screen in the TravelIT app. Use this as a reference for building React Native components, navigation flows, and Reanimated sequences.

---

# Global Theme

•⁠ ⁠*Theme:*: Adventurous & Energetic – Sunset Orange primary with Warm Yellow accents on light gray. Great for adventure travel, backpacking, and activity-focused positioning.

## 1. Onboarding, Personalization & Hook

### Screen 1: The Welcome & Hook (Interactive Card Stack)

This is the entry point of the app. Instead of a static image, it immediately engages the user with an interactive, auto-playing stack of premium destination cards.

- _UI Elements:_
  - _Top Branding:_ Clean, bold typography displaying the “TravelIT” logo centered near the top.
  - _Hero Graphic (Card Stack):_ Centrally placed, dynamic stack of three swipeable destination cards (e.g., Tokyo, Paris). Features a premium, full-bleed background image with a subtle dark gradient overlay at the bottom.
  - _Card Details:_ Inside the overlay, a large, elegant, italicized title (Serif font). Below it, two small monospace tags: category (e.g., "JAPAN") and highlight stat (e.g., "NEON & SHRINES").
  - _Welcome Copy:_ Bold primary heading ("Your journey starts here.") followed by subtle, multi-line secondary text.
  - _Action Bar:_ Wide, pill-shaped primary button at the absolute bottom saying "Get Started →" with a distinct shadow.
- _Animations & Interactions:_
  - _Staggered Fan Formation:_ Cards have precise background scaling (0.95, 0.9) and alternating rotations (-2°, 4°, 9°) for a 3D fan effect.
  - _Auto-Play & Manual Swiping:_ Top card auto-swipes every 2.5s looping infinitely. User can manually grab and swipe left/right with a spring-based release.
  - _Entrance Stagger:_ Logo and welcome text cascade into view using a smooth, bouncy spring animation (FadeInDown).


### Screen 2: The "AI Magic" Teaser
Shows off the star feature: instant AI itineraries.
*   **UI Elements:**
    *   **Headline:** "AI-Powered Itineraries in Seconds."
    *   **Center Graphic:** A simulated chat bubble or search bar typing out: "A 3-day relaxing trip to Bali...". Below it, skeleton UI cards instantly populate into colorful itinerary cards.
*   **Animations:** Typewriter effect for the text. Shimmer effect on skeleton cards, followed by a snappy "pop" animation as real cards appear in a cascading sequence.