# Tower Titans - Asset Specifications & Visual Design

## Art Direction & Style Guide

### Core Aesthetic
- **Style Inspiration:** Supercell's signature cartoonish 3D art
- **Visual Philosophy:** Highly stylized, vibrant, and immediately readable
- **Color Theory:** Bright, saturated colors with strong contrast for clarity
- **Proportions:** Slightly exaggerated features for character recognition
- **Lighting:** Dynamic but clear, avoiding harsh shadows that obscure gameplay

## Asset Specifications

### 1. Arena Environment

#### Overview
The arena serves as the primary battlefield where all gameplay occurs. It must be visually clear while maintaining an engaging aesthetic.

#### Technical Specifications
- **Resolution:** 2048x2048 base texture
- **View:** Isometric high-angle (45-degree angle)
- **Format:** PNG with transparency for UI integration
- **Style:** 3D rendered with 2D presentation

#### Visual Elements
- **River:** Animated blue water with gentle wave effects
- **Bridge:** Wooden structure with rope railings, slightly weathered
- **Ground:** Varied terrain - grass on player sides, muddy banks near river
- **King Towers:** Central stone towers, 2x height of Princess Towers
- **Princess Towers:** Smaller defensive towers positioned on each lane
- **Decorative Elements:** Small rocks, grass patches, distant mountains

#### Color Palette
- **Player Side Grass:** Vibrant green (#4CAF50)
- **River:** Bright blue (#2196F3) with white foam highlights
- **Wood Elements:** Warm brown (#8D6E63)
- **Stone Towers:** Gray with blue tint (#607D8B)
- **Sky Gradient:** Light blue to white (#87CEEB to #FFFFFF)

### 2. King Tower Asset

#### Overview
The King Tower is the most important structure and serves as the game's win condition. It needs to be visually prominent and impressive.

#### Technical Specifications
- **Height:** 200 pixels (in isometric view)
- **Width:** 80 pixels at base
- **Animation:** Rotating flag (continuous loop)
- **Details:** Stone texture, battlements, flag pole

#### Visual Design
- **Base:** Solid stone foundation with slight weathering
- **Tower Body:** Tapered stone structure with arrow slits
- **Top:** Crenellated battlements for defensive appearance
- **Flag:** Player-colored banner (red vs blue) with dynamic movement
- **Lighting:** Subtle highlight on stone edges for depth

#### Animation Specifications
- **Flag Rotation:** 360 degrees every 3 seconds
- **Wind Effect:** Natural flag wave motion
- **Frame Count:** 24 frames for smooth animation

### 3. Card Illustration: Grizzly Guardian

#### Character Concept
The Grizzly Guardian represents the Tank archetype - massive, armored, and intimidating.

#### Technical Specifications
- **Format:** 512x512 pixel illustration
- **Style:** Dynamic action pose with dramatic lighting
- **Background:** Blurred forest environment
- **Frame:** Card border with unit information overlay

#### Visual Details
- **Bear Physiology:** 
  - Height: 8 feet tall (imposing scale)
  - Build: Muscular, powerful stance
  - Expression: Determined, focused gaze
  
- **Armor Design:**
  - Material: Dark steel plates with leather straps
  - Coverage: Chest, shoulders, and forearm guards
  - Details: Scratches and battle damage for realism
  
- **Shield:**
  - Material: Reinforced wood with metal rim
  - Design: Bear clan emblem carved into center
  - Size: Large enough to cover most of torso
  
- **Color Scheme:**
  - Fur: Dark brown (#5D4037) with lighter highlights
  - Armor: Gunmetal gray (#616161) with bronze accents
  - Shield: Natural wood (#795548) with metal details
  
- **Action Pose:**
  - Stance: Forward-leaning, shield raised
  - Weapon: Massive claw extended for attack
  - Energy: Subtle red glow around claws for power effect

### 4. Card Illustration: Arcane Archer

#### Character Concept
The Arcane Archer represents the Ranged archetype - agile, magical, and precise.

#### Technical Specifications
- **Format:** 512x512 pixel illustration
- **Style:** Dynamic action with magical effects
- **Background:** Mystical forest with floating particles
- **Frame:** Card border with unit information overlay

#### Visual Details
- **Character Physiology:**
  - Height: 5'8" (agile, lean build)
  - Build: Athletic, nimble appearance
  - Expression: Confident, focused
  
- **Archery Equipment:**
  - Bow: Enchanted wooden bow with glowing blue runes
  - Arrows: Crystal-tipped with magical energy trails
  - Quiver: Leather with magical pouches
  
- **Magical Elements:**
  - Aura: Faint blue energy surrounding body (#03A9F4)
  - Particles: Floating light particles around hands and bow
  - Eyes: Glowing blue eyes indicating magical affinity
  
- **Clothing Design:**
  - Material: Lightweight leather and cloth
  - Colors: Forest green (#4CAF50) with blue accents
  - Details: Intricate patterns showing magical training
  
- **Action Pose:**
  - Stance: Balanced, drawing bowstring
  - Arrow: Nocked with glowing tip
  - Energy: Blue magical trail from bow to target

## Card Frame Design

### Standard Card Layout
- **Border:** Gold or silver based on rarity
- **Background:** Gradient matching unit type (red for tanks, blue for ranged)
- **Unit Name:** Bold, readable font at top
- **Elixir Cost:** Prominent display in top-right corner
- **Stats:** Health, damage, and speed indicators
- **Description:** Brief flavor text and ability description

### Animation Requirements
- **Card Hover:** Slight scale increase and glow effect
- **Card Play:** Transition animation when deployed
- **Cooldown:** Visual indicator when card is unavailable

## Implementation Notes

### File Organization
```
/assets/
  /arena/
    - arena_base.png
    - river_animation.gif
    - bridge.png
  /towers/
    - king_tower_red.png
    - king_tower_blue.png
    - princess_tower.png
  /cards/
    - grizzly_guardian.png
    - arcane_archer.png
    - card_frame_common.png
    - card_frame_rare.png
  /effects/
    - flag_animation.gif
    - magic_particles.png
    - impact_effects.png
```

### Performance Considerations
- **Texture Optimization:** Use compressed formats where possible
- **Animation Loops:** Keep frame counts manageable for mobile performance
- **Memory Management:** Load assets dynamically based on battle needs
- **Scalability:** Design assets to work across different screen resolutions

## Quality Standards

### Visual Consistency
- All assets must maintain the same art style and color palette
- Lighting should be consistent across all elements
- Scale relationships must be clear and readable during gameplay

### Technical Requirements
- Assets must be optimized for mobile performance
- File sizes should be minimized without quality loss
- Animation frame rates should target 60 FPS
- All assets must support both light and dark theme variations