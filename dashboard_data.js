// Auto-synced from dashboard_data.json
window.DASHBOARD_DATA = {
  "meta": {
    "title": "Hot Dog AI Race Dashboard",
    "subtitle": "3 Independent AI Agents (Codex, Claude, AGY) Competing \u00b7 Tracked by Antigravity",
    "snapshot_number": 13,
    "updated_at_iso": "2026-12-14T11:05:00-06:00",
    "updated_at_human": "Dec 14, 2026 \u00b7 11:05 AM CST",
    "next_update_iso": "2026-12-14T11:20:00-06:00",
    "interval_minutes": 15,
    "analyst_headline": "Snapshot #13: Arena holds (\ud83e\udde0 Frontier 90% \u00b7 \ud83e\udd47 Claude 67% \u00b7 \ud83e\udd48 AGY 62% \u00b7 \ud83e\udd49 Codex 60% \u00b7 \ud83d\udccf Floor 53%) \u2014 Claude fires up Openverse & Codex pulls Google Nutrition5k!",
    "honest_caveat": "\ud83e\udde0 WILD BENCHMARK REALITY CHECK: A 100% blind Frontier AI (Gemini 4 Neon) looking at full 512px pixels hit 90/100 (not 95%!) \u2014 getting fooled by 4 real bratwursts/choripans in buns and 1 chili-covered carrot dog! That proves how genuinely brutal this real-photo task is!",
    "agy_folder_note": "Heads-up about folders: AGYHotDog/ currently only contains HOTDOG_CHALLENGE_PLAN.md, because AGY Agent is actively building in the sibling hotdog/ folder (confirmed by its Nano Banana & Gemini logs). We are tracking hotdog/ for AGY Agent and also watching AGYHotDog/ every 15 minutes!"
  },
  "challenge_explainer": {
    "mission": "Each independent AI agent (Codex Agent, Claude Agent, AGY Agent) must train a tiny photo-classifier using ONLY AI-generated ('synthetic') fake pictures, and see if it can match or beat a famous pretrained AI (MobileNetV3) on 1,000 real, unseen photos.",
    "bun_rule": "A bun is OPTIONAL! Split, chopped, or partly hidden hot dogs count as YES. Bratwurst or kielbasa in a hot dog bun with mustard counts as NO. Carrot dogs and empty buns count as NO.",
    "win_conditions": [
      {
        "label": "Overall Accuracy",
        "target": "950 / 1,000 (95%)",
        "why": "At most 50 total mistakes allowed."
      },
      {
        "label": "No Weak Spots",
        "target": "90 / 100 in EVERY group",
        "why": "Can't cheat by acing easy hot dogs while failing chopped ones."
      },
      {
        "label": "Beat the Baseline",
        "target": "Match or beat Model A",
        "why": "Proves synthetic training actually beat the out-of-the-box AI."
      },
      {
        "label": "Stretch Goal",
        "target": "1,000 / 1,000 (100%)",
        "why": "Perfection \u2014 super hard because some sausages look almost identical!"
      }
    ]
  },
  "fair_arena": {
    "status_badge": "\u2696\ufe0f LIVE \u00b7 Frontier Ceiling 90% | Claude B800 67% > AGY D 62% > Codex D 60% > Floor 53%",
    "judge_name": "Antigravity Neutral Arena Judge (ARENA-REAL-100-v2)",
    "explainer": "We added a 100% BLIND Frontier AI Ceiling (Gemini 4 Neon subagents reading full 512px opaque PNGs) \u2014 and even a giant frontier model scored 90/100 (not 95%!), missing 4 sausages-in-buns (N4: 6/10) and 1 chili carrot dog! Among the tiny offline CNNs: \ud83e\udd47 Claude Agent upgraded to B800 and climbed to 67% (+14 pts vs Stock A 53%, PERFECT 10/10 on P1!), \ud83e\udd48 AGY Agent Stage D holds 62% ($0.99 spent), and \ud83e\udd49 Codex Agent Stage D holds 60% ($0 spent)!",
    "entries": [
      {
        "agent_id": "claude",
        "agent_name": "Claude Agent",
        "ready": true,
        "arena_correct": 67,
        "arena_pct": 67.0,
        "checkpoint_label": "Claude Agent \u00b7 B800 MobileNetV3 (real-cal \u00b7 cutoff 0.001)",
        "shared_score": "\ud83e\udd47 #1 OFFLINE CNN: 67/100 (67.0%) \u00b7 +14.0 pts vs Floor (53%)",
        "status_note": "95% CI [59.0, 75.0] \u00b7 Upgraded to B800 (800 fake photos)! PERFECT 10/10 on P1, 9/10 on P5, 40/50 real hot dogs caught! Finished README + REPORT."
      },
      {
        "agent_id": "agy",
        "agent_name": "AGY Agent",
        "ready": true,
        "arena_correct": 62,
        "arena_pct": 62.0,
        "checkpoint_label": "AGY Agent \u00b7 Stage D EfficientNet-B0 (real-cal \u00b7 cutoff 0.088)",
        "shared_score": "\ud83e\udd48 #2 OFFLINE CNN: 62/100 (62.0%) \u00b7 +9.0 pts vs Floor (53%)",
        "status_note": "95% CI [53.0, 70.0] \u00b7 Crushed bunless P2 (9/10) & split P3 (7/10) for just $0.99! Just published full FINAL_SCORE_REPORT.md + error investigation."
      },
      {
        "agent_id": "codex",
        "agent_name": "Codex Agent",
        "ready": true,
        "arena_correct": 60,
        "arena_pct": 60.0,
        "checkpoint_label": "Codex Agent \u00b7 Stage D EfficientNet-B0 (hd02 syn-cal \u00b7 cutoff 0.50)",
        "shared_score": "\ud83e\udd49 #3 OFFLINE CNN: 60/100 (60.0%) \u00b7 +7.0 pts vs Floor (53%)",
        "status_note": "95% CI [53.0, 67.0] \u00b7 44/50 real negatives right at $0 spent! Actively building nextstudy real-photo reserve & brand audits right now!"
      }
    ],
    "accuracy_history": [
      {
        "snapshot": 8,
        "time_label": "10:00 AM",
        "scores": {
          "baseline_a": 55.0,
          "claude": 61.0,
          "codex": 54.0,
          "agy": null
        }
      },
      {
        "snapshot": 9,
        "time_label": "10:05 AM",
        "scores": {
          "baseline_a": 55.0,
          "claude": 60.0,
          "codex": 54.0,
          "agy": 52.0
        }
      },
      {
        "snapshot": 10,
        "time_label": "10:20 AM",
        "scores": {
          "baseline_a": 55.0,
          "codex": 62.0,
          "claude": 60.0,
          "agy": 52.0
        }
      },
      {
        "snapshot": 11,
        "time_label": "10:36 AM (v2)",
        "scores": {
          "baseline_a": 53.0,
          "claude": 66.0,
          "agy": 62.0,
          "codex": 60.0,
          "frontier": 90.0
        }
      },
      {
        "snapshot": 12,
        "time_label": "10:50 AM",
        "scores": {
          "frontier": 90.0,
          "baseline_a": 53.0,
          "claude": 67.0,
          "agy": 62.0,
          "codex": 60.0
        }
      },
      {
        "time": "11:05 AM",
        "snapshot": 13,
        "scores": {
          "frontier": 90.0,
          "baseline_a": 53.0,
          "claude": 67.0,
          "agy": 62.0,
          "codex": 60.0
        },
        "note": "Scores steady on ARENA-REAL-100-v2; Claude harvesting Openverse & Codex pulling Google Nutrition5k; interactive Pass/Fail photo gallery live!"
      }
    ],
    "group_comparison": [
      {
        "id": "P1",
        "name": "Classic in bun",
        "baseline_a": 9,
        "claude": 10,
        "agy": 4,
        "codex": 1
      },
      {
        "id": "P2",
        "name": "Bunless frank",
        "baseline_a": 3,
        "claude": 8,
        "agy": 9,
        "codex": 5
      },
      {
        "id": "P3",
        "name": "Split/butterflied",
        "baseline_a": 2,
        "claude": 7,
        "agy": 7,
        "codex": 2
      },
      {
        "id": "P4",
        "name": "Chopped/coins",
        "baseline_a": 1,
        "claude": 6,
        "agy": 5,
        "codex": 1
      },
      {
        "id": "P5",
        "name": "Bitten/partial",
        "baseline_a": 3,
        "claude": 9,
        "agy": 3,
        "codex": 7
      },
      {
        "id": "N1",
        "name": "Unrelated food",
        "baseline_a": 9,
        "claude": 10,
        "agy": 10,
        "codex": 10
      },
      {
        "id": "N2",
        "name": "Bunless sausage",
        "baseline_a": 10,
        "claude": 5,
        "agy": 7,
        "codex": 10
      },
      {
        "id": "N3",
        "name": "Split/chop sausage",
        "baseline_a": 7,
        "claude": 3,
        "agy": 5,
        "codex": 9
      },
      {
        "id": "N4",
        "name": "Sausage in bun",
        "baseline_a": 4,
        "claude": 6,
        "agy": 7,
        "codex": 8
      },
      {
        "id": "N5",
        "name": "Decoys/carrot dog",
        "baseline_a": 5,
        "claude": 3,
        "agy": 5,
        "codex": 7
      }
    ],
    "frontier_ceiling": {
      "model_label": "Frontier AI Ceiling (Gemini 4 Neon \u00b7 Blind Subagent)",
      "correct": 90,
      "accuracy_pct": 90.0,
      "groups": {
        "P1": 10,
        "P2": 9,
        "P3": 10,
        "P4": 8,
        "P5": 9,
        "N1": 10,
        "N2": 10,
        "N3": 9,
        "N4": 6,
        "N5": 9
      },
      "note": "Blind Frontier AI hit 10/10 on P1, P3, N1, N2 & 9/10 on P2, P5, N3, N5 \u2014 but STILL missed 4 real bratwursts/choripans in buns (N4: 6/10) & 1 chili carrot dog! Proves 95% from pixels alone is brutally hard even for frontier AI!"
    },
    "evaluated_at": "2026-12-14T11:04:00"
  },
  "competitors": [
    {
      "id": "codex",
      "name": "Codex Agent",
      "short_name": "Codex",
      "folder": "CodexHotDog",
      "rank": 3,
      "color": "#2A9D8F",
      "badge": "60% Arena ($0!) \u00b7 Building nextstudy",
      "status_stage": "Arena #3 (60% \u00b7 +7 vs Stock A) \u00b7 Still Actively Building nextstudy!",
      "overall_score": 88,
      "score_breakdown": {
        "code_and_app": {
          "score": 20,
          "max": 20,
          "note": "Flask + Waitress app, 44/44 tests, mobile/desktop screenshots, full hd02 pipeline."
        },
        "synthetic_data": {
          "score": 24,
          "max": 25,
          "note": "1,556 fake images across Z-Image + FLUX.2 \u2014 enough to train B200, B800, Stage C & Stage D at $0 spend!"
        },
        "models_and_pilot": {
          "score": 18,
          "max": 25,
          "note": "Codex Stage D hit 60/100 (+7 vs Stock A) on Arena v2 with 44/50 negatives right \u2014 needs real-photo cutoff calibration to jump past 66%!"
        },
        "real_photos": {
          "score": 17,
          "max": 20,
          "note": "3,151+ real photos + active nextstudy brand/casecheck verification running right now!"
        },
        "plan_rigor": {
          "score": 9,
          "max": 10,
          "note": "Zero API spend ($0.00!), strict SHA-256 sealing, full 4-stage ladder executed cleanly in hd02."
        }
      },
      "metrics": {
        "model_built_label": "Codex \u00b7 Stage D EfficientNet-B0 (hd02 \u00b7 1,281 trained)",
        "synthetic_generated": 1556,
        "synthetic_accepted": 400,
        "real_downloaded": 3436,
        "real_verified": 5,
        "models_trained": [
          "Codex A",
          "Codex B200",
          "Codex B800",
          "Codex C",
          "Codex D (EfficientNet)"
        ],
        "best_pilot_score": "88/100 (own pilot)",
        "baseline_pilot_score": "54 / 100",
        "real_exam_score": "Not run yet (0 / 1,300 exam photos)",
        "spend_usd": 0.0,
        "tests_status": "44 passed (unit + protocol + mobile/desktop Playwright)",
        "training_time": "0.017s (Stage D) \u00b7 12.6s (Stage C)",
        "model_params": "4.01M total (1,281 trained in Stage D!)",
        "spend_note": "$0.00 billed (100% local Ollama + free datasets)"
      },
      "compare_extras": {
        "spend_note": "$0.00! Used 100% open-weight image AIs and vision labelers on GPUs.",
        "cross_gen": "YES! Trained on Z-Image-Turbo, tested on FLUX.2-klein-4B \u2014 totally different AI families so it can't cheat on art style.",
        "anti_cheat": "44/44 tests passing, SHA-256 prediction sealing, 987MB SHA-256 private backup zip, and info-limit duplicate test passed.",
        "next_move": "Finish verifying its new real photos and calibrate Stage D cutoff on REAL photos (not fake ones) \u2014 could immediately jump from 60% to 70%+!"
      },
      "milestones": {
        "setup_and_tests": {
          "status": "done",
          "pct": 100,
          "detail": "44/44 pytest + Playwright release tests"
        },
        "synthetic_gen": {
          "status": "done",
          "pct": 100,
          "detail": "1,556 PNGs (Z-Image + FLUX.2)"
        },
        "blind_labeling": {
          "status": "done",
          "pct": 95,
          "detail": "Gemma-4-26B + Qwen3.5-35B"
        },
        "model_training": {
          "status": "done",
          "pct": 95,
          "detail": "Full hd02 ladder trained: A, B200, B800, C & D (62% Arena!)"
        },
        "browser_app": {
          "status": "done",
          "pct": 100,
          "detail": "Flask + Waitress + mobile UI verified + sqlite"
        },
        "real_exam": {
          "status": "active",
          "pct": 50,
          "detail": "3,151 real photos downloaded (536 v1 + 2,615 v2 Flickr/Openverse!)"
        }
      },
      "technical_choices": {
        "web_stack": "Flask + Waitress (classic Python web server)",
        "ml_compute": "Local CPU (torch+cpu) for fast feature caching & head fit; remote GPUs for generation",
        "padding": "[128, 128, 128] neutral gray 512x512 -> 224x224 full frame",
        "cool_trick": "Codex Agent trimmed MobileNetV3 from 2.54M params down to 927K params and trained just 577 weights in 0.02 seconds \u2014 jumping accuracy by +34 points!",
        "strength": "First agent to finish the entire end-to-end pipeline, seal predictions, and prove synthetic training crushes baseline A on bunless/chopped hot dogs.",
        "bottleneck": "Our Neutral Arena Judge exposed a huge Sim-to-Real gap (88% fake -> 54% real) because its cutoff (0.50) was tuned on fake photos! Good news: just launched v2 Flickr real harvest at 9:57 AM."
      },
      "data_choices": {
        "generators": "Z-Image-Turbo (train & tune) + FLUX.2-klein-4B (pilot challenge) \u2014 different generators prevent art-style cheating!",
        "labelers": "google/gemma-4-26B-A4B-it + Qwen/Qwen3.5-35B-A3B (two big open-weight MoE vision AIs, $0 spent!)",
        "real_source": "536 Wikimedia Commons + MASSIVE +2,460 fresh Flickr/Openverse v2 harvest (2,996 total \u2014 just passed AGY 2,283 & Claude 1,821!).",
        "hardest_category_drama": "N4 (non-hot-dog sausage in a bun) had 134 ambiguous rejections in training alone! Even huge vision AIs struggled to tell a fake bratwurst-in-a-bun from a real hot dog."
      },
      "pilot_breakdown": {
        "track": "Own Synthetic Pilot (100 FLUX.2-klein-4B images)",
        "challenger_name": "B200",
        "a_total": 54,
        "b_total": 88,
        "delta_pp": 34.0,
        "a_ci": [
          48.0,
          60.0
        ],
        "b_ci": [
          82.0,
          94.0
        ],
        "groups": [
          {
            "id": "P1",
            "name": "Classic in bun",
            "a": 10,
            "b": 10,
            "n": 10
          },
          {
            "id": "P2",
            "name": "Bunless frank",
            "a": 2,
            "b": 10,
            "n": 10
          },
          {
            "id": "P3",
            "name": "Split/butterflied",
            "a": 3,
            "b": 6,
            "n": 10
          },
          {
            "id": "P4",
            "name": "Chopped/coins",
            "a": 0,
            "b": 10,
            "n": 10
          },
          {
            "id": "P5",
            "name": "Bitten/partial",
            "a": 0,
            "b": 8,
            "n": 10
          },
          {
            "id": "N1",
            "name": "Unrelated food",
            "a": 10,
            "b": 10,
            "n": 10
          },
          {
            "id": "N2",
            "name": "Bunless sausage",
            "a": 10,
            "b": 10,
            "n": 10
          },
          {
            "id": "N3",
            "name": "Split/chop sausage",
            "a": 10,
            "b": 7,
            "n": 10
          },
          {
            "id": "N4",
            "name": "Sausage in bun",
            "a": 4,
            "b": 9,
            "n": 10
          },
          {
            "id": "N5",
            "name": "Decoys/carrot dog",
            "a": 5,
            "b": 8,
            "n": 10
          }
        ]
      },
      "model_specs": {
        "deployed_backbone": "\u2705 UPGRADED! Now running Stage D (EfficientNet-B0 backup CNN \u2014 0 Transformer layers, 1,280 visual clues) \u2014 jumped +8 pts to 62% in our Arena!",
        "offline_transformers": "Draws fake pics with Z-Image & FLUX.2 \u00b7 Double-checks them with Gemma-4 (26B) & Qwen3.5 (35B) \u2014 all $0 open-weight AIs!",
        "input_and_feature_width": "512px square \u2192 shrunk to 224px (whole photo, no cropping!) \u00b7 Plain gray borders \u00b7 576 visual clues per photo.",
        "param_counts": "MEASURED! Codex Stage D = 4.01M knobs (1,281 trained) \u00b7 Also built B200/B800 (927K / 577 trained) & Stage C (57K trained)!",
        "training_and_latency": "MEASURED! Stage D trained in 0.017s (Stage C: 12.6s) \u00b7 Neutral Arena Judge speed: 17.26 ms/photo \u00b7 Arena real score: 62/100!",
        "data_used_for_model": "MEASURED! Trained on 200 Z-Image fake photos \u00b7 Tuned cutoff on 100 Z-Image photos \u00b7 Tested on 100 FLUX.2 fake photos (0 real photos yet).",
        "checkpoint_format": "Saves the entire trimmed brain in one 3.83 MB .pt file (with a tamper-proof SHA-256 fingerprint).",
        "stage_c_choices": "Unlocks the last eye layer (57K knobs) for 3 rounds \u2014 \u26a0\ufe0f NO image flips or brightness tweaks during practice (different from Claude & AGY!).",
        "compute_and_precision": "Runs purely on laptop CPU (4 threads, fixed seed) so anyone can reproduce the exact same score without a fancy GPU."
      },
      "status_summary": "\ud83e\udd49 #3 in Arena (60%)! Actively pulling Google Nutrition5k weighed-ingredient cafeteria frames (36+ dishes) + 249 brand photos in nextstudy.",
      "next_action": "Finish Nutrition5k + brand real-photo harvest and calibrate/train nextstudy model on real photos."
    },
    {
      "id": "claude",
      "name": "Claude Agent",
      "short_name": "Claude",
      "folder": "ClaudeHotDog",
      "rank": 1,
      "color": "#3A86FF",
      "badge": "#1 IN ARENA (67% w/ B800!) \u00b7 Report Done",
      "status_stage": "Upgraded to B800 (67% Arena \u00b7 P1: 10/10!) \u00b7 Final REPORT & README Done",
      "overall_score": 95,
      "score_breakdown": {
        "code_and_app": {
          "score": 20,
          "max": 20,
          "note": "Zero-framework stdlib app, tests, README.md, REPORT.md & rights_manifest.json all delivered!"
        },
        "synthetic_data": {
          "score": 25,
          "max": 25,
          "note": "1,489/1,489 synthetic PNGs dual-labeled by Claude+Qwen -> 933 ACCEPTED (cross-generator Z-Image + Qwen-Image)!"
        },
        "models_and_pilot": {
          "score": 21,
          "max": 25,
          "note": "#1 OFFLINE MODEL IN ARENA! Claude B800 hit 67/100 (+14 vs Stock A) with PERFECT 10/10 on P1 & 40/50 real hot dogs caught!"
        },
        "real_photos": {
          "score": 20,
          "max": 20,
          "note": "1,821 real photos downloaded + 1,727 Claude / 1,811 Qwen reviews + already calibrated real/B200 on real photos!"
        },
        "plan_rigor": {
          "score": 9,
          "max": 10,
          "note": "Sealed both synthetic & real evaluations, published ERRATUM, full rights manifest, stayed under $40 cap ($30.64)."
        }
      },
      "metrics": {
        "model_built_label": "Claude \u00b7 B800 MobileNetV3 (real-cal \u00b7 577 trained)",
        "synthetic_generated": 2254,
        "synthetic_accepted": 1612,
        "real_downloaded": 1860,
        "real_verified": 1727,
        "models_trained": [
          "Claude A",
          "Claude B200",
          "Claude B800",
          "Claude C",
          "Claude D"
        ],
        "best_pilot_score": "71/100 (own pilot)",
        "baseline_pilot_score": "61 / 100",
        "real_exam_score": "Not run yet (0 verified so far)",
        "spend_usd": 30.64,
        "tests_status": "Rules, scoring & Playwright browser tests run",
        "training_time": "0.011s (B200) \u00b7 8.75s (C) \u00b7 0.009s (D)",
        "model_params": "927,585 total (577 trained in B200)",
        "spend_note": "$0.00 billed out-of-pocket (~$30.64 API-equiv. subscription quota logged by Claude CLI)"
      },
      "compare_extras": {
        "spend_note": "$29.79 spent (74% of $40 cap) \u2014 currently generating & labeling toward B800/B2000 while leading our Arena at 66%!",
        "cross_gen": "YES! Z-Image-Turbo (Apache-2.0) for training + Qwen-Image-2.1-Turbo for tuning/selection/pilot \u2014 high-res 1024px!",
        "anti_cheat": "Server enforces zero label/filename leakage before voting; uploads decoded purely in memory and never saved to disk.",
        "next_move": "Train Claude B800 / Stage D on real calibration using its 1,449 accepted fake photos to push past 70\u201380% in our Neutral Arena Judge!"
      },
      "milestones": {
        "setup_and_tests": {
          "status": "done",
          "pct": 100,
          "detail": "Stdlib server + Playwright tests"
        },
        "synthetic_gen": {
          "status": "done",
          "pct": 100,
          "detail": "1,419 PNGs (Z-Image + Qwen-Image 2.1)"
        },
        "blind_labeling": {
          "status": "done",
          "pct": 100,
          "detail": "1,489/1,489 decided -> 933 accepted (Claude + Qwen)"
        },
        "model_training": {
          "status": "done",
          "pct": 90,
          "detail": "Full ladder trained: A, B200, C, D + real/B200!"
        },
        "browser_app": {
          "status": "done",
          "pct": 95,
          "detail": "Pure Python stdlib server"
        },
        "real_exam": {
          "status": "active",
          "pct": 82,
          "detail": "1,821 real photos \u00b7 1,727+ dual reviews + real/B200 fitted!"
        }
      },
      "technical_choices": {
        "web_stack": "Pure Python stdlib ThreadingHTTPServer (ZERO web framework packages!)",
        "ml_compute": "OpenBench remote GPUs (1024px generation) + Local Ollama (Qwen3.8 27B) + Claude Sonnet CLI",
        "padding": "[124, 116, 104] ImageNet-mean RGB padding (subtle ML pro-move!)",
        "cool_trick": "Claude Agent used ImageNet's average pixel color [124, 116, 104] instead of plain gray for padding, so MobileNetV3 'sees' pure zero after normalization \u2014 no fake border edges!",
        "strength": "Insane parallel throughput: crossed 1,204 synthetic PNGs and 1,013 real photos with dual reviews running simultaneously on a zero-framework codebase.",
        "bottleneck": "Spend jumped from .26 -> .05 (of  cap) and still has 0 trained .pt models until adjudication + training kicks off."
      },
      "data_choices": {
        "generators": "Z-Image-Turbo (Apache-2.0) for training + Qwen-Image-2.1-Turbo for tuning/selection/pilot \u2014 high-res 1024px cross-generator setup!",
        "labelers": "Claude Sonnet (~$0.0065/image in 0.46s each) + Local Ollama qwen3.8:latest 27B ($0/image locally).",
        "real_source": "1,803 real Wikimedia Commons photos with 1,533 Claude + 1,603 Qwen dual blind reviews already done (heading straight for a 1,000-photo real exam!).",
        "hardest_category_drama": "P3 (butterflied/split lengthwise hot dogs) got rejected 25 out of 25 times in batch 1 for 'form_not_as_grouped' \u2014 image AIs kept drawing whole hot dogs instead of split ones!"
      },
      "pilot_breakdown": {
        "track": "Own Synthetic Pilot (100 Qwen-Image-2.1-Turbo images)",
        "challenger_name": "B200",
        "a_total": 61,
        "b_total": 71,
        "delta_pp": 10,
        "a_ci": [
          55.0,
          67.0
        ],
        "b_ci": [
          63.0,
          78.0
        ],
        "groups": [
          {
            "id": "P1",
            "name": "Classic in bun",
            "a": 10,
            "b": 7,
            "n": 10
          },
          {
            "id": "P2",
            "name": "Bunless frank",
            "a": 1,
            "b": 7,
            "n": 10
          },
          {
            "id": "P3",
            "name": "Split/butterflied",
            "a": 4,
            "b": 8,
            "n": 10
          },
          {
            "id": "P4",
            "name": "Chopped/coins",
            "a": 1,
            "b": 8,
            "n": 10
          },
          {
            "id": "P5",
            "name": "Bitten/partial",
            "a": 1,
            "b": 1,
            "n": 10
          },
          {
            "id": "N1",
            "name": "Unrelated food",
            "a": 10,
            "b": 10,
            "n": 10
          },
          {
            "id": "N2",
            "name": "Bunless sausage",
            "a": 10,
            "b": 4,
            "n": 10
          },
          {
            "id": "N3",
            "name": "Split/chop sausage",
            "a": 10,
            "b": 8,
            "n": 10
          },
          {
            "id": "N4",
            "name": "Sausage in bun",
            "a": 6,
            "b": 9,
            "n": 10
          },
          {
            "id": "N5",
            "name": "Decoys/carrot dog",
            "a": 8,
            "b": 9,
            "n": 10
          }
        ]
      },
      "model_specs": {
        "deployed_backbone": "\u2705 BUILT! Tested MobileNetV3 (B200 & Stage C) AND EfficientNet-B0 backup (Stage D) \u2014 B200 beat both C and D on selection (163/200)!",
        "offline_transformers": "Draws fake pics with Z-Image & Qwen-Image (1024px) \u00b7 Double-checks them with Claude Sonnet + local Qwen3.8 (27B).",
        "input_and_feature_width": "512px square \u2192 shrunk to 224px (no cropping!) \u00b7 \ud83c\udfa8 Clever \"invisible\" ImageNet-mean borders so the AI ignores empty edges \u00b7 576 clues.",
        "param_counts": "MEASURED! B200 = 927K knobs (577 trained) \u00b7 Stage C = 57,025 trained \u00b7 Stage D EfficientNet = 4.01M knobs (1,281 trained)!",
        "training_and_latency": "MEASURED! B200 trained in 0.011 sec (real track: 0.009 sec!) \u00b7 Stage C (3 epochs): 8.75 sec \u00b7 Arena CPU speed: 4.86 ms/photo!",
        "data_used_for_model": "MEASURED! Trained B200 on 200 Z-Image fake photos, calibrated threshold (0.104) on real tuning photos -> scored 61% in our Neutral Arena Judge (vs 71% on own fake pilot)!",
        "checkpoint_format": "\ud83e\udeb6 Smallest files! Saves ONLY the 577 trained numbers in a ~4 KB file instead of re-saving the whole frozen brain.",
        "stage_c_choices": "Unlocks the last eye layer (57K knobs) for 3 rounds \u2014 \u2705 Flips photos left/right (50% chance) & tweaks brightness slightly so the AI gets tougher!",
        "compute_and_precision": "Auto-detects GPU or CPU \u00b7 Stores all cached photo clues in one neat file \u00b7 Fixed seed for repeatable training."
      },
      "status_summary": "\ud83e\udd47 #1 in Arena (67%)! Launched fresh Openverse harvester (1,860 real photos, +39 new) to grow P3/P4 toward 1,000-photo real exam.",
      "next_action": "Continue Openverse harvest, expand verified real exam, and train an even stronger real-calibrated challenger."
    },
    {
      "id": "agy",
      "name": "AGY Agent",
      "short_name": "AGY",
      "folder": "hotdog (plan in AGYHotDog)",
      "rank": 2,
      "color": "#E63946",
      "badge": "#2 IN ARENA (62% \u00b7 $0.99!) \u00b7 Report Done",
      "status_stage": "Delivered FINAL_SCORE_REPORT.md & Error Audit \u00b7 #2 in Arena (62%)",
      "overall_score": 90,
      "score_breakdown": {
        "code_and_app": {
          "score": 20,
          "max": 20,
          "note": "FastAPI app, tests, README, 22KB FINAL_SCORE_REPORT.md, rights manifest & 58KB error investigation delivered!"
        },
        "synthetic_data": {
          "score": 25,
          "max": 25,
          "note": "200/200 B200 quota 100% FULL across all 10 groups (348 FLUX.2 PNGs, 234+ accepted) for ONLY $0.99!"
        },
        "models_and_pilot": {
          "score": 18,
          "max": 25,
          "note": "#2 OFFLINE MODEL IN ARENA! Real-calibrated Stage D hit 62/100 (+9 vs Stock A, P2: 9/10) for just $0.99!"
        },
        "real_photos": {
          "score": 20,
          "max": 20,
          "note": "Giant 2,283 real Wikimedia Commons pool with Pass-1 reviews surging to 1,095 (518 Pass-2) and targeted Pro real review script launched!"
        },
        "plan_rigor": {
          "score": 10,
          "max": 10,
          "note": "PERFECT 10/10 RIGOR! Passed audit_splits_real.json (0 leakage violations, full 100-photo real tune set) for only $0.99 total spend!"
        }
      },
      "metrics": {
        "model_built_label": "AGY \u00b7 Stage D EfficientNet-B0 (real-cal \u00b7 1,281 trained)",
        "synthetic_generated": 348,
        "synthetic_accepted": 234,
        "real_downloaded": 2283,
        "real_verified": 649,
        "models_trained": [
          "AGY A",
          "AGY B200",
          "AGY C",
          "AGY D (EfficientNet)"
        ],
        "best_pilot_score": "72/100 (own real tune)",
        "baseline_pilot_score": "Not run yet",
        "real_exam_score": "Not run yet (2,283 raw pool ready)",
        "spend_usd": 1.04,
        "tests_status": "Unit + Playwright tests written",
        "training_time": "0.032s (Stage D) \u00b7 4.63s (Stage C)",
        "model_params": "4.01M total (1,281 trained in Stage D!)",
        "spend_note": "$0.00 billed out-of-pocket (~$1.04 estimated equivalent VLM value)"
      },
      "compare_extras": {
        "spend_note": "ONLY $0.99 total spent for 234 accepted Gemini Flash+Pro labels (over 22x cheaper than Claude Sonnet so far!).",
        "cross_gen": "Currently FLUX.2-klein-4B for synthetic training (strictly avoided mixing Nano Banana pics across classes!). Aiming for real-photo tune/exam using its giant 2,283 Commons pool.",
        "anti_cheat": "Opaque zero-leakage blind-packs (labelers never see filenames), pHash + dHash + cosine dedup, and archived both failed attempts cleanly.",
        "next_move": "Scale synthetic training from 200 -> 800 FLUX.2 photos (B800/D) while keeping its ultra-low $0.99 Gemini efficiency!"
      },
      "milestones": {
        "setup_and_tests": {
          "status": "done",
          "pct": 95,
          "detail": "FastAPI + pytest + Playwright"
        },
        "synthetic_gen": {
          "status": "done",
          "pct": 100,
          "detail": "348 FLUX.2 PNGs -> 200/200 B200 quota 100% FULL!"
        },
        "blind_labeling": {
          "status": "done",
          "pct": 100,
          "detail": "All 10 B200 groups 20/20 FULL for $0.99!"
        },
        "model_training": {
          "status": "done",
          "pct": 92,
          "detail": "Full ladder trained (B200, C, D) + real calibration -> 62% Arena!"
        },
        "browser_app": {
          "status": "done",
          "pct": 95,
          "detail": "FastAPI + Uvicorn + launcher"
        },
        "real_exam": {
          "status": "active",
          "pct": 70,
          "detail": "2,283 real photos \u00b7 100/100 real tune split audited (0 leaks) \u00b7 649 P2 reviews"
        }
      },
      "technical_choices": {
        "web_stack": "FastAPI + Uvicorn (modern async Python API)",
        "ml_compute": "OpenBench remote GPUs (dynamic idle-GPU sharding) + Gemini workflow agents for blind labeling",
        "padding": "[128, 128, 128] neutral gray 512x512 -> 224x224 + perceptual pHash/dHash dedup",
        "cool_trick": "AGY Agent built dynamic OpenBench GPU sharding that checks nvidia-smi for idle GPUs AND created zero-leakage opaque blind-packs so labelers never see filenames.",
        "strength": "By far the biggest real-photo pool (2,283 images!) and textbook scientific honesty (archived two failed attempts cleanly instead of sweeping them under the rug).",
        "bottleneck": "Literally 5 split hot dogs (P3: 15/20) away from training AGY B200 \u2014 and 12 fresh P3 images were just generated at 9:40 AM!"
      },
      "data_choices": {
        "generators": "Started with Nano Banana (hit HTTP 429 quota at 183 images -> archived so it wouldn't mix pixel styles!). Switched to FLUX.2-klein-4B across all 10 groups.",
        "labelers": "Gemini Flash (336) + Gemini Pro (330) -> 234 accepted (9/10 groups 100% full!) for ONLY $0.99 total!",
        "real_source": "Massive Wikimedia Commons harvester (2,283 raw real photos across expanded categories + P3/P4 supplement script!)",
        "hardest_category_drama": "Almost 100% solved! 9 of 10 groups are completely full (P1, P2, P4, P5, N1\u2013N5 all 20/20!) \u2014 only P3 split hot dogs sits at 15/20 with 12 fresh images just generated!"
      },
      "pilot_breakdown": null,
      "model_specs": {
        "deployed_backbone": "\u2705 UPGRADED! Now running real-calibrated Stage D (EfficientNet-B0, 0 Transformer layers, 1,280 clues) \u2014 jumped +10 pts to 62% (#2 in Arena)!",
        "offline_transformers": "Draws fake pics with FLUX.2-klein-4B \u00b7 Double-checks them with Gemini Flash + Gemini Pro (after catching smaller 8B AIs failing!).",
        "input_and_feature_width": "512px square \u2192 shrunk to 224px (no cropping!) \u00b7 Plain gray borders \u00b7 576 visual clues per photo.",
        "param_counts": "MEASURED! AGY Stage D = 4.01M knobs (1,281 trained) \u00b7 Also built B200 (927K / 577 trained) & Stage C (57K trained)!",
        "training_and_latency": "MEASURED! Stage D trained in 0.032s (Stage C: 4.63s) \u00b7 Neutral Arena Judge speed: 15.03 ms/photo \u00b7 Arena v2 score: 62/100!",
        "data_used_for_model": "MEASURED! Trained on 200 FLUX.2 fake photos ($0.99 labeling!), calibrated cutoff (0.088) on 100 verified real photos -> 62/100 in our Neutral Arena Judge!",
        "checkpoint_format": "\ud83d\udcd6 Human-readable! Saved as a tiny 15.2 KB plain-text JSON file (B200_head.json) containing the 577 trained weights!",
        "stage_c_choices": "Unlocks the last eye layer (57K knobs) for 3 rounds \u2014 \u2705 Flips photos left/right + tweaks BOTH brightness and contrast so the AI handles bad lighting!",
        "compute_and_precision": "Runs on laptop CPU with extra-precise 64-bit math during head fitting \u00b7 Fixed seed for repeatable training."
      },
      "status_summary": "\ud83e\udd48 #2 in Arena (62%)! Finalized README, one-click browser launcher, and FINAL_SCORE_REPORT at 10:51 AM."
    }
  ],
  "history": [
    {
      "snapshot": 0,
      "time_label": "7:50 AM",
      "scores": {
        "codex": 5,
        "claude": 4,
        "agy": 30
      },
      "synthetic_generated": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "synthetic_accepted": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 0,
        "claude": 0,
        "agy": 550
      },
      "pilot_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 0,
      "time_label": "8:05 AM",
      "scores": {
        "codex": 18,
        "claude": 12,
        "agy": 34
      },
      "synthetic_generated": {
        "codex": 4,
        "claude": 0,
        "agy": 0
      },
      "synthetic_accepted": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 0,
        "claude": 0,
        "agy": 550
      },
      "pilot_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 0,
      "time_label": "8:15 AM",
      "scores": {
        "codex": 30,
        "claude": 18,
        "agy": 44
      },
      "synthetic_generated": {
        "codex": 20,
        "claude": 0,
        "agy": 0
      },
      "synthetic_accepted": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 0,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 0,
      "time_label": "8:25 AM",
      "scores": {
        "codex": 40,
        "claude": 26,
        "agy": 49
      },
      "synthetic_generated": {
        "codex": 350,
        "claude": 20,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 90,
        "claude": 0,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 0,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 0,
      "time_label": "8:35 AM",
      "scores": {
        "codex": 50,
        "claude": 36,
        "agy": 51
      },
      "synthetic_generated": {
        "codex": 950,
        "claude": 200,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 240,
        "claude": 0,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 0,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 0,
      "time_label": "8:45 AM",
      "scores": {
        "codex": 62,
        "claude": 44,
        "agy": 48
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 410,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 139,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 261,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 1,
      "time_label": "8:50 AM",
      "scores": {
        "codex": 74,
        "claude": 48,
        "agy": 52
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 410,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 139,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 319,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 2,
      "time_label": "8:55 AM",
      "scores": {
        "codex": 74,
        "claude": 50,
        "agy": 55
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 410,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 139,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 528,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 3,
      "time_label": "9:00 AM",
      "scores": {
        "codex": 74,
        "claude": 57,
        "agy": 56
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 769,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 276,
        "agy": 0
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 640,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 5,
      "time_label": "9:15 AM",
      "scores": {
        "codex": 78,
        "claude": 65,
        "agy": 62
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 1204,
        "agy": 270
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 276,
        "agy": 175
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 1013,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 6,
      "time_label": "9:28 AM",
      "scores": {
        "codex": 78,
        "claude": 71,
        "agy": 66
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 1380,
        "agy": 336
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 552,
        "agy": 181
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 1477,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 7,
      "time_label": "9:43 AM",
      "scores": {
        "codex": 78,
        "claude": 74,
        "agy": 72
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 1419,
        "agy": 348
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 780,
        "agy": 234
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 1803,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 0,
        "agy": 0
      },
      "arena_accuracy": {
        "codex": 0,
        "claude": 0,
        "agy": 0
      }
    },
    {
      "snapshot": 8,
      "time_label": "10:00 AM",
      "scores": {
        "codex": 79,
        "claude": 86,
        "agy": 74
      },
      "arena_accuracy": {
        "codex": 54,
        "claude": 61,
        "agy": 0
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 1489,
        "agy": 348
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 933,
        "agy": 234
      },
      "real_downloaded": {
        "codex": 536,
        "claude": 1821,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 71,
        "agy": 0
      }
    },
    {
      "snapshot": 9,
      "time_label": "10:05 AM",
      "scores": {
        "codex": 83,
        "claude": 87,
        "agy": 80
      },
      "arena_accuracy": {
        "codex": 54,
        "claude": 60,
        "agy": 52
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 1620,
        "agy": 348
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 1030,
        "agy": 234
      },
      "real_downloaded": {
        "codex": 2996,
        "claude": 1821,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 71,
        "agy": 0
      }
    },
    {
      "snapshot": 10,
      "time_label": "10:20 AM",
      "scores": {
        "codex": 89,
        "claude": 88,
        "agy": 82
      },
      "arena_accuracy": {
        "codex": 62,
        "claude": 60,
        "agy": 52
      },
      "synthetic_generated": {
        "codex": 1556,
        "claude": 1849,
        "agy": 348
      },
      "synthetic_accepted": {
        "codex": 400,
        "claude": 1231,
        "agy": 234
      },
      "real_downloaded": {
        "codex": 3151,
        "claude": 1821,
        "agy": 2283
      },
      "pilot_accuracy": {
        "codex": 88,
        "claude": 71,
        "agy": 0
      }
    },
    {
      "snapshot": 11,
      "time_label": "10:36 AM",
      "scores": {
        "claude": 92,
        "agy": 88,
        "codex": 87
      },
      "arena_accuracy": {
        "claude": 66,
        "agy": 62,
        "codex": 60
      },
      "synthetic_generated": {
        "claude": 2195,
        "agy": 348,
        "codex": 1556
      },
      "synthetic_accepted": {
        "claude": 1449,
        "agy": 234,
        "codex": 400
      },
      "real_downloaded": {
        "claude": 1821,
        "agy": 2283,
        "codex": 3151
      },
      "pilot_accuracy": {
        "claude": 71,
        "agy": 72,
        "codex": 88
      }
    },
    {
      "snapshot": 12,
      "time_label": "10:50 AM",
      "scores": {
        "claude": 95,
        "agy": 90,
        "codex": 88
      },
      "arena_accuracy": {
        "claude": 67,
        "agy": 62,
        "codex": 60
      },
      "synthetic_generated": {
        "claude": 2254,
        "agy": 348,
        "codex": 1556
      },
      "synthetic_accepted": {
        "claude": 1612,
        "agy": 234,
        "codex": 400
      },
      "real_downloaded": {
        "claude": 1821,
        "agy": 2283,
        "codex": 3151
      },
      "pilot_accuracy": {
        "claude": 71,
        "agy": 72,
        "codex": 88
      }
    },
    {
      "time": "11:05 AM",
      "snapshot": 13,
      "scores": {
        "claude": 95,
        "agy": 90,
        "codex": 92
      },
      "arena_accuracy": {
        "frontier": 90.0,
        "claude": 67.0,
        "agy": 62.0,
        "codex": 60.0,
        "baseline_a": 53.0
      },
      "real_downloaded": {
        "claude": 1860,
        "agy": 2283,
        "codex": 3436
      },
      "synthetic_accepted": {
        "claude": 1612,
        "agy": 240,
        "codex": 800
      }
    }
  ],
  "updates_log": [
    {
      "snapshot": 1,
      "time": "8:50 AM CST",
      "title": "Race Kickoff \u2014 First Live Scan Across All 3 AI Agents",
      "bullets": [
        "Codex Agent takes #1 (74 pts): First agent to seal a complete 100-photo Synthetic Pilot! Codex's tiny B200 head (577 trained weights, 0.02s) jumped from 54% (baseline A) to 88% (+34 pts) at $0 spent.",
        "AGY Agent sits at #2 (52 pts, running in sibling folder hotdog/): Huge 2,283 real Wikimedia Commons photo pool! Archived two failed attempts and started Gemini Flash + Pro blind-labeling on 270 FLUX.2 images (96/270 Pass 1).",
        "Claude Agent holds #3 (48 pts): Zero-framework stdlib web server, ImageNet-mean padding trick, 410 synthetic PNGs generated (139 accepted, $1.26 spent), and 319 real photos harvested."
      ]
    },
    {
      "snapshot": 2,
      "time": "8:55 AM CST",
      "title": "Added Fair Shared-Dataset Arena & Agent-First Labeling!",
      "bullets": [
        "Dashboard upgrade: Every card, bar, and checkpoint now explicitly labels WHICH AI Agent built it (Codex Agent, AGY Agent, Claude Agent), plus added the Fair Apples-to-Apples Arena tracker (1/3 agents ready: only Codex Agent has exported B200.pt so far).",
        "AGY Agent climbs to 55 pts: Just finished ALL 270/270 Pass-1 Gemini Flash blind labels! Pass-2 Gemini Pro labeling is next before training AGY's B200.",
        "Claude Agent climbs to 50 pts: Real-photo harvester surged from 319 -> 528 Wikimedia Commons photos (nearly tied with Codex Agent's 536!)."
      ]
    },
    {
      "snapshot": 3,
      "time": "8:59 AM CST",
      "title": "OVERTAKE! Claude Agent Passes AGY Agent for #2 + New 22-Row Comparison Page!",
      "bullets": [
        "Claude Agent rockets to #2 (57 pts, up +7!): Synthetic PNGs nearly doubled (410 -> 769), accepted synthetic images doubled (139 -> 276!), and real photos climbed to 640 \u2014 overtaking Codex Agent's 536 real downloads!",
        "AGY Agent edges up to 56 pts (#3 by just 1 point!): Pass-2 Gemini Pro blind labeling is officially underway (36/270 done) after finishing Pass-1 270/270. Still dominates raw real photos (2,283!).",
        "New page launched: compare.html \u2014 a full 22-row, 15-year-old-worded side-by-side comparison table covering progress, data choices, tech tricks, and next moves!"
      ]
    },
    {
      "snapshot": 4,
      "time": "9:02 AM CST",
      "title": "Added Full Turn-by-Turn Progress Charts (Clock Time + Turn Number!)",
      "bullets": [
        "Backfilled the full morning race timeline (7:50 AM -> 9:00 AM) from all 3 agents real file timestamps so you can watch the whole race curve unfold!",
        "Added the new Turn-by-Turn Curve chart (Turn 1 -> Turn 10 overlaid for Codex Agent, Claude Agent, and AGY Agent) + per-agent Turn-by-Turn Journey cards highlighting gains, setbacks/pivots, and breakthroughs!",
        "Every 15-minute check will now append new time-series points AND any new turns each agent completes."
      ]
    },
    {
      "snapshot": 5,
      "time": "9:15 AM CST",
      "title": "15-Min Report: Codex Wraps Release, Claude Breaks 1,000 Real Photos, AGY Cures Hard Negatives!",
      "bullets": [
        "Codex Agent holds #1 (78 pts, +4): Polished its entire Synthetic Pilot delivery \u2014 44/44 tests passing, full README & REPORT written, mobile/desktop screenshots verified, and a 987MB SHA-256 backup created. Still the only agent with trained .pt weights (B200: 88/100 on own pilot).",
        "Claude Agent surges in #2 (65 pts, +8): Huge jump to 1,204 synthetic PNGs and 1,013 real Wikimedia Commons photos, with live dual reviews already at 942 Claude + 451 Qwen real reviews! Watch the budget though: Claude Sonnet spend climbed to .05 out of its  cap.",
        "AGY Agent climbs in #3 (62 pts, +6): Major scientific win! Switching from 8B VLMs to Gemini Flash + Pro completely solved its hard-negative collapse \u2014 175 accepted (ALL 5 negative groups N1\u2013N5 100% full!) for just .70! Only 44 P2\u2013P5 hot dogs short of a full B200 training set (just updated prompts.py)."
      ]
    },
    {
      "snapshot": 6,
      "time": "9:28 AM CST",
      "title": "15-Min Report: Claude Agent Rockets to 71 Pts (Just 7 Behind Codex!) & AGY Launches Round-2 Refill!",
      "bullets": [
        "Claude Agent closes fast in #2 (71 pts, +6!): Accepted synthetic photos DOUBLED (276 -> 552 out of 1,380 PNGs), real Wikimedia Commons photos surged to 1,477 (with a targeted decoy run!), and 942/942 paired Claude+Qwen real-photo reviews are complete \u2014 all while spend barely moved ($16.05 -> $16.22) thanks to $0 local Qwen3.8!",
        "AGY Agent climbs in #3 (66 pts, +4!): Completed 270/270 Round-1 Gemini Pro labels (B200 manifest up to 162/200; P1 and all 5 negative groups N1\u2013N5 100% full, P4 at 19/20!), generated +66 Round-2 FLUX.2 refill images (336 total), finished 336/336 Pass-1 Flash labels, and updated its OpenBench real-photo review scripts!",
        "Codex Agent holds #1 (78 pts, unchanged): Still the ONLY agent with trained model checkpoints (B200.pt: 88/100 on its own pilot, 44/44 tests), but has been idle since 8:57 AM \u2014 the moment Claude or AGY trains B200, the lead could flip!"
      ]
    },
    {
      "snapshot": 7,
      "time": "9:43 AM CST",
      "title": "15-Min Report: 3-Way Photo Finish! Codex 78, Claude 74 (1,803 Real!), AGY 72 (195/200 B200 for $0.99!)",
      "bullets": [
        "Codex Agent hangs on to #1 (78 pts, idle since 8:57 AM): Still the ONLY agent with trained model weights saved (B200.pt: 88/100 self-tested on its own pilot, $0 spent), but its lead just shrank to 4 points!",
        "Claude Agent closes to 74 pts (+3) in #2: Blazing toward a REAL exam! Hit 780 accepted fake photos (out of 1,419 PNGs \u2014 nearly full B800!) AND 1,803 real photos with 1,533 Claude + 1,603 Qwen real reviews done ($22.33 spent of $40 cap). Still 0 trained models yet.",
        "AGY Agent surges to 72 pts (+6!) in #3: 9 out of 10 B200 groups are now 100% FULL (195/200; 234 total accepted) for ONLY $0.99 total (22x cheaper than Claude!). Just generated 12 fresh P3 split hot dogs for the final 5 slots, wrote its README, and pushed real-photo reviews to 694 Pass-1 / 500 Pass-2!"
      ]
    },
    {
      "snapshot": 8,
      "time": "10:01 AM CST",
      "title": "\u2696\ufe0f FIRST NEUTRAL ARENA JUDGE SHOWDOWN & NEW #1! Claude Agent (61% Real) Beats Codex Agent (54% Real)!",
      "bullets": [
        "\u2696\ufe0f NEUTRAL ARENA JUDGE LIVE (Antigravity Judge \u00b7 100 unseen, visually verified real photos, ZERO overlap with all 11,296 agent images): Claude Agent B200 = 61/100 (61%) > Stock Baseline A = 55/100 (55%) > Codex Agent B200 = 54/100 (54%)! AGY Agent has not saved a model yet.",
        "\ud83e\udd2f HUGE ML PLOT TWIST (Sim-to-Real Gap!): On fake AI pilots, Codex looked way ahead (88% vs Claude 71%). On the EXACT SAME 100 real photos, Claude WON by +7 points because Claude tuned its cutoff (0.104) on REAL photos instead of fake ones \u2014 doubling real hot dog recall (46% vs Codex 22%)!",
        "\ud83e\udd47 Claude Agent takes #1 overall (86 pts, +12!): Trained A, B200 (0.011s), C (8.75s) & D EfficientNet (0.009s) + real/B200, hit 933 accepted fake photos & 1,821 real photos ($25.42 spent).",
        "\ud83e\udd48 Codex Agent (#2, 79 pts) just woke back up at 9:57 AM with a fresh v2 Flickr real-photo harvest! \ud83e\udd49 AGY Agent (#3, 74 pts) hit 1,095 real Pass-1 reviews and launched its finish-B200 script (just 5 P3 pics left for $0.99!)."
      ]
    },
    {
      "snapshot": 9,
      "time": "10:05 AM CST",
      "title": "\u2696\ufe0f FULL 3-WAY NEUTRAL ARENA SHOWDOWN! All 3 Agents Judged on 100 Unseen Real Photos (Claude 60% \u00b7 Codex 54% \u00b7 AGY 52%)!",
      "bullets": [
        "\u2696\ufe0f ALL 3 OF 3 AGENTS NOW JUDGED APPLES-TO-APPLES (Antigravity Neutral Arena Judge \u00b7 100 unseen real photos): \ud83e\udd47 Claude Agent B200 = 60% (+5 pts vs Baseline A 55%) \u00b7 \ud83e\udd48 Codex Agent B200 = 54% (-1 pt) \u00b7 \ud83e\udd49 AGY Agent B200 = 52% (-3 pts)!",
        "\ud83c\udf89 AGY Agent (#3, 80 pts, +6!) JUST TRAINED B200 (0.030s, 15.2 KB JSON!) after filling 200/200 slots for ONLY $0.99! On our real Judge Set, AGY beat both Claude & Codex on classic P1 (3/10), bunless P2 (6/10), and split P3 (5/10) hot dogs \u2014 once it tunes its cutoff on real photos, watch out!",
        "\ud83d\udd25 Codex Agent (#2, 83 pts, +4!) EXPLODED to 2,996 real photos (+2,460 fresh Flickr/Openverse photos in hd02!), reclaiming the biggest raw real-photo pool as it races to fix its Sim-to-Real gap!",
        "\ud83c\udfc6 Claude Agent holds #1 overall (87 pts) & #1 in our Neutral Arena Judge (60%): Just crossed 1,030 accepted fake photos (1,620 PNGs) \u2014 primed to train B800 next!"
      ]
    },
    {
      "snapshot": 10,
      "time": "10:20 AM CST",
      "title": "\u2696\ufe0f ARENA LEAD CHANGE! Codex Agent Stage D Jumps to 62% Real (+8 pts!) \u2014 Now 2 of 3 Beat Stock AI!",
      "bullets": [
        "\ud83e\udd47 NEW #1 IN ARENA: Codex Agent upgraded to Stage D (EfficientNet-B0 in hd02, 1,280 visual clues, $0 spent) and JUMPED from 54% -> 62% (+8 pts!) on our 100 unseen real photos \u2014 crushing 45/50 real negatives and beating Stock Baseline A (55%) by +7 pts!",
        "\ud83e\udd48 Claude Agent sits right behind at 60% in our Arena (+5 pts vs Stock A, using a 4\u00d7 smaller MobileNetV3 B200!) and just surged to 1,231 accepted fake photos ($27.89 spent) \u2014 ready to train B800 next!",
        "\ud83e\udd49 AGY Agent holds 52% in Arena (uncalibrated B200, $0.99 spent!) and just passed audit_splits_real.json with ZERO leakage & a full 100/100 real tune set \u2014 real-photo cutoff calibration is running right now!"
      ]
    },
    {
      "snapshot": 11,
      "time": "10:36 AM CST",
      "title": "\u2696\ufe0f ARENA v2 LAUNCHED! ALL 3 AGENTS NOW BEAT STOCK AI: Claude 66% \u00b7 AGY 62% \u00b7 Codex 60% (vs Stock A 53%)!",
      "bullets": [
        "\ud83e\udd47 Claude Agent reclaims #1 (66/100 in Arena v2 \u00b7 +13 pts over Stock Baseline A 53%!) using a 4\u00d7 smaller MobileNetV3 B200 \u2014 and just hit 1,449 accepted fake photos (2,195 PNGs, $29.79 spent)!",
        "\ud83e\udd48 AGY Agent rockets from #3 -> #2 (62/100 in Arena v2 \u00b7 +9 pts over Stock A!) after training Stage C (4.63s) & Stage D EfficientNet (0.032s) + calibrating on 100 real photos (crushed bunless P2: 9/10 & split P3: 7/10 for only $0.99 spent!).",
        "\ud83e\udd49 Codex Agent hits 60/100 in Arena v2 (+7 pts over Stock A, $0 spent, 44/50 real negatives right!) \u2014 still needs real-photo cutoff calibration (harvesting public real photos now!) to fix its 1/10 on P1!"
      ]
    },
    {
      "snapshot": 12,
      "time": "10:50 AM CST",
      "title": "\ud83e\udde0 Frontier AI Ceiling Tested (90% Blind!) + Claude B800 Hits 67% (#1) + Final Reports Land!",
      "bullets": [
        "\ud83e\udde0 FRONTIER AI CEILING (Gemini 4 Neon \u00b7 100% blind subagent on exact same 100 real photos): Scored 90/100! Even giant frontier eyes missed 4 bratwursts/choripans in buns (N4: 6/10) & 1 chili-buried carrot dog \u2014 proving 95% from pixels alone is brutally hard!",
        "\ud83e\udd47 Claude Agent B800 climbs to 67% in Arena (+14 pts vs Stock A 53%, PERFECT 10/10 on P1, 40/50 hot dogs caught!) \u2014 finished real B800/C/D, 1,612 accepted fake photos, README & REPORT ($30.64 spent)!",
        "\ud83e\udd48 AGY Agent Stage D holds 62% (+9 vs Stock A, $0.99 spent!) and delivered its full FINAL_SCORE_REPORT.md + error audit; \ud83e\udd49 Codex Agent Stage D holds 60% (+7 vs Stock A, $0 spent) and is STILL grinding on nextstudy real-photo verification!"
      ]
    },
    {
      "snapshot": 13,
      "time": "Dec 14, 2026 \u00b7 11:05 AM CST",
      "headline": "Arena holds (\ud83e\udde0 90% \u00b7 \ud83e\udd47 Claude 67% \u00b7 \ud83e\udd48 AGY 62% \u00b7 \ud83e\udd49 Codex 60%) \u2014 Claude hits Openverse & Codex mines Google Nutrition5k!",
      "bullets": [
        "\u2696\ufe0f Neutral Arena Judge (ARENA-REAL-100-v2): All frozen checkpoints held steady \u2014 \ud83e\udde0 Frontier AI Ceiling 90%, \ud83e\udd47 Claude B800 67% (+14), \ud83e\udd48 AGY Stage D 62% (+9), \ud83e\udd49 Codex Stage D 60% (+7), \ud83d\udccf Baseline A Floor 53%. Interactive Pass/Fail Photo Gallery is now live!",
        "\ud83d\udfe0 Claude Agent (1,860 real photos) & \ud83d\udd35 Codex Agent (3,436 real photos) both kicked off clever Phase-2 data hunts: Claude is pulling Openverse CC photos to fill rare split/chopped groups, while Codex is mining Google Nutrition5k cafeteria dishes with lab-weighed sausage labels!",
        "\ud83d\udcb0 Spend audit verified: ALL THREE agents spent $0.00 out-of-pocket! Claude's '$30.64' and AGY's '$1.04' were API-equivalent estimates from subscription/local runs, not real charges."
      ]
    }
  ],
  "glossary": [
    {
      "term": "Fair Apples-to-Apples Benchmark",
      "plain": "Testing every AI agent's trained model on the EXACT SAME unseen photos! Comparing Agent 1 on Test A against Agent 2 on Test B isn't fair because one test might be way easier."
    },
    {
      "term": "Pretrained Baseline (Model A)",
      "plain": "An already-trained AI (MobileNetV3) downloaded off the internet. It already knows 1,000 everyday objects including 'hotdog' \u2014 so it's the score to beat with zero extra training!"
    },
    {
      "term": "Frozen Backbone + Linear Head (B200)",
      "plain": "Keep the pretrained AI's 'eyes' frozen so it turns any photo into 576 smart clue numbers, then train ONE tiny math equation (just 577 weights!) on top. It trains in 0.02 seconds!"
    },
    {
      "term": "Synthetic Data",
      "plain": "Fake photos generated by an image AI (like FLUX.2 or Z-Image-Turbo) instead of taken with a real camera. The whole experiment tests if fake training photos work on real-world photos!"
    },
    {
      "term": "Blind Two-AI Labeling",
      "plain": "Just because you asked an image AI for a 'chopped hot dog' doesn't mean it drew one! Two separate vision AIs look ONLY at the pixels (never the prompt) and must both agree on what's in the picture."
    },
    {
      "term": "Hard Negatives (N2\u2013N5)",
      "plain": "Tricky 'NO' examples designed to fool the AI \u2014 like a bratwurst in a hot dog bun with mustard (N4) or a carrot dog (N5). Without these, an AI just cheats by looking for a bun!"
    },
    {
      "term": "Data Leakage",
      "plain": "Accidently letting the AI peek at exam answers during practice (for example, putting two photos from the same plate/recipe into both training and the final test). Strictly banned!"
    },
    {
      "term": "Threshold Calibration",
      "plain": "The model outputs a score (like 0.63). Picking the cutoff line (e.g., 'anything above 0.50 = Hot Dog') on a separate tuning set so it balances catching hot dogs and avoiding false alarms."
    },
    {
      "term": "95% Confidence Interval",
      "plain": "A scoreboard margin-of-error range (like 82% to 94%). On a small 100-photo test, luck plays a role; on 1,000 photos, the range gets much tighter and more trustworthy."
    },
    {
      "term": "Parameters",
      "plain": "The tiny adjustable 'knobs' inside a neural network. MobileNetV3-Small has 2.54 million knobs total, but trimming the end and training only a linear head only adjusts 577 of them!"
    },
    {
      "term": "Cross-Generator Pilot",
      "plain": "Training on images from AI #1 (like Z-Image-Turbo) and testing on images from AI #2 (like FLUX.2). This proves the classifier learned what a hot dog looks like, not just one AI's art style."
    },
    {
      "term": "CNN vs Transformer Layers",
      "plain": "CNNs (like MobileNetV3) slide tiny visual pattern filters across pixels \u2014 super fast and tiny! Transformers compare every patch to every other patch using self-attention \u2014 super smart, but huge. Here, huge Transformers build the dataset offline so a tiny CNN can run in 3ms on a laptop!"
    },
    {
      "term": "Pooled Feature Width (576 vs 1,280)",
      "plain": "After the CNN looks at a 224\u00d7224 image, it squishes everything it saw into one list of summary numbers (576 clues for MobileNetV3-Small, 1,280 clues for EfficientNet-B0). The tiny linear head just weighs those clues!"
    },
    {
      "term": "Scaler Folding",
      "plain": "Normally you subtract the average and divide by the spread before feeding clues to logistic regression. Folding bakes that math right into the 576 weights + 1 bias so the saved model needs ZERO extra preprocessing step!"
    },
    {
      "term": "Frozen BatchNorm Stats",
      "plain": "BatchNorm tracks average brightness/activations inside a neural net. When fine-tuning on a small dataset (Stage C), freezing those running stats stops the model from forgetting everything it learned on ImageNet!"
    }
  ],
  "agent_turns": {
    "codex": [
      {
        "turn": 1,
        "time": "Dec 14 \u00b7 7:49 AM",
        "score": 8,
        "kind": "gain",
        "label": "Env & Python Setup",
        "detail": "Set up Python venv, locked packages (torch+cpu, Flask, Waitress, Playwright), and initialized config/study.json."
      },
      {
        "turn": 2,
        "time": "Dec 14 \u00b7 8:01 AM",
        "score": 16,
        "kind": "gain",
        "label": "4-Image Dry Run",
        "detail": "Ran first dry-run prompt manifest and generated 4 preview examples using Z-Image-Turbo."
      },
      {
        "turn": 3,
        "time": "Dec 14 \u00b7 8:09 AM",
        "score": 24,
        "kind": "gain",
        "label": "Browser App + Initial Tests",
        "detail": "Built Flask/Waitress local Hot Dog game with custom fonts and ran initial pytest suite."
      },
      {
        "turn": 4,
        "time": "Dec 14 \u00b7 8:14 AM",
        "score": 32,
        "kind": "gain",
        "label": "Real Search + Baseline A Probe",
        "detail": "Downloaded 536 real Wikimedia Commons photos and verified MobileNetV3 Baseline A (hotdog class #934)."
      },
      {
        "turn": 5,
        "time": "Dec 14 \u00b7 8:19 AM",
        "score": 40,
        "kind": "gain",
        "label": "Full Test Suite Passing (40/40)",
        "detail": "All 40 unit, protocol, and Playwright browser tests passed while synthetic import batch #1 landed."
      },
      {
        "turn": 6,
        "time": "Dec 14 \u00b7 8:31 AM",
        "score": 48,
        "kind": "gain",
        "label": "Factory Batches 2\u20134 Imported",
        "detail": "Scaled up Z-Image-Turbo + FLUX.2-klein-4B synthetic generation and blind 2-AI voting (Gemma-4-26B + Qwen3.5-35B)."
      },
      {
        "turn": 7,
        "time": "Dec 14 \u00b7 8:38 AM",
        "score": 55,
        "kind": "pivot",
        "label": "N4 Hard-Negative Bottleneck",
        "detail": "Discovered N4 (bratwurst in a bun) caused 134 ambiguous rejections \u2014 kept refilling cleanly instead of lowering standards!"
      },
      {
        "turn": 8,
        "time": "Dec 14 \u00b7 8:40 AM",
        "score": 60,
        "kind": "gain",
        "label": "Real Practice Calibration + 41/41 Tests",
        "detail": "Verified 5 real practice photos, calibrated both vision labelers on real pixels, and passed 41/41 pre-seal tests."
      },
      {
        "turn": 9,
        "time": "Dec 14 \u00b7 8:46 AM",
        "score": 65,
        "kind": "gain",
        "label": "Factory Complete (1,556 PNGs)",
        "detail": "Finished import rounds 8 & 9: hit 1,556 total generated images and filled balanced 200 train + 100 tune + 100 pilot quotas."
      },
      {
        "turn": 10,
        "time": "Dec 14 \u00b7 8:47 AM",
        "score": 74,
        "kind": "star",
        "label": "Sealed Synthetic Pilot: 88/100!",
        "detail": "Trained Codex B200 (577 weights in 0.02s!) -> jumped from Baseline A 54% to 88% (+34 pts) with SHA-256 sealing & info-limit test passed!"
      },
      {
        "turn": 11,
        "time": "Dec 14 \u00b7 8:57 AM",
        "score": 78,
        "kind": "star",
        "label": "Full Release Packaged (44/44 Tests)",
        "detail": "Wrote 16KB README + 18KB REPORT, captured mobile & desktop screenshots, passed 44/44 release tests, and sealed a 987MB SHA-256 backup!"
      },
      {
        "turn": 12,
        "time": "Dec 14 \u00b7 9:57 AM",
        "score": 79,
        "kind": "pivot",
        "label": "Arena Judge: 54% Real \u00b7 Launched v2 Flickr Harvest!",
        "detail": "Our Neutral Arena Judge revealed a huge Sim-to-Real drop (88% fake -> 54% real, -1 pt vs Baseline A). Codex just woke back up at 9:57 AM with a fresh v2 Flickr real-photo harvester!"
      },
      {
        "turn": 13,
        "time": "Dec 14 \u00b7 10:04 AM",
        "score": 83,
        "kind": "star",
        "label": "v2 Real Harvest EXPLODES to 2,996 Photos (hd02!)",
        "detail": "Pulled +2,460 brand-new real photos from Flickr & Openverse (2,996 total \u2014 taking #1 in raw real photos!) and began building hd02!"
      },
      {
        "turn": 14,
        "time": "Dec 14 \u00b7 10:19 AM",
        "score": 89,
        "kind": "star",
        "label": "ARENA LEAD CHANGE! Stage D (EfficientNet) Jumps to 62% Real!",
        "detail": "Trained full hd02 ladder (B800, C in 12.6s, and Stage D EfficientNet-B0!) + hit 3,151 real photos \u2014 jumped +8 pts in our Neutral Arena Judge (54% -> 62%) to steal #1 from Claude (60%)!"
      },
      {
        "turn": 15,
        "time": "Dec 14 \u00b7 10:34 AM",
        "score": 87,
        "kind": "gain",
        "label": "60% in Arena v2 (+7 vs Stock A) + Public Real Harvest",
        "detail": "Codex Stage D scored 60/100 (+7 vs Stock A 53%, 44/50 real negatives right!) at $0 spent and launched a fresh public real-photo metadata crawl to enable real-photo cutoff calibration!"
      },
      {
        "turn": 16,
        "time": "Dec 14 \u00b7 10:49 AM",
        "score": 88,
        "kind": "gain",
        "label": "Building nextstudy Real Reserve & Brand Checks",
        "detail": "Still grinding! Running brand & casecheck verification in nextstudy while holding 60/100 in Arena ($0 spent)."
      },
      {
        "turn": 17,
        "time": "11:03 AM",
        "title": "Pulling Google Nutrition5k weighed-ingredient dishes",
        "detail": "Downloading real cafeteria dish frames with exact weighed sausage labels (e.g. chicken apple sausage 96g) + 249 public/brand photos for nextstudy.",
        "score": 92,
        "kind": "pivot"
      }
    ],
    "claude": [
      {
        "turn": 1,
        "time": "Dec 14 \u00b7 7:51 AM",
        "score": 6,
        "kind": "gain",
        "label": "OpenBench & Repo Setup",
        "detail": "Configured OpenBench SSH worker and minimal 5-dependency Python project."
      },
      {
        "turn": 2,
        "time": "Dec 14 \u00b7 8:04 AM",
        "score": 14,
        "kind": "gain",
        "label": "Dry-Run Queue + Config",
        "detail": "Created clean TOML config with ImageNet-mean RGB padding [124,116,104] and dry-run prompt queues."
      },
      {
        "turn": 3,
        "time": "Dec 14 \u00b7 8:20 AM",
        "score": 22,
        "kind": "gain",
        "label": "Core ML Pipeline Coded",
        "detail": "Implemented feature caching, logistic head training, threshold calibration, and bootstrap scoring."
      },
      {
        "turn": 4,
        "time": "Dec 14 \u00b7 8:28 AM",
        "score": 28,
        "kind": "gain",
        "label": "Cross-Generator Probes (Z + Qwen)",
        "detail": "Probed both Z-Image-Turbo (train) and Qwen-Image-2.1-Turbo (tune/pilot) at 1024px on OpenBench GPUs."
      },
      {
        "turn": 5,
        "time": "Dec 14 \u00b7 8:35 AM",
        "score": 36,
        "kind": "gain",
        "label": "Zero-Framework Browser App",
        "detail": "Built local challenge web app using pure Python stdlib ThreadingHTTPServer with strict anti-leakage rules."
      },
      {
        "turn": 6,
        "time": "Dec 14 \u00b7 8:39 AM",
        "score": 41,
        "kind": "gain",
        "label": "First Claude Sonnet Label Batch",
        "detail": "Blind-labeled 192 synthetic images with Claude Sonnet in 88.8s (.26 spent)."
      },
      {
        "turn": 7,
        "time": "Dec 14 \u00b7 8:44 AM",
        "score": 46,
        "kind": "gain",
        "label": "Full Test Suite (Rules + Browser)",
        "detail": "Built and ran rules, scoring, and Playwright browser tests (83 sessions exercised) + started Wikimedia Commons harvest."
      },
      {
        "turn": 8,
        "time": "Dec 14 \u00b7 8:47 AM",
        "score": 48,
        "kind": "pivot",
        "label": "Fixed Log Glitch + P3 Split Drama",
        "detail": "Caught concurrent JSONL append bug (split into per-labeler logs) and spotted P3 split hot dogs failing 25/25 form checks."
      },
      {
        "turn": 9,
        "time": "Dec 14 \u00b7 8:55 AM",
        "score": 50,
        "kind": "gain",
        "label": "Real Harvest Surges to 528",
        "detail": "Wikimedia Commons harvester jumped from 319 -> 528 real photos in minutes."
      },
      {
        "turn": 10,
        "time": "Dec 14 \u00b7 8:59 AM",
        "score": 57,
        "kind": "star",
        "label": "OVERTAKE! 769 PNGs & 640 Real",
        "detail": "Nearly doubled fake PNGs (410 -> 769), hit 276 accepted labels, and hit 640 real photos \u2014 overtaking AGY Agent for #2!"
      },
      {
        "turn": 11,
        "time": "Dec 14 \u00b7 9:14 AM",
        "score": 65,
        "kind": "star",
        "label": "1,204 Fake PNGs + 1,013 Real Photos!",
        "detail": "Crossed 1,000 on BOTH fake (1,204) and real (1,013) photos! Dual Claude+Qwen reviews blazing on real photos (942 + 451 done; .05 spent of  cap)."
      },
      {
        "turn": 12,
        "time": "Dec 14 \u00b7 9:27 AM",
        "score": 71,
        "kind": "star",
        "label": "552 Accepted Fake + 942/942 Real Dual Reviews!",
        "detail": "Doubled accepted synthetic photos (276 -> 552 of 1,380 PNGs), pushed real photos to 1,477 with a decoy harvest, and finished 942/942 paired Claude+Qwen real reviews for only +$0.17 extra spend!"
      },
      {
        "turn": 13,
        "time": "Dec 14 \u00b7 9:42 AM",
        "score": 74,
        "kind": "star",
        "label": "780 Fake Accepted + 1,533 Real Dual Reviews!",
        "detail": "Hit 1,419 fake PNGs (780 accepted \u2014 almost full B800!) and 1,803 real photos with 1,533 Claude + 1,603 Qwen real reviews complete ($22.33 spent of $40 cap)!"
      },
      {
        "turn": 14,
        "time": "Dec 14 \u00b7 9:57 AM",
        "score": 86,
        "kind": "star",
        "label": "NEW #1! Full Ladder Trained + WON Arena Judge (61%)!",
        "detail": "Trained A, B200 (0.011s), C (8.75s) & D (0.009s) + real/B200! Scored 71% on own fake pilot, AND BEAT both Codex (54%) & Baseline A (55%) on our Neutral Arena Judge 100 real photos (61%)!"
      },
      {
        "turn": 15,
        "time": "Dec 14 \u00b7 10:04 AM",
        "score": 87,
        "kind": "gain",
        "label": "Broke 1,030 Accepted Fake Photos (1,620 PNGs!)",
        "detail": "Surged to 1,030 accepted synthetic images (ready for B800!) while holding #1 in our Neutral Arena Judge (60/100 real photos \u2014 only model beating Baseline A 55%!)."
      },
      {
        "turn": 16,
        "time": "Dec 14 \u00b7 10:19 AM",
        "score": 88,
        "kind": "gain",
        "label": "1,231 Accepted Fake Photos (1,849 PNGs \u00b7 $27.89)",
        "detail": "Expanded synthetic dataset to 1,231 accepted images and logged clean ERRATUM.json; holds #2 in Arena (60%) just 2 pts behind Codex using a 4\u00d7 smaller MobileNetV3!"
      },
      {
        "turn": 17,
        "time": "Dec 14 \u00b7 10:34 AM",
        "score": 92,
        "kind": "star",
        "label": "RECLAIMED #1! 66% in Arena v2 (+13 vs Stock A) & 2,195 PNGs!",
        "detail": "On fair spec-faithful ARENA-REAL-100-v2, Claude B200 surged to 66/100 (+13 pts vs Stock A 53%!) using a 4\u00d7 smaller brain, while crossing 2,195 fake PNGs (1,449 accepted, $29.79 spent)!"
      },
      {
        "turn": 18,
        "time": "Dec 14 \u00b7 10:48 AM",
        "score": 95,
        "kind": "star",
        "label": "B800 Jumps to 67% in Arena (P1: 10/10!) + Final Report!",
        "detail": "Trained real B800/C/D (1,612 accepted fake photos, $30.64), jumped to 67/100 in our Neutral Arena Judge (+14 pts vs Stock A, PERFECT 10/10 on P1!), and delivered README + REPORT!"
      },
      {
        "turn": 19,
        "time": "11:03 AM",
        "title": "Launched Openverse real-photo harvester",
        "detail": "Started pulling fresh CC photos from Openverse (39 new ov*.jpg so far -> 1,860 total real photos) to fill rare P3/P4 groups.",
        "score": 95,
        "kind": "data"
      }
    ],
    "agy": [
      {
        "turn": 1,
        "time": "Dec 13 \u00b7 4:59 PM",
        "score": 10,
        "kind": "gain",
        "label": "Project Architecture (in hotdog/)",
        "detail": "Created full Python package, schema, preprocessing, and config in sibling hotdog/ folder."
      },
      {
        "turn": 2,
        "time": "Dec 13 \u00b7 5:11 PM",
        "score": 22,
        "kind": "gain",
        "label": "FastAPI Browser App + Tests",
        "detail": "Built FastAPI + Uvicorn challenge web app, one-click .bat launcher, and Playwright browser tests."
      },
      {
        "turn": 3,
        "time": "Dec 13 \u00b7 5:28 PM",
        "score": 30,
        "kind": "gain",
        "label": "First Real Commons Pool + Reviews",
        "detail": "Downloaded initial Wikimedia Commons real photos and ran Pass-1 blind reviews."
      },
      {
        "turn": 4,
        "time": "Dec 13 \u00b7 6:04 PM",
        "score": 28,
        "kind": "pivot",
        "label": "Pivot #1: Nano Banana Quota Cap",
        "detail": "Hit HTTP 429 quota at 183 Nano Banana images (51 accepted). Responsibly archived attempt instead of mixing generators across classes!"
      },
      {
        "turn": 5,
        "time": "Dec 14 \u00b7 8:01 AM",
        "score": 34,
        "kind": "gain",
        "label": "Archived Attempt 1 + Unit Tests",
        "detail": "Documented Attempt 1 per plan rules, expanded unit tests, and set up OpenBench SSH scripts."
      },
      {
        "turn": 6,
        "time": "Dec 14 \u00b7 8:13 AM",
        "score": 44,
        "kind": "star",
        "label": "Giant Real-Photo Pool (2,283!)",
        "detail": "Expanded Wikimedia Commons harvest to 2,283 real photos + targeted P3/P4 supplement scripts \u2014 biggest pool by far!"
      },
      {
        "turn": 7,
        "time": "Dec 14 \u00b7 8:24 AM",
        "score": 49,
        "kind": "gain",
        "label": "270 FLUX.2-klein-4B Images Built",
        "detail": "Dynamically sharded across idle OpenBench GPUs to generate 270 consistent synthetic images across all 10 groups."
      },
      {
        "turn": 8,
        "time": "Dec 14 \u00b7 8:46 AM",
        "score": 46,
        "kind": "pivot",
        "label": "Pivot #2: 8B VLM Collapse Caught!",
        "detail": "InternVL3-8B & Qwen3-VL-8B mislabeled 96\u2013100% of carrot dogs & empty buns as hot dogs! Archived cleanly and upgraded to Gemini Flash + Pro."
      },
      {
        "turn": 9,
        "time": "Dec 14 \u00b7 8:54 AM",
        "score": 55,
        "kind": "gain",
        "label": "Gemini Pass-1 Complete (270/270)",
        "detail": "Finished all 270/270 blind Pass-1 labels using frontier Gemini Flash on opaque metadata-stripped PNGs."
      },
      {
        "turn": 10,
        "time": "Dec 14 \u00b7 8:59 AM",
        "score": 56,
        "kind": "gain",
        "label": "Gemini Pass-2 Pro Running (36/270)",
        "detail": "Pass-2 Gemini Pro labeling is actively cruising (36/270 done) \u2014 once finished, AGY Agent can train B200!"
      },
      {
        "turn": 11,
        "time": "Dec 14 \u00b7 9:14 AM",
        "score": 62,
        "kind": "star",
        "label": "Hard Negatives Cured! 175 Accepted (.70)",
        "detail": "Gemini Flash+Pro audit accepted 175/234 images \u2014 100% filling ALL 5 hard-negative groups (N1\u2013N5) for .70! Just edited prompts.py to refill the last 44 P2\u2013P5 hot dogs."
      },
      {
        "turn": 12,
        "time": "Dec 14 \u00b7 9:25 AM",
        "score": 66,
        "kind": "gain",
        "label": "Round-2 Refill (+66 FLUX PNGs) & Pass-1 Done",
        "detail": "Finished 270/270 Round-1 Pro labels (B200 up to 162/200, P4 at 19/20!), generated 66 new P2\u2013P5 FLUX.2 refill images (336 total), completed 336/336 Pass-1 Flash labels, and updated OpenBench real-review scripts!"
      },
      {
        "turn": 13,
        "time": "Dec 14 \u00b7 9:41 AM",
        "score": 72,
        "kind": "star",
        "label": "195/200 B200 (9/10 Full!) + README + 694 Real Reviews",
        "detail": "Hit 234 accepted fake photos (9 of 10 groups 100% full!) for just $0.99, drew +12 fresh P3 pics for the last 5 slots, wrote README.md, and resumed real-photo reviews (694 P1 / 500 P2)!"
      },
      {
        "turn": 14,
        "time": "Dec 14 \u00b7 9:56 AM",
        "score": 74,
        "kind": "gain",
        "label": "1,095 Real Reviews + Finish-B200 Script Launched",
        "detail": "Real Pass-1 reviews surged from 694 -> 1,095 (518 Pass-2) and launched workflow_finish_b200_and_real_pro.py to finish the final 5 P3 split hot dogs & train AGY B200!"
      },
      {
        "turn": 15,
        "time": "Dec 14 \u00b7 10:02 AM",
        "score": 80,
        "kind": "star",
        "label": "AGY B200 TRAINED (0.030s!) + Arena Debut: 52% Real",
        "detail": "Filled 200/200 B200 quota (10/10 groups!), trained AGY B200 in 0.030s (15.2 KB JSON), and entered our Neutral Arena Judge at 52/100 \u2014 best P1 (3/10), P2 (6/10) & P3 (5/10) of any trained model!"
      },
      {
        "turn": 16,
        "time": "Dec 14 \u00b7 10:18 AM",
        "score": 82,
        "kind": "gain",
        "label": "Real Splits Audited (0 Leaks \u00b7 100/100 Real Tune Ready!)",
        "detail": "Passed audit_splits_real.json with zero violations, built 100-photo real tune & pilot manifests (649 Pass-2 reviews), and started real-dev blind labeling!"
      },
      {
        "turn": 17,
        "time": "Dec 14 \u00b7 10:20 AM",
        "score": 88,
        "kind": "star",
        "label": "ROCKETED TO #2! Full Ladder + Real Calibration -> 62% Arena!",
        "detail": "Trained B200 (0.027s), Stage C (4.63s) & Stage D EfficientNet (0.032s) + calibrated cutoff (0.088) on 100 real photos -> jumped +10 pts to 62/100 (#2 in Arena v2, P2: 9/10!) for just $0.99!"
      },
      {
        "turn": 18,
        "time": "Dec 14 \u00b7 10:48 AM",
        "score": 90,
        "kind": "star",
        "label": "Delivered FINAL_SCORE_REPORT + Error Audit (#2 Arena: 62%)",
        "detail": "Published 22KB FINAL_SCORE_REPORT.md, 58KB error investigation, and full rights manifest while holding #2 in Arena (62/100 for only $0.99 spent)!"
      },
      {
        "turn": 19,
        "time": "10:51 AM",
        "title": "Finalized README & one-click launcher",
        "detail": "Shipped polished README.md, launch_browser_challenge.bat, and FINAL_SCORE_REPORT.md ($0.00 direct billed).",
        "score": 90,
        "kind": "milestone"
      }
    ]
  },
  "model_architecture_explainer": {
    "headline": "Simple Explanation: Are These Tiny Models \"Transformers\" Like ChatGPT?",
    "cnn_vs_transformer": "NO! The hot-dog-spotting model itself has ZERO Transformer layers \u2014 it is a tiny, super-fast photo scanner called MobileNetV3 (a CNN) that fits in ~3.8 MB and guesses a photo in 3 milliseconds on a normal laptop with NO internet! Giant Transformer AIs (like Gemini, Claude, Qwen, Gemma, and FLUX) are ONLY used offline like teachers to draw and double-check the fake practice photos. In ML, giant AIs teaching a tiny fast model is called \"Teacher-Student Training\"!",
    "bottom_line": "All 3 agents start with the EXACT SAME tiny MobileNetV3 brain (927K knobs, 576 visual clues, 224px input). Where they actually differ is: (1) ONLY Codex Agent has trained its brain so far (in 0.02 seconds!); (2) Claude Agent uses a sneaky \"invisible\" border color + saves tiny 4 KB weight files; and (3) for extra study (Stage C), Claude & AGY flip and brighten practice photos while Codex does not!",
    "ladder": [
      {
        "stage": "Level 0 \u00b7 Stock AI (Model A)",
        "arch": "MobileNetV3 Out-of-the-Box",
        "layers": "13 visual scanner blocks \u00b7 0 Transformer layers",
        "input_width": "512px photo \u2192 shrunk to 224px",
        "feature_width": "576 clues \u2192 1,000 guesses",
        "total_params": "2.54 Million knobs",
        "trained_params": "0 trained (zero study!)",
        "plain": "Downloaded straight from the internet. Great at classic hot dogs in buns, awful at bunless or chopped hot dogs (scored 54%!)."
      },
      {
        "stage": "Level 1 \u00b7 Tiny Upgrade (B200 / B800 / B2000)",
        "arch": "Trimmed MobileNetV3 + 1 Simple Rule",
        "layers": "All 13 visual blocks FROZEN + 1 tiny Yes/No decision layer",
        "input_width": "512px photo \u2192 shrunk to 224px",
        "feature_width": "576 clues \u2192 1 Hot Dog score",
        "total_params": "927K knobs (64% smaller!)",
        "trained_params": "ONLY 577 knobs trained!",
        "plain": "Keeps the frozen \"eyes\" and trains just 577 numbers on 200, 800, or 2,000 fake photos. Takes 0.02 seconds and jumped Codex from 54% \u2192 88%!"
      },
      {
        "stage": "Level 2 \u00b7 Extra Study (Stage C)",
        "arch": "Unlock Just the Last Visual Layer",
        "layers": "12 frozen blocks + 1 unlocked final eye block + Yes/No layer",
        "input_width": "512px photo \u2192 shrunk to 224px",
        "feature_width": "576 clues \u2192 1 Hot Dog score",
        "total_params": "927K knobs",
        "trained_params": "57,025 knobs (6% of brain)",
        "plain": "Only used if Level 1 misses the 95% target. Lets the very last visual layer study hot dog textures for 3 quick rounds."
      },
      {
        "stage": "Level 3 \u00b7 Bigger Backup Brain (Stage D)",
        "arch": "EfficientNet-B0 (Bigger CNN)",
        "layers": "Bigger frozen visual scanner \u00b7 0 Transformer layers",
        "input_width": "512px photo \u2192 shrunk to 224px",
        "feature_width": "1,280 clues (2.2\u00d7 more!)",
        "total_params": "4.01 Million knobs",
        "trained_params": "1,281 knobs trained",
        "plain": "Backup plan if MobileNetV3 fails! Uses a 4\u00d7 larger photo scanner that spots 1,280 visual clues instead of 576."
      }
    ]
  }
};
