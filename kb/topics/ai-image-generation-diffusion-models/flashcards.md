---
topic: "ai-image-generation-diffusion-models"
domain: "ai-engineering"
created: "2026-04-10"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the two phases of a diffusion model, and what happens in each?
A: **Forward process:** Incrementally adds Gaussian noise to data over T steps until the image becomes pure noise. **Reverse process:** A neural network learns to predict and remove the noise step by step, recovering a clean image from random noise. The model is trained on the forward process and generates images via the reverse process.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the key insight of Latent Diffusion (used in Stable Diffusion) compared to pixel-space diffusion?
A: Latent Diffusion performs the denoising process in a compressed latent space (64x64x4) instead of full pixel space (512x512x3), achieving roughly 48x compression via a pre-trained VAE. This makes training and inference dramatically cheaper while preserving perceptual quality because the VAE retains semantically important information.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the three main components of the Stable Diffusion pipeline, and what role does each play?
A: 1. **CLIP Text Encoder** — Converts text prompt into embedding vectors that guide image generation. 2. **U-Net (or DiT) Denoiser** — Iteratively predicts and removes noise from the latent representation, using cross-attention to incorporate text embeddings. 3. **VAE Decoder** — Converts the denoised latent back into a full-resolution pixel image.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does Classifier-Free Guidance (CFG) work, and what does the guidance scale control?
A: The model runs denoising twice per step: once with text conditioning (conditional) and once without (unconditional). The final prediction is: `noise = unconditional + scale * (conditional - unconditional)`. Higher CFG scale (7-12 typical) means stronger prompt adherence but can produce artifacts. Lower values (1-3) give more diverse, creative results.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does cross-attention connect text and images in the Stable Diffusion U-Net?
A: At multiple resolution levels in the U-Net, cross-attention layers let latent image features (queries) attend to text embeddings (keys and values) from the CLIP encoder. This is how the text prompt steers the denoising process — the model learns to generate image features that are relevant to the text description at each spatial scale.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the difference between the U-Net architecture (SD1.5/SDXL) and the DiT architecture (SD3/Flux)?
A: U-Net uses convolutional encoder-decoder blocks with skip connections plus cross-attention for text conditioning. DiT (Diffusion Transformer) replaces the convolutional backbone entirely with transformer blocks, processing image and text tokens together. DiT offers better scaling properties (transformers scale more predictably with compute) and improved context modeling, at the cost of higher compute requirements.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is LoRA in the context of image generation, and why is it preferred over full fine-tuning?
A: LoRA (Low-Rank Adaptation) injects small trainable rank-decomposition matrices into the attention layers of a diffusion model. A typical LoRA is 10-100MB vs 2-7GB for a full model checkpoint. It requires only 10-50 reference images and 500-1500 training steps. Multiple LoRAs can be stacked with different weights. This makes it practical to customize style, subject, or concept without the compute cost of full fine-tuning.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: You want to generate images that maintain the exact pose of a person from a reference photo but in a completely different style. Which technique do you use and why?
A: Use **ControlNet with OpenPose**. OpenPose extracts a skeletal pose map from the reference photo, and ControlNet uses this as spatial conditioning to guide the diffusion model. The base model and prompt control the style, while ControlNet ensures the pose is preserved. You could also combine it with a style LoRA for even more control over the artistic style.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when choosing between SDXL and Flux.1 for a project?
A: A common gotcha is choosing Flux.1 for speed-sensitive or low-resource scenarios. Flux takes ~4x longer than SDXL (57s vs 13s for 4 images) and requires 24GB VRAM vs 8GB. If you need fast iteration, a large LoRA/ControlNet ecosystem, or are running on consumer GPUs, SDXL is often the better practical choice despite Flux's superior quality. Use Flux Schnell (4-8 steps) as a middle ground.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does the noise schedule affect diffusion model training and output quality?
A: The noise schedule controls how fast noise is added across timesteps. A **linear schedule** wastes early steps on barely-noisy images. A **cosine schedule** distributes signal-to-noise ratios more evenly, giving the model equal opportunity to learn coarse structure and fine details. A poorly designed schedule leads to slower convergence and lower quality outputs because the model under-trains on certain noise levels.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does prompting for Flux differ from prompting for SDXL?
A: SDXL responds well to keyword-heavy prompts with quality boosters ("masterpiece, best quality, highly detailed, 8k") and style tags. Flux uses a T5-XXL text encoder with much better natural language understanding, so conversational, descriptive prompts work better than keyword lists. Flux also excels at rendering text within images — you can simply include the desired text naturally in your prompt.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is rectified flow, and why does Flux use it instead of standard diffusion?
A: Rectified flow trains the model to follow straight-line paths from noise to data, rather than the curved trajectories of standard diffusion. This means the model can produce good results in fewer sampling steps because each step makes more direct progress toward the final image. This is why Flux Schnell can generate decent images in just 4-8 steps, compared to 20-30 for standard diffusion samplers.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the core workflow in ComfyUI for basic text-to-image generation?
A: Load Checkpoint (outputs model, clip, vae) -> CLIP Text Encode for positive prompt -> CLIP Text Encode for negative prompt -> KSampler (takes model + positive/negative conditioning + empty latent image) -> VAE Decode (converts latent to pixels) -> Save Image. Each step is a visual node connected by wires. Workflows are saved as JSON in image metadata for full reproducibility.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: You are building a side project and need consistent product mockup images. What is your recommended approach?
A: 1. Collect 20-30 photos of your product from different angles. 2. Train a LoRA (rank 16-32, ~1000 steps) on a base model like SDXL. 3. Use the LoRA with prompts describing desired settings ("product on a wooden desk, warm lighting, lifestyle photography"). 4. Use ControlNet with depth maps to control spatial layout if needed. 5. For production, deploy via cloud API (Replicate/fal.ai) to avoid needing local GPU hardware.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the denoise strength parameter in img2img, and what happens at extreme values?
A: Denoise strength (0.0-1.0) controls how much the model changes the input image. At 0.0, the output is identical to the input (no denoising). At 1.0, the input is completely replaced by noise and the model generates from scratch (equivalent to txt2img). For refinement/upscaling, use 0.3-0.5 to keep most of the original. For creative reinterpretation, use 0.7-0.9 to allow major changes while keeping general composition.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does IP-Adapter differ from ControlNet and LoRA for style/subject transfer?
A: **LoRA** requires training on reference images (offline process, produces a reusable adapter). **ControlNet** uses structural features (edges, depth, pose) from a reference image, controlling spatial layout but not style. **IP-Adapter** extracts high-level visual features from a reference image at inference time (no training needed) and injects them via cross-attention, transferring style or subject appearance on-the-fly. It is the fastest approach for one-off style transfer.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: Why did SD3 and Flux switch to three (or more) text encoders instead of just one CLIP encoder?
A: CLIP understands visual-semantic alignment but has limited natural language understanding (77 token limit, trained on image-text pairs). Adding T5-XXL (an LLM-based encoder) gives the model much better understanding of complex, detailed prompts and spatial relationships. SD3 uses CLIP ViT-L + OpenCLIP ViT-bigG + T5-XXL. The combination provides both visual grounding (CLIP) and deep language understanding (T5) for more accurate prompt following.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are three things diffusion models still struggle with, and what workarounds exist?
A: 1. **Hands/fingers** — Models often generate extra or deformed fingers. Workaround: use inpainting to fix hands, or ControlNet with hand-specific depth maps. Newer models (Flux) are significantly better. 2. **Consistent characters** — Same character looks different across images. Workaround: train a LoRA on the character or use IP-Adapter with a reference image. 3. **Precise text in images** — Often garbled. Workaround: use Flux (best text rendering), or composite text in post-processing.
