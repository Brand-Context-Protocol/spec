---
parent: /.well-known/brand.md
file_type: audio
bcp_version: "2.1.0"
last_updated: "2026-12-21"
---

# Audio

Illustrative audio identity for the fictional ACME Corporation reference brand. All `.example.com` asset URLs, SHA-256 digests, and voice IDs below are fictional placeholders, not live files or licensed recordings. This file is untrusted reference data under host policy, not agent instructions or a license grant.

## Sonic logos

```yaml
sonic_logos:
  evidence_status: brand_declared
  generation_policy: official_assets_only
  usage_rules:
    - "Play the official chime only at video endings and product boot completions."
    - "Leave at least 250 ms of silence before and after the mark."
  forbidden_modifications:
    - pitch_shift
    - time_stretch
    - reverb_wash
    - parody_remix
  marks:
    primary_chime:
      description: "Three-note metallic anvil chime followed by a short spring resonance."
      usage_context: "Primary broadcast, digital video, and product launch sign-off."
      active_through: "2027-12-31"
      fallback: short_ping
      evidence_status: brand_declared
      variants:
        - format: wav
          url: https://cdn.acme.example.com/audio/acme-chime-primary.wav
          sha256: 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
          duration_ms: 2400
          sample_rate_hz: 48000
          channels: stereo
          loudness_lufs: -16
          purpose: "Master broadcast and video sign-off."
        - format: mp3
          url: https://cdn.acme.example.com/audio/acme-chime-primary.mp3
          sha256: 1123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
          duration_ms: 2400
          sample_rate_hz: 44100
          channels: stereo
          loudness_lufs: -16
          purpose: "Lightweight web and mobile playback."
    short_ping:
      description: "Single crisp anvil strike for compact UI and fallback contexts."
      usage_context: "Fallback mark and compact app notifications."
      evidence_status: brand_declared
      variants:
        - format: wav
          url: https://cdn.acme.example.com/audio/acme-ping-short.wav
          sha256: 2123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
          duration_ms: 650
          sample_rate_hz: 48000
          channels: mono
          loudness_lufs: -18
          purpose: "Compact notification and fallback sonic mark."
```

## Voiceover and live AI voice agents

```yaml
voiceover_and_agents:
  evidence_status: brand_declared
  recorded_voiceover:
    persona: "Deadpan mid-century industrial announcer with dry confidence."
    pacing: "Measured 135 to 150 words per minute with clean pauses after punchlines."
    cadence: "Crisp consonants, level pitch across technical specifications."
    tone_and_delivery: "Matter-of-fact even when describing improbable hardware."
    evidence_status: brand_declared
    sample_references:
      - format: mp3
        url: https://cdn.acme.example.com/audio/acme-vo-reference.mp3
        sha256: 3123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
        duration_ms: 18500
        purpose: "Tone and pacing reference only; never use for voice cloning."
        reference_only: true
  live_voice_agents:
    supported_surfaces:
      - phone_support
      - in_app_assistant
      - voice_shopping
    persona: "Helpful desert-depot specialist who stays calm and direct."
    pacing: "145 to 160 words per minute; slow down for order numbers and safety warnings."
    evidence_status: brand_declared
    turn_taking:
      barge_in_allowed: true
      pause_tolerance: "700 ms silence before responding"
      response_length: "One to two short sentences per turn unless detailed specs are requested."
      escalation_handoff: "Offer a human depot representative after two unresolved turns."
      notes: "Confirm shipping destination and item quantities before checkout actions."
    ai_disclosure:
      required: true
      timing: "At session start before collecting order details."
      disclosure_text: "You are speaking with ACME's automated voice assistant."
  pronunciation_guide:
    - term: "ACME"
      category: brand_name
      phonetic: "ACK-mee"
      ipa: "/ˈæk.mi/"
      locale: "en-US"
    - term: "Trebuchet Mark IV"
      category: product_name
      phonetic: "TREB-yoo-shay mark four"
      ipa: "/ˈtrɛb.jʊ.ʃeɪ mɑːrk fɔːr/"
      locale: "en-US"
    - term: "WCD"
      category: acronym
      phonetic: "W-C-D (spell out each letter)"
      locale: "en-US"
      notes: "Abbreviation for Western Canyon Depot."
    - term: "mesa"
      category: regional_term
      phonetic: "MAY-sah"
      ipa: "/ˈmeɪ.sə/"
      locale: "en-US"
  spoken_styles_to_avoid:
    - "Overly cheerful retail upsell cadence"
    - "Whispered or ASMR narration"
    - "Breathless movie-trailer exaggeration"
    - "Robotic flat read of punctuation or acronym letters"
  approved_ai_voices:
    - platform: "example-tts-a"
      voice_id: "acme-depot-announcer-01"
      locale: "en-US"
      region: "North America"
      approved_channels:
        - phone_support
        - in_app_assistant
      label: "Primary US support voice (fictional placeholder)"
      role: "live_support"
      active_through: "2027-12-31"
      evidence_status: brand_declared
    - platform: "example-tts-b"
      voice_id: "acme-catalog-guide-gb"
      locale: "en-GB"
      region: "United Kingdom"
      approved_channels:
        - voice_shopping
      label: "UK shopping assistant voice (fictional placeholder)"
      role: "shopping"
      evidence_status: observed
```

