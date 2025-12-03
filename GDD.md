# Tower Titans - Game Design Document (MVP)

## Game Overview
**Title:** Tower Titans  
**Genre:** Real-time Competitive Card-based Strategy  
**Target Platform:** Mobile (iOS/Android)  
**Inspiration:** Clash Royale  

## Core Mechanics

### Battlefield Structure
- **Arena Layout:** 2-lane battlefield separated by a river
- **Towers per Side:** 
  - 2 Princess Towers (defensive, secondary objectives)
  - 1 King Tower (primary objective, game-ending target)
- **Terrain Features:** Bridge crossing the river, strategic positioning elements

### Energy System
- **Resource:** Elixir
- **Generation:** 1 Elixir per second (regeneration rate)
- **Starting Elixir:** 5 units
- **Maximum Elixir:** 10 units
- **Card Costs:** Range from 1-10 Elixir based on unit strength

### Victory Conditions
- **Primary Win:** Destroy opponent's King Tower
- **Secondary Win:** Destroy more towers than opponent when time expires
- **Match Duration:** 3 minutes (plus 2-minute overtime if tied)

### Card System
- **Deck Size:** 8 cards per battle deck
- **Card Cycle:** Cards return to hand after use with cooldown
- **Card Types:** Units, Spells, Buildings

## Unit Categories & Balance Philosophy

### Tank Units
- **Role:** High health, damage absorption, frontline engagement
- **Movement:** Slow to moderate
- **Target Priority:** Ground units and buildings
- **Elixir Range:** 5-7

### Ranged Units  
- **Role:** Damage from distance, support, air targeting
- **Movement:** Fast to moderate
- **Target Priority:** Air and ground units
- **Elixir Range:** 3-5

### Support Units
- **Role:** Buffs, debuffs, healing, utility
- **Movement:** Varies by type
- **Elixir Range:** 2-4

### Spell Cards
- **Role:** Area damage, direct damage, utility effects
- **Instant Cast:** No deployment time
- **Elixir Range:** 2-6

## MVP Unit Roster

### 1. Grizzly Guardian (Tank Unit)
- **Elixir Cost:** 6
- **Health:** 3200 HP
- **Damage:** 150 per second
- **Movement Speed:** Slow
- **Target:** Ground only
- **Range:** Melee
- **Special Ability:** Shield Bash - Stuns target for 1.5 seconds on first hit
- **Description:** A massive armored bear serving as the ultimate frontline tank. His wooden shield can absorb significant damage while dealing devastating melee attacks.

### 2. Arcane Archer (Ranged Unit)
- **Elixir Cost:** 4
- **Health:** 800 HP
- **Damage:** 120 per shot
- **Movement Speed:** Fast
- **Target:** Air & Ground
- **Range:** 7 tiles
- **Attack Speed:** 1.2 seconds
- **Special Ability:** Magic Arrows - 20% chance to deal splash damage to nearby enemies
- **Description:** A nimble archer imbued with arcane energy, capable of striking both aerial and ground targets with enchanted arrows.

## Arena Design Specifications

### Visual Composition
- **Perspective:** Isometric high-angle view
- **Art Style:** Stylized, vibrant, cartoonish 3D
- **Color Palette:** Bright, contrasting colors with exaggerated proportions
- **Scale:** Clear visibility of all units and towers

### Arena Elements
- **River:** Central dividing feature with animated water effects
- **Bridge:** Wooden structure crossing the river
- **King Towers:** Central, larger towers with rotating flags
- **Princess Towers:** Smaller defensive towers on each side
- **Terrain:** Varied ground textures for strategic depth

## Technical Requirements

### Performance Targets
- **Frame Rate:** 60 FPS on mid-range devices
- **Load Times:** < 3 seconds for battle start
- **Network:** < 100ms latency for real-time gameplay

### Asset Specifications
- **Card Illustrations:** 512x512 pixels, dynamic framing
- **Unit Models:** Low-poly with detailed textures
- **Arena:** Single large isometric environment
- **Effects:** Particle systems for abilities and impacts

## Monetization Strategy (Post-MVP)
- **Card Collection:** Chest-based progression system
- **Cosmetics:** Tower skins, card variations
- **Battle Pass:** Seasonal rewards and exclusive content
- **Tournaments:** Competitive events with entry fees

## Development Roadmap

### Phase 1 (MVP)
- Core battle mechanics
- 2 units + basic arena
- Matchmaking system
- Basic progression

### Phase 2 (Expansion)
- Additional units (target 20 total)
- Spell cards
- Advanced arena variants
- Guild system

### Phase 3 (Live Service)
- Regular content updates
- Balance patches
- Esports integration
- Community features