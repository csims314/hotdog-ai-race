// Auto-synced from dashboard_data.json
window.DASHBOARD_DATA = {
  "meta": {
    "title": "Hot Dog AI Race Dashboard",
    "subtitle": "3 Independent AI Agents (Codex, Claude, AGY) Competing \u00b7 Tracked by Antigravity",
    "snapshot_number": 6,
    "updated_at_iso": "2026-12-14T09:28:00-06:00",
    "updated_at_human": "Dec 14, 2026 \u00b7 9:28 AM CST",
    "next_update_iso": "2026-12-14T09:43:00-06:00",
    "interval_minutes": 15,
    "analyst_headline": "CLOSING THE GAP! Claude Agent rockets to 71 pts (552 accepted fake photos + 1,477 real photos + 942/942 paired real reviews!), AGY Agent launches Round-2 refill (336 fake PNGs, 162/200 B200), while Codex Agent holds #1 (78 pts) on its trained B200!",
    "honest_caveat": "Nobody has been tested on a SHARED independent dataset yet \u2014 and nobody has won the 1,000-photo REAL exam yet! Right now, only Codex Agent has exported a trained model (B200.pt). Once Claude Agent and AGY Agent finish training, we can run all 3 agents' frozen models on the EXACT same neutral photos for a 100% fair showdown.",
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
    "status_badge": "Not Run Yet \u00b7 1 / 3 Agents Have Trained Models",
    "explainer": "Comparing Codex Agent on Codex's own test photos vs Claude Agent on Claude's photos vs AGY Agent on AGY's photos is like giving 3 students 3 different math tests \u2014 one test could be way easier! Right now ONLY Codex Agent has finished training a .pt model checkpoint. Once Claude Agent and AGY Agent export their trained models, we can run ALL 3 frozen models on the EXACT SAME unseen neutral test set (that none of them trained on!) for a true apples-to-apples leaderboard.",
    "entries": [
      {
        "agent_id": "codex",
        "agent_name": "Codex Agent",
        "ready": true,
        "checkpoint_label": "Codex Agent \u00b7 B200.pt (MobileNetV3-Small + 577-weight head) & A.pt",
        "shared_score": "Waiting for opponents (own pilot: 88/100)",
        "status_note": "Still the ONLY agent with exported .pt model checkpoints (idle since 8:57 AM after finishing its polished pilot release)."
      },
      {
        "agent_id": "claude",
        "agent_name": "Claude Agent",
        "ready": false,
        "checkpoint_label": "Claude Agent \u00b7 No trained .npz/.pt checkpoint yet",
        "shared_score": "Pending model training",
        "status_note": "552 synthetic images accepted + 942/942 real photos dual-reviewed! Almost ready to train Claude A & B200 \u2014 could steal #1 the moment it trains!"
      },
      {
        "agent_id": "agy",
        "agent_name": "AGY Agent",
        "ready": false,
        "checkpoint_label": "AGY Agent \u00b7 No trained head.json/.pt checkpoint yet",
        "shared_score": "Pending model training",
        "status_note": "Generated +66 Round-2 refill PNGs (336 total) and finished 336/336 Pass-1 labels (162/200 B200 quota filled). Just 66 Pass-2 Pro labels away from training B200!"
      }
    ]
  },
  "competitors": [
    {
      "id": "codex",
      "name": "Codex Agent",
      "short_name": "Codex",
      "folder": "CodexHotDog",
      "rank": 1,
      "color": "#2A9D8F",
      "badge": "Leader \u00b7 Release Packaged",
      "status_stage": "Pilot Release Complete (44/44 Tests \u00b7 README & REPORT Done)",
      "overall_score": 78,
      "score_breakdown": {
        "code_and_app": {
          "score": 20,
          "max": 20,
          "note": "Flask + Waitress app, 44/44 tests passing, mobile & desktop UI screenshots, README + REPORT."
        },
        "synthetic_data": {
          "score": 23,
          "max": 25,
          "note": "1,556 generated across 2 image AI families; 400+ accepted at $0 cost."
        },
        "models_and_pilot": {
          "score": 20,
          "max": 25,
          "note": "Codex's B200 hit 88/100 vs Baseline A's 54/100 (+34 pts) in 0.02s training!"
        },
        "real_photos": {
          "score": 8,
          "max": 20,
          "note": "536 Commons downloads + 5 verified practice photos; needs 1,300 real exam photos."
        },
        "plan_rigor": {
          "score": 7,
          "max": 10,
          "note": "SHA-256 sealing, 987MB signed private backup, cross-generator pilot, info-limit test passed."
        }
      },
      "metrics": {
        "model_built_label": "Codex \u00b7 B200 (MobileNetV3 + 577 weights)",
        "synthetic_generated": 1556,
        "synthetic_accepted": 400,
        "real_downloaded": 536,
        "real_verified": 5,
        "models_trained": [
          "Codex Baseline A",
          "Codex B200"
        ],
        "best_pilot_score": "88/100 (own pilot)",
        "baseline_pilot_score": "54 / 100",
        "real_exam_score": "Not run yet (0 / 1,300 exam photos)",
        "spend_usd": 0.0,
        "tests_status": "44 passed (unit + protocol + mobile/desktop Playwright)",
        "training_time": "0.02 sec (CPU head fit)",
        "model_params": "927,585 total (only 577 trained!)"
      },
      "compare_extras": {
        "spend_note": "$0.00! Used 100% open-weight image AIs and vision labelers on GPUs.",
        "cross_gen": "YES! Trained on Z-Image-Turbo, tested on FLUX.2-klein-4B \u2014 totally different AI families so it can't cheat on art style.",
        "anti_cheat": "44/44 tests passing, SHA-256 prediction sealing, 987MB SHA-256 private backup zip, and info-limit duplicate test passed.",
        "next_move": "ALERT: Codex Agent has been idle since 8:57 AM \u2014 Claude Agent (71) is now just 7 points behind! Needs B800/B2000 & real exam photos to hold #1."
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
          "status": "active",
          "pct": 65,
          "detail": "Codex A (54%) & B200 (88%) done; B800 next?"
        },
        "browser_app": {
          "status": "done",
          "pct": 100,
          "detail": "Flask + Waitress + mobile UI verified + sqlite"
        },
        "real_exam": {
          "status": "early",
          "pct": 10,
          "detail": "536 downloaded, 5 verified / 1,300 needed"
        }
      },
      "technical_choices": {
        "web_stack": "Flask + Waitress (classic Python web server)",
        "ml_compute": "Local CPU (torch+cpu) for fast feature caching & head fit; remote GPUs for generation",
        "padding": "[128, 128, 128] neutral gray 512x512 -> 224x224 full frame",
        "cool_trick": "Codex Agent trimmed MobileNetV3 from 2.54M params down to 927K params and trained just 577 weights in 0.02 seconds \u2014 jumping accuracy by +34 points!",
        "strength": "First agent to finish the entire end-to-end pipeline, seal predictions, and prove synthetic training crushes baseline A on bunless/chopped hot dogs.",
        "bottleneck": "Has been quiet since 8:57 AM after finishing its 88% Synthetic Pilot \u2014 Claude Agent (1,013) & AGY Agent (2,283) now far outpace its 536 real photos."
      },
      "data_choices": {
        "generators": "Z-Image-Turbo (train & tune) + FLUX.2-klein-4B (pilot challenge) \u2014 different generators prevent art-style cheating!",
        "labelers": "google/gemma-4-26B-A4B-it + Qwen/Qwen3.5-35B-A3B (two big open-weight MoE vision AIs, $0 spent!)",
        "real_source": "Wikimedia Commons search scripts (536 downloaded, 5 verified practice photos)",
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
        "deployed_backbone": "MobileNetV3-Small CNN (13 Conv/SE blocks, 0 Transformer layers) \u00b7 Fallback: EfficientNet-B0 (not needed yet)",
        "offline_transformers": "Generators: Z-Image-Turbo & FLUX.2-klein-4B (Diffusion Transformers) \u00b7 Labelers: Gemma-4-26B-A4B-it & Qwen3.5-35B-A3B (MoE Vision Transformers)",
        "input_and_feature_width": "Input: 512\u00d7512 \u2192 224\u00d7224\u00d73 full-frame (bilinear antialias, no crop, gray pad [128,128,128]) \u00b7 Pooled vector width: 576 floats (1,280 for Stage D)",
        "param_counts": "Baseline A: 2,542,856 (0 trained) \u00b7 Codex B200: 927,585 total (only 577 trained!) \u00b7 Stage C (coded): 57,025 trainable",
        "training_and_latency": "MEASURED! B200 head fit: 0.020 sec (CPU) \u00b7 Cold feature extract (200 imgs): 3.52s \u00b7 Cached repeat: 0.063s \u00b7 Inference: 3.23 ms median / 3.56 ms p95 (batch=1) \u00b7 Peak RAM: 440 MB",
        "data_used_for_model": "MEASURED! Trained on 200 Z-Image-Turbo synthetic photos (20/group) \u00b7 Calibrated threshold (0.50) on 100 Z-Image tune photos \u00b7 Tested on 100 FLUX.2-klein-4B pilot photos (0 real photos in training)",
        "checkpoint_format": "Full PyTorch state_dict .pt files (A.pt = 10.29 MB, B200.pt = 3.83 MB) with StandardScaler folded directly into nn.Linear(576, 1) + SHA-256 verified on load",
        "stage_c_choices": "Unfreezes features[-1] (56,448 params) + classifier (577), freezes BN via net.eval(), AdamW (3e-5/3e-4), batch 64, 3 epochs \u00b7 NOTE: NO training flip/jitter augmentation in Codex fine_tune()!",
        "compute_and_precision": "CPU-pinned (torch+cpu, torch.set_num_threads(4), threadpool_limits(1) for sklearn LBFGS, alpha=1.0) \u00b7 Deterministic seed 731904"
      }
    },
    {
      "id": "claude",
      "name": "Claude Agent",
      "short_name": "Claude",
      "folder": "ClaudeHotDog",
      "rank": 2,
      "color": "#3A86FF",
      "badge": "Closing Fast \u00b7 552 Accepted & 1,477 Real!",
      "status_stage": "1,380 Fake PNGs (552 Accepted!) \u00b7 1,477 Real Photos (942/942 Reviewed!)",
      "overall_score": 71,
      "score_breakdown": {
        "code_and_app": {
          "score": 19,
          "max": 20,
          "note": "Zero-framework stdlib HTTP server, strict server-side leak protection, 83 browser test sessions."
        },
        "synthetic_data": {
          "score": 24,
          "max": 25,
          "note": "1,380 PNGs generated; 824 adjudicated -> 552 ACCEPTED (doubled in 15 min!) with 1,164 Claude + 986 Qwen labels!"
        },
        "models_and_pilot": {
          "score": 2,
          "max": 25,
          "note": "Pipeline code ready; super close to fitting Claude's A & B200 now that 276 images are accepted!"
        },
        "real_photos": {
          "score": 19,
          "max": 20,
          "note": "1,477 real Wikimedia Commons photos harvested (incl. decoy run!) AND 942/942 paired Claude+Qwen blind reviews finished!"
        },
        "plan_rigor": {
          "score": 7,
          "max": 10,
          "note": "Smart budget control: local Qwen3.8 caught up at $0 so Claude spend barely moved ($16.05 -> $16.22 of $40 cap)."
        }
      },
      "metrics": {
        "model_built_label": "Claude \u00b7 Not trained yet (MobileNetV3 planned)",
        "synthetic_generated": 1380,
        "synthetic_accepted": 552,
        "real_downloaded": 1477,
        "real_verified": 942,
        "models_trained": [],
        "best_pilot_score": "552 accepted \u00b7 ready to train soon!",
        "baseline_pilot_score": "Not run yet",
        "real_exam_score": "Not run yet (0 verified so far)",
        "spend_usd": 16.22,
        "tests_status": "Rules, scoring & Playwright browser tests run",
        "training_time": "Not trained yet",
        "model_params": "MobileNetV3 planned"
      },
      "compare_extras": {
        "spend_note": "$16.22 spent (barely up +$0.17 in 15 min!) because local Ollama Qwen3.8 ($0) did all the catching-up work.",
        "cross_gen": "YES! Z-Image-Turbo (Apache-2.0) for training + Qwen-Image-2.1-Turbo for tuning/selection/pilot \u2014 high-res 1024px!",
        "anti_cheat": "Server enforces zero label/filename leakage before voting; uploads decoded purely in memory and never saved to disk.",
        "next_move": "Train Claude A vs B200/B800 immediately \u2014 with 552 accepted fake photos and 942 paired real reviews, a single training run could vault Claude Agent into #1!"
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
          "detail": "1,380 PNGs (Z-Image + Qwen-Image 2.1)"
        },
        "blind_labeling": {
          "status": "active",
          "pct": 94,
          "detail": "552 accepted / 824 decided (1,164 Claude + 986 Qwen)"
        },
        "model_training": {
          "status": "pending",
          "pct": 10,
          "detail": "Pipeline built, almost ready to fit B200"
        },
        "browser_app": {
          "status": "done",
          "pct": 95,
          "detail": "Pure Python stdlib server"
        },
        "real_exam": {
          "status": "active",
          "pct": 65,
          "detail": "1,477 real photos + 942/942 paired dual reviews done!"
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
        "real_source": "1,477 real Wikimedia Commons photos (just ran targeted decoy harvest!) with 942/942 paired Claude Sonnet + Qwen3.8 reviews completed!",
        "hardest_category_drama": "P3 (butterflied/split lengthwise hot dogs) got rejected 25 out of 25 times in batch 1 for 'form_not_as_grouped' \u2014 image AIs kept drawing whole hot dogs instead of split ones!"
      },
      "pilot_breakdown": null,
      "model_specs": {
        "deployed_backbone": "MobileNetV3-Small CNN (13 Conv/SE blocks, 0 Transformer layers) \u00b7 Fallback: EfficientNet-B0 (coded & ready)",
        "offline_transformers": "Generators: Z-Image-Turbo & Qwen-Image-2.1-Turbo (1024px DiT Transformers) \u00b7 Labelers: Claude Sonnet & Ollama Qwen3.8 27B (Vision Transformers)",
        "input_and_feature_width": "Input: 512\u00d7512 \u2192 224\u00d7224\u00d73 full-frame (F.interpolate bilinear antialias, align_corners=False, ImageNet-mean pad [124,116,104]) \u00b7 Pooled vector width: 576 floats (1,280 for Stage D)",
        "param_counts": "Coded (0 trained yet): Baseline A = 2,542,856 \u00b7 B200/800/2000 = 927,585 total (577 trained) \u00b7 Stage C = 57,025 trainable \u00b7 Stage D = 4,008,829 (1,281 trained)",
        "training_and_latency": "Not measured yet (0 .pt checkpoints saved). Uses batched feature extraction (batch=32) with auto CUDA/CPU detection + single .npz feature store.",
        "data_used_for_model": "Ready for training: 1,380 synthetic PNGs -> 552 accepted so far (824 decided), PLUS 1,477 real Commons photos with 942/942 paired dual reviews finished!",
        "checkpoint_format": "Ultra-compact! Linear stages save ONLY tiny .npz weight vectors (just 577 numbers, ~4 KB!) + Stage C saves delta-only C.pt (only last_block + head, not the frozen backbone!)",
        "stage_c_choices": "Unfreezes features[-1] (56,448 params) + head (577), freezes BN via model.eval(), AdamW (3e-5/3e-4), batch 64, 3 epochs \u00b7 INCLUDES 50% horizontal flip + PIL brightness jitter (0.9\u20131.1) & prefers earlier epoch on ties!",
        "compute_and_precision": "Auto CUDA if available else CPU \u00b7 Single consolidated FeatureStore .npz cache \u00b7 sklearn LBFGS (C=1.0, max_iter=500, scaler folded) \u00b7 Seed 20261214"
      }
    },
    {
      "id": "agy",
      "name": "AGY Agent",
      "short_name": "AGY",
      "folder": "hotdog (plan in AGYHotDog)",
      "rank": 3,
      "color": "#E63946",
      "badge": "Round-2 Refill Live \u00b7 2,283 Real",
      "status_stage": "336 Fake PNGs (336/336 P1, 270/336 P2) \u00b7 162/200 B200 Ready",
      "overall_score": 66,
      "score_breakdown": {
        "code_and_app": {
          "score": 18,
          "max": 20,
          "note": "FastAPI + Uvicorn web app, full CLI, imagehash dedup, unit & browser tests."
        },
        "synthetic_data": {
          "score": 22,
          "max": 25,
          "note": "Generated +66 Round-2 refill PNGs (336 total), finished 336/336 Pass-1 Flash & 270/336 Pass-2 Pro; B200 manifest up to 162/200 (all N1\u2013N5 + P1 full!)."
        },
        "models_and_pilot": {
          "score": 2,
          "max": 25,
          "note": "Training & evaluation code built, waiting for Pass-2 Gemini Pro labels to finish so it can fit B200."
        },
        "real_photos": {
          "score": 18,
          "max": 20,
          "note": "2,283 real Wikimedia Commons photos + updated OpenBench dual-review orchestration scripts at 9:24 AM!"
        },
        "plan_rigor": {
          "score": 6,
          "max": 10,
          "note": "Published full synthetic_label_audit report with seeded 10-per-group audit samples & preserved both failed attempts."
        }
      },
      "metrics": {
        "model_built_label": "AGY \u00b7 Not trained yet (MobileNetV3 planned)",
        "synthetic_generated": 336,
        "synthetic_accepted": 181,
        "real_downloaded": 2283,
        "real_verified": 0,
        "models_trained": [],
        "best_pilot_score": "162/200 B200 quota filled",
        "baseline_pilot_score": "Not run yet",
        "real_exam_score": "Not run yet (2,283 raw pool ready)",
        "spend_usd": 0.7,
        "tests_status": "Unit + Playwright tests written",
        "training_time": "Not trained yet",
        "model_params": "MobileNetV3 planned"
      },
      "compare_extras": {
        "spend_note": "Only .70 spent for frontier Gemini Flash + Pro labeling across 234+ images (23x cheaper than Claude Sonnet so far!).",
        "cross_gen": "Currently FLUX.2-klein-4B for synthetic training (strictly avoided mixing Nano Banana pics across classes!). Aiming for real-photo tune/exam using its giant 2,283 Commons pool.",
        "anti_cheat": "Opaque zero-leakage blind-packs (labelers never see filenames), pHash + dHash + cosine dedup, and archived both failed attempts cleanly.",
        "next_move": "Finish the last 66 Pass-2 Gemini Pro labels on Round-2 refill, lock 200/200 B200, train AGY B200, and run OpenBench dual review on its 2,283 real photos!"
      },
      "milestones": {
        "setup_and_tests": {
          "status": "done",
          "pct": 95,
          "detail": "FastAPI + pytest + Playwright"
        },
        "synthetic_gen": {
          "status": "active",
          "pct": 78,
          "detail": "336 FLUX.2 PNGs (+66 Round-2 refill for P2\u2013P5!)"
        },
        "blind_labeling": {
          "status": "active",
          "pct": 92,
          "detail": "336/336 Pass-1 Flash + 270/336 Pass-2 Pro done"
        },
        "model_training": {
          "status": "pending",
          "pct": 10,
          "detail": "Code ready, waiting on Pass-2 Pro labels"
        },
        "browser_app": {
          "status": "done",
          "pct": 95,
          "detail": "FastAPI + Uvicorn + launcher"
        },
        "real_exam": {
          "status": "active",
          "pct": 42,
          "detail": "2,283 Commons photos + OpenBench real-review scripts updated"
        }
      },
      "technical_choices": {
        "web_stack": "FastAPI + Uvicorn (modern async Python API)",
        "ml_compute": "OpenBench remote GPUs (dynamic idle-GPU sharding) + Gemini workflow agents for blind labeling",
        "padding": "[128, 128, 128] neutral gray 512x512 -> 224x224 + perceptual pHash/dHash dedup",
        "cool_trick": "AGY Agent built dynamic OpenBench GPU sharding that checks nvidia-smi for idle GPUs AND created zero-leakage opaque blind-packs so labelers never see filenames.",
        "strength": "By far the biggest real-photo pool (2,283 images!) and textbook scientific honesty (archived two failed attempts cleanly instead of sweeping them under the rug).",
        "bottleneck": "Only 44 positive images short of a full 200-image B200 set (P2 & P3 had high rejections, so AGY just updated prompts.py at 9:14 AM)."
      },
      "data_choices": {
        "generators": "Started with Nano Banana (hit HTTP 429 quota at 183 images -> archived so it wouldn't mix pixel styles!). Switched to FLUX.2-klein-4B across all 10 groups.",
        "labelers": "Upgraded from collapsed 8B VLMs to Gemini Flash (270/270) + Gemini Pro (234/270) -> 175 accepted (75% pass rate) for only .70!",
        "real_source": "Massive Wikimedia Commons harvester (2,283 raw real photos across expanded categories + P3/P4 supplement script!)",
        "hardest_category_drama": "Plot twist flipped! Gemini completely cured the 8B hard-negative collapse (N1\u2013N5 all 100% full!), leaving only P2 bunless franks (4/20) & P3 split franks (4/20) needing a prompt tweak."
      },
      "pilot_breakdown": null,
      "model_specs": {
        "deployed_backbone": "MobileNetV3-Small CNN (13 Conv/SE blocks, 0 Transformer layers) \u00b7 Fallback: EfficientNet-B0 (coded & ready)",
        "offline_transformers": "Generator: FLUX.2-klein-4B (Diffusion Transformer on OpenBench GPUs) \u00b7 Labelers: Upgraded from 8B VLMs to frontier Gemini Flash & Gemini Pro (Vision Transformers)",
        "input_and_feature_width": "Input: 512\u00d7512 \u2192 224\u00d7224\u00d73 full-frame (TF.resize bilinear antialias, no crop, gray pad [128,128,128]) \u00b7 Pooled vector width: 576 floats (1,280 for Stage D)",
        "param_counts": "Coded (0 trained yet): Baseline A = 2,542,856 \u00b7 B200/800/2000 = 927,585 total (577 trained) \u00b7 Stage C = 57,025 trainable \u00b7 Stage D = 4,008,829 (1,281 trained)",
        "training_and_latency": "Not measured yet (0 checkpoints saved; 156/200 B200 manifest ready). Tracks fit_elapsed_s, cold_extract_s, cached_load_s & tracemalloc peak MB.",
        "data_used_for_model": "In progress: 336 FLUX.2-klein-4B images (336/336 Pass-1 Flash, 270/336 Pass-2 Pro; 162/200 B200 manifest filled \u2014 P1/N1\u2013N5 100% full, P4 at 19/20) + 2,283 real Commons photos!",
        "checkpoint_format": "Human-readable JSON linear heads (B200_head.json with 576 folded weights + bias) with an explicit numerical assert (max_logit_diff <= 1e-5) verifying scaler folding!",
        "stage_c_choices": "Unfreezes features[-1] (56,448 params) + head (577), overrides .train() to freeze every nn.BatchNorm2d individually, AdamW (3e-5/3e-4), dynamic power-of-2 batch <=64 \u00b7 INCLUDES 50% horizontal flip + ColorJitter(brightness=0.12, contrast=0.12)!",
        "compute_and_precision": "CPU feature extraction + sklearn LBFGS (auto-detects alpha vs C for sklearn version compatibility, max_iter=500, float64 standardization) \u00b7 Seed 20261213"
      }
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
      }
    ]
  },
  "model_architecture_explainer": {
    "headline": "Wait \u2014 Are There Transformer Layers Inside These Hot Dog Models?",
    "cnn_vs_transformer": "NO! The deployed Hot Dog classifier uses ZERO Transformer layers \u2014 it is a tiny 13-block Convolutional Neural Network (MobileNetV3-Small CNN, with Squeeze-and-Excitation channel attention instead of self-attention) so it fits in ~3.8 MB and predicts a photo in ~3.2 milliseconds on a normal laptop CPU! Giant Transformer models are ONLY used offline during dataset creation (DiT diffusion generators like Z-Image / FLUX.2 / Qwen-Image, and Vision-Language Transformers like Gemma-4, Qwen3.5/3.8, Claude Sonnet, and Gemini Flash/Pro). In ML, teaching a tiny fast CNN using giant offline Transformers is called Teacher-Student Distillation!",
    "ladder": [
      {
        "stage": "Stage A \u00b7 Baseline",
        "arch": "MobileNetV3-Small (Full ImageNet-1K V1)",
        "layers": "13 CNN blocks (0 Transformer layers) + 1,000-class MLP head (uses class #934 hotdog)",
        "input_width": "512\u00d7512 canvas \u2192 224\u00d7224\u00d73 full-frame resize",
        "feature_width": "576 pooled features \u2192 1,000 logits",
        "total_params": "2,542,856",
        "trained_params": "0 (zero weight updates!)",
        "plain": "Out-of-the-box pretrained AI. Great on classic hot-dogs-in-buns, terrible on bunless/chopped franks!"
      },
      {
        "stage": "Stages B200 / B800 / B2000",
        "arch": "Trimmed MobileNetV3-Small + Linear Head",
        "layers": "13 FROZEN CNN blocks + 1 single Linear(576 \u2192 1) binary layer (scaler folded in!)",
        "input_width": "512\u00d7512 canvas \u2192 224\u00d7224\u00d73 full-frame resize",
        "feature_width": "576 pooled features \u2192 1 score",
        "total_params": "927,585 (64% smaller than A!)",
        "trained_params": "577 (576 weights + 1 bias)",
        "plain": "Throws away the bulky 1,000-class ending and fits ONE fast L2 logistic regression equation on 200, 800, or 2,000 synthetic photos!"
      },
      {
        "stage": "Stage C \u00b7 Short Fine-Tune",
        "arch": "Trimmed MobileNetV3-Small (Last Block Unfrozen)",
        "layers": "12 frozen CNN blocks + UNFROZEN features[-1] (Conv2dNormActivation, 56,448 params) + Linear(576 \u2192 1); BatchNorm stats frozen!",
        "input_width": "512\u00d7512 canvas \u2192 224\u00d7224\u00d73 full-frame resize",
        "feature_width": "576 pooled features \u2192 1 score",
        "total_params": "927,585",
        "trained_params": "57,025 (6.1% of network)",
        "plain": "Lets the final visual layer adapt slightly to hot dog textures for at most 3 epochs with AdamW (3e-5 block, 3e-4 head)."
      },
      {
        "stage": "Stage D \u00b7 Fallback Backbone",
        "arch": "Trimmed EfficientNet-B0 + Linear Head",
        "layers": "9 frozen MBConv CNN stages (0 Transformer layers) + 1 Linear(1,280 \u2192 1) binary layer",
        "input_width": "512\u00d7512 canvas \u2192 224\u00d7224\u00d73 full-frame resize",
        "feature_width": "1,280 pooled features \u2192 1 score",
        "total_params": "4,008,829 (down from 5,288,548)",
        "trained_params": "1,281 (1,280 weights + 1 bias)",
        "plain": "Only tried if MobileNetV3 fails selection \u2014 4.3\u00d7 larger backbone with wider 1,280-number feature vectors."
      }
    ]
  }
};