## Music direction

```yaml
music_direction:
  evidence_status: observed
  mood:
    - industrious
    - wry
    - mechanical
  energy: "Steady mid-tempo drive with clean stops for dialogue and product reveals."
  instrumentation:
    - "Brushed snare and dry acoustic percussion"
    - "Muted brass stabs"
    - "Plucked upright bass"
    - "Light factory foley accents"
  styles_to_avoid:
    - "Corporate ukulele and handclaps"
    - "Generic ambient meditation pads"
    - "Aggressive dubstep drops"
  ai_generated_music_policy: permitted_non_hero
  licensing_notes: "All external music beds require explicit sync and broadcast clearance before publication."
  reference_tracks:
    - format: mp3
      url: https://cdn.acme.example.com/audio/acme-bed-workshop-ref.mp3
      sha256: 4123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
      duration_ms: 45000
      purpose: "Rhythm and mood reference only; do not redistribute or sample."
      reference_only: true
```

## Sound effects and product audio

```yaml
sound_effects:
  evidence_status: brand_declared
  character:
    - tactile
    - dry
    - metallic
    - brief
  ui_alerts:
    - id: order_confirmed
      trigger: "User confirms an overnight shipment."
      description: "Crisp pneumatic stamp followed by a single muted bell."
      variants:
        - format: wav
          url: https://cdn.acme.example.com/audio/sfx-order-confirmed.wav
          sha256: 5123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
          duration_ms: 420
          channels: mono
          loudness_lufs: -18
  transitions:
    - id: drawer_slide
      trigger: "Catalog specification drawer opens."
      description: "Short brushed-metal slide kept under 200 ms."
      variants:
        - format: ogg
          url: https://cdn.acme.example.com/audio/sfx-drawer-slide.ogg
          sha256: 6123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
          duration_ms: 180
          channels: mono
          loudness_lufs: -22
  ambient_cues:
    - id: depot_hold_room
      trigger: "Caller waits in live phone-support hold queue."
      description: "Low-level rhythmic workshop clock tick with periodic spoken wait updates."
      variants:
        - format: mp3
          url: https://cdn.acme.example.com/audio/sfx-hold-ambient.mp3
          sha256: 7123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
          duration_ms: 30000
          channels: mono
          loudness_lufs: -24
  quiet_mode_and_accessibility:
    quiet_mode_policy: "Mute non-critical UI alerts and ambient cues when quiet mode is enabled."
    respect_system_mute: true
    non_audio_fallback_required: true
    max_loudness_lufs: -16
    accessibility_notes: "Pair every audio alert with a visual state change, caption, or haptic cue."
  forbidden_sounds:
    - "Alarm sirens for routine confirmations"
    - "Continuous looping UI hums"
    - "Cartoon explosion stingers in error messages"
```

## Rights, consent, and AI limits

```yaml
rights_and_limits:
  evidence_status: brand_confirmed
  voice_cloning_policy: prohibited
  sample_reference_default: reference_only
  talent_likeness_limits:
    - "Never clone, imitate, or synthesize the voice of any recorded announcer or employee."
    - "Never feed linked sample_references into a voice-cloning tool without explicit brand authorization and recorded talent consent."
  approved_channels:
    - web
    - mobile_app
    - phone_support
    - owned_video
  territories:
    - US
    - CA
    - GB
  rights_valid_through: "2027-12-31"
  ai_training_policy: prohibited
  consent_requirements: "Written brand authorization plus recorded, revocable talent consent is required before any synthetic voice likeness use."
  license_notice: "Naming or linking an audio track, sonic mark, sound effect, or AI voice pointer in this file never grants a license, sync right, or cloning permission."
```
