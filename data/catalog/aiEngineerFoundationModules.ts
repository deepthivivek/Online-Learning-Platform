import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const aiEngineerFoundationModules: CourseModule[] = [
      {
        id: 'ai-mod-1',
        title: 'Module 1: Deep Learning & PyTorch Foundations',
        description:
          'Understand computational graphs, chain-rule backpropagation, and PyTorch neural network training.',
        lessons: [
          {
            id: 'ai-pytorch-core',
            title: 'Tensors, Autograd & Neural Networks in PyTorch',
            durationSec: 18000,
            videoUrl: VIDEOS.PYTORCH_FULL,
            summary:
              'Build neural networks from scratch in PyTorch: tensor broadcasting, autograd graphs, loss functions, regularization, and GPU batching.',
            objectives: [
              'Construct modular `nn.Module` architectures and inspect trainable parameter counts.',
              'Debug shape mismatches, gradient explosions, and mixed-precision training cleanly.',
              'Build reproducible training and validation pipelines for deep learning models.',
            ],
            keyTakeaways: [
              'Track tensor dimensions at every residual addition and projection layer.',
              'Gradient clipping (`clip_grad_norm_`) stabilizes deep Transformer and RNN training.',
              'Use `AdamW` (decoupled weight decay) instead of naive L2-penalized Adam for deep nets.',
              'Separate validation eval loops cleanly with `torch.no_grad()` to conserve VRAM.',
            ],
            conceptNotes: [
              {
                heading: 'Residual Block & Gradient Clipping',
                body: 'Residual connections preserve gradient magnitude across deep layers; clip norms before optimizer steps.',
                codeSnippet: `loss.backward()
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
optimizer.step()`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore PyTorch tensor storage, strides, and GPU acceleration.',
                'Trace dynamic computation graphs built automatically during forward passes.',
                'Build multi-layer perceptrons and convolutional networks with nn.Module.',
                'Initialize weights properly (Kaiming/Xavier) to keep activations stable at layer 1.',
                'Use LayerNorm and Residual connections to train deeper architectures smoothly.',
                'Apply AdamW weight decay and cosine learning-rate warmups.',
                'Prevent gradient explosions with clip_grad_norm_ in training loops.',
                'Export and benchmark trained PyTorch inference latency.',
              ],
              18000
            ),
          },
          {
            id: 'ai-backprop-math',
            title: 'Backpropagation & Chain-Rule Gradient Flow',
            durationSec: 900,
            videoUrl: VIDEOS.BACKPROP_INT,
            summary:
              'Geometric intuition for backpropagation: how cost gradients flow backward through weights, biases, and activations via the chain rule.',
            objectives: [
              'Trace local derivatives through addition, multiplication, and nonlinear activation gates.',
              'Diagnose vanishing gradients in saturated sigmoids vs ReLU/GELU activations.',
              'Verify custom autograd operations with finite-difference gradient checking.',
            ],
            keyTakeaways: [
              'Backpropagation caches forward activations to compute all parameter gradients in one backward pass.',
              'Addition gates distribute upstream gradients equally; multiply gates swap the other branch value.',
              'Zeroed gradients (`zero_grad`) prevent gradients from stacking across independent batches.',
              'Dead ReLUs or saturated sigmoids choke upstream gradient signal during deep training.',
            ],
            conceptNotes: [
              {
                heading: 'Chain Rule Local Gradient',
                body: 'Every node multiplies its upstream gradient by its local derivative.',
                codeSnippet: `# For z = x * y:
# dz/dx = y, dz/dy = x
grad_x += upstream_grad * y
grad_y += upstream_grad * x`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define the scalar training loss landscape across millions of network weights.',
                'Understand why perturbing weights one by one is hopelessly slow compared to backprop.',
                'Visualize how each neuron requests increases or decreases from upstream weights.',
                'Trace chain-rule derivatives backward from output logits to hidden layers.',
                'See why summing requests across training examples yields the stochastic gradient.',
                'Compare sigmoid saturation against GELU and SwiGLU activation behavior.',
                'Understand how LayerNorm and skip connections preserve clean backward flow.',
                'Connect backpropagation intuition directly to PyTorch autograd.',
              ],
              900
            ),
          },
        ],
      },
      {
        id: 'ai-mod-2',
        title: 'Module 2: Transformers, Attention & LLM Internals',
        description:
          'Master Query-Key-Value self-attention, causal masking, tokenization, pretraining, and post-training alignment.',
        lessons: [
          {
            id: 'ai-attention-mech',
            title: 'Multi-Head Self-Attention Step-by-Step',
            durationSec: 1560,
            videoUrl: VIDEOS.ATTENTION,
            summary:
              'Visual deep dive into Queries, Keys, Values, scaled dot-product attention, causal triangular masking, and multi-head parallel subspace mixing.',
            objectives: [
              'Compute `softmax((Q K^T) / sqrt(d_k)) V` and explain why dividing by `sqrt(d_k)` stabilizes gradients.',
              'Apply causal `-inf` upper-triangular masks so autoregressive tokens cannot peek ahead.',
              'Explain how KV caching accelerates autoregressive token decoding.',
            ],
            keyTakeaways: [
              'Scaling by `1 / sqrt(d_k)` prevents huge dot products from saturating softmax into tiny gradients.',
              'Causal masking sets future attention scores to `-inf` prior to softmax during training.',
              'Multi-head attention lets separate heads track syntax, coreference, and entity links simultaneously.',
              'During inference, caching prior Key and Value tensors reduces per-token work from O(N²) to O(N).',
            ],
            conceptNotes: [
              {
                heading: 'Scaled Causal Self-Attention',
                body: 'Mask upper-triangle future positions with `-inf` before applying softmax.',
                codeSnippet: `scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_k)
scores = scores.masked_fill(causal_mask == 0, float('-inf'))
weights = torch.softmax(scores, dim=-1)
out = weights @ V`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why static word embeddings struggle with context-dependent polysemy.',
                'Project token embeddings into Query, Key, and Value vectors per head.',
                'Measure contextual relevance via dot products between Queries and Keys.',
                'Scale dot products by sqrt(d_k) to preserve healthy softmax variance.',
                'Apply causal -inf masks so tokens attend only to current and preceding context.',
                'Update residual token embeddings by weighting Value projections.',
                'Run multiple specialized attention heads in parallel and concatenate outputs.',
                'Accelerate token-by-token generation using KV caches.',
              ],
              1560
            ),
          },
          {
            id: 'ai-transformers-arch',
            title: 'Transformer Architecture, Embeddings & Logits',
            durationSec: 1620,
            videoUrl: VIDEOS.TRANSFORMERS,
            summary:
              'Trace the complete Transformer pipeline from BPE tokenization and rotary/positional embeddings through alternating Attention and MLP blocks to temperature sampling.',
            objectives: [
              'Explain how BPE subword tokenization affects code, math, and non-English token budgets.',
              'Trace the residual stream across alternating Self-Attention and Feed-Forward MLP layers.',
              'Tune temperature, top-k, and top-p decoding for deterministic extraction vs creative generation.',
            ],
            keyTakeaways: [
              'LLMs predict probability distributions over subword tokens—not words or characters.',
              'Feed-forward MLP layers store factual associations while Attention routes context.',
              'Temperature = 0 (greedy) gives repeatable structured JSON extraction; higher temperatures boost diversity.',
              'Context windows cap total input + output tokens and scale attention KV memory.',
            ],
            conceptNotes: [
              {
                heading: 'Temperature & Top-P Decoding',
                body: 'Lower temperature sharpens high-probability tokens for reliable tool calls and structured output.',
                codeSnippet: `scaled_logits = logits / max(temperature, 1e-5)
probs = torch.softmax(scaled_logits, dim=-1)
next_token = torch.multinomial(probs, num_samples=1)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Break raw text into subword token IDs and lookup embedding vectors.',
                'Inject token order using positional and rotary embeddings (RoPE).',
                'Pass the residual stream cleanly through normalized Self-Attention blocks.',
                'Understand the Feed-Forward MLP expansion and contraction bottleneck.',
                'Repeat Transformer decoder blocks to build rich hierarchical representations.',
                'Unembed final hidden states into vocabulary-sized raw logits.',
                'Convert logits into token probabilities via softmax and temperature scaling.',
                'Control determinism and diversity with greedy, top-k, and nucleus top-p sampling.',
              ],
              1620
            ),
          },
          {
            id: 'ai-llm-deep-dive',
            title: 'Deep Dive into LLMs — Pretraining, RLHF & Reasoning',
            durationSec: 12660,
            videoUrl: VIDEOS.LLM_DEEP,
            summary:
              'Andrej Karpathy exhaustive 3.5-hour technical masterclass on the complete LLM lifecycle: web pretraining corpora, tokenization, SFT, RLHF, reasoning models, and tool use.',
            objectives: [
              'Distinguish base next-token predictors from instruction-tuned SFT and RL-aligned models.',
              'Explain hallucination mechanics and mitigate them with grounding, search, and verification.',
              'Design effective prompts that leverage chain-of-thought and tool-use compute budgets.',
            ],
            keyTakeaways: [
              'Pretraining compresses internet knowledge into weights; SFT teaches assistant conversation format.',
              'Reinforcement learning on verifiable rewards unlocks multi-step reasoning and self-correction.',
              'LLMs struggle with character-level tasks and exact arithmetic—offload those to Python/tools.',
              'Always give models explicit ground-truth context rather than relying on parametric memory.',
            ],
            conceptNotes: [
              {
                heading: 'LLM Training Stack Stages',
                body: 'Understand what each post-training stage adds so you know when to prompt, retrieve (RAG), or fine-tune.',
                codeSnippet: `# Stage 1: Pretraining -> Next-token prediction on trillions of tokens
# Stage 2: SFT -> Curated assistant dialogue demonstrations
# Stage 3: RLHF / RLVR -> Verifiable reasoning & preference optimization`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore how web-scale pretraining data is filtered, deduplicated, and tokenized.',
                'Understand BPE tokenization quirks on whitespace, numbers, and source code.',
                'Inspect base model completions vs helpful instruction-following behavior.',
                'Walk through Supervised Fine-Tuning (SFT) conversation templates and loss masking.',
                'See why hallucinations happen when models guess plausible continuations.',
                'Use web search, RAG, and code interpreters to ground model answers in real tools.',
                'Examine Reinforcement Learning from Verifiable Rewards and reasoning traces.',
                'Apply practical mental models to pick models, evals, and tool workflows.',
              ],
              12660
            ),
          },
        ],
      },
];
