import 'dotenv/config';
import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const BUNDLED_IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif']);

function resolveBundledPlatesDir(): string {
  return process.env.NODE_ENV === 'production'
    ? path.resolve(__dirname, 'dist', 'plates')
    : path.resolve(__dirname, 'public', 'plates');
}

app.use(express.json({ limit: '16mb' }));

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const blueprintSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'Concise, editorial title of the knowledge topic (3 to 7 words).',
    },
    subtitle: {
      type: Type.STRING,
      description: 'One crisp explanatory sentence framing how the system or concept works.',
    },
    domain: {
      type: Type.STRING,
      description: 'Subject domain in 1 to 2 words, e.g. Biology, Economics, Computing, History, Physics.',
    },
    readingTime: {
      type: Type.STRING,
      description: 'Estimated study duration, e.g. "4 min study".',
    },
    visualArchetype: {
      type: Type.STRING,
      enum: ['cycle', 'flow', 'layers', 'network'],
      description:
        'Best spatial visual layout: cycle for repeating loops/feedback, flow for sequential pipelines/causes, layers for hierarchical stacks/architecture, network for interconnected systems.',
    },
    summary: {
      type: Type.STRING,
      description: 'Clear 2-sentence conceptual synthesis suitable for an educational diagram overview.',
    },
    keyTakeaways: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Exactly 3 crisp, memorable takeaways from the material.',
    },
    nodes: {
      type: Type.ARRAY,
      description: 'Between 5 and 6 distinct core concepts/components forming the visual diagram.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: 'Short slug id like n1, n2, n3.' },
          label: { type: Type.STRING, description: 'Concise concept label (2 to 4 words max).' },
          shortRole: { type: Type.STRING, description: '2 to 3 word functional role subtitle.' },
          role: {
            type: Type.STRING,
            enum: ['core', 'input', 'process', 'output', 'regulator'],
          },
          definition: {
            type: Type.STRING,
            description: 'Precise, jargon-free 1 to 2 sentence definition.',
          },
          analogy: {
            type: Type.STRING,
            description: 'Vivid, concrete everyday analogy illustrating this concept.',
          },
          keyFact: {
            type: Type.STRING,
            description: 'A concrete quantitative fact, mechanism rule, or real-world anchor.',
          },
          misconception: {
            type: Type.STRING,
            description: 'One common misconception learners hold about this node.',
          },
          reality: {
            type: Type.STRING,
            description: 'The accurate conceptual reality that corrects the misconception.',
          },
        },
        required: [
          'id',
          'label',
          'shortRole',
          'role',
          'definition',
          'analogy',
          'keyFact',
          'misconception',
          'reality',
        ],
      },
    },
    edges: {
      type: Type.ARRAY,
      description: 'Between 5 and 8 directed relationships connecting valid node ids.',
      items: {
        type: Type.OBJECT,
        properties: {
          from: { type: Type.STRING, description: 'Source node id from nodes array.' },
          to: { type: Type.STRING, description: 'Target node id from nodes array.' },
          label: { type: Type.STRING, description: 'Short active verb phrase (2 to 4 words).' },
          flowType: {
            type: Type.STRING,
            enum: ['primary', 'feedback', 'catalytic'],
          },
        },
        required: ['from', 'to', 'label', 'flowType'],
      },
    },
    stages: {
      type: Type.ARRAY,
      description: 'Exactly 4 progressive guided learning stages walking through the diagram.',
      items: {
        type: Type.OBJECT,
        properties: {
          stageNumber: { type: Type.INTEGER },
          title: { type: Type.STRING, description: 'Stage title (3 to 6 words).' },
          narration: {
            type: Type.STRING,
            description: 'Bite-sized 2-sentence explanation of what happens in this stage.',
          },
          activeNodeIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Node ids highlighted during this stage.',
          },
          activeEdgeIndices: {
            type: Type.ARRAY,
            items: { type: Type.INTEGER },
            description: '0-based indices into edges array that animate during this stage.',
          },
          principleFormula: {
            type: Type.STRING,
            description: 'Short symbolic expression, rule, or equation summarizing this stage.',
          },
          systemStateLabel: {
            type: Type.STRING,
            description: '2 to 3 word stage status label, e.g. Energy Capture, Feedback Equilibrium.',
          },
        },
        required: [
          'stageNumber',
          'title',
          'narration',
          'activeNodeIds',
          'activeEdgeIndices',
          'principleFormula',
          'systemStateLabel',
        ],
      },
    },
    simulationVariable: {
      type: Type.OBJECT,
      description: 'One continuous real-world variable the learner can drag to see how the system responds.',
      properties: {
        name: { type: Type.STRING },
        unit: { type: Type.STRING },
        min: { type: Type.NUMBER },
        max: { type: Type.NUMBER },
        step: { type: Type.NUMBER },
        defaultValue: { type: Type.NUMBER },
        lowThreshold: { type: Type.NUMBER },
        highThreshold: { type: Type.NUMBER },
        lowLabel: { type: Type.STRING },
        nominalLabel: { type: Type.STRING },
        highLabel: { type: Type.STRING },
        lowEffect: { type: Type.STRING },
        nominalEffect: { type: Type.STRING },
        highEffect: { type: Type.STRING },
        outputMetricName: { type: Type.STRING },
        outputMetricUnit: { type: Type.STRING },
        curveShape: {
          type: Type.STRING,
          enum: ['saturating', 'exponential', 'bell', 'linear'],
        },
      },
      required: [
        'name',
        'unit',
        'min',
        'max',
        'step',
        'defaultValue',
        'lowThreshold',
        'highThreshold',
        'lowLabel',
        'nominalLabel',
        'highLabel',
        'lowEffect',
        'nominalEffect',
        'highEffect',
        'outputMetricName',
        'outputMetricUnit',
        'curveShape',
      ],
    },
    quiz: {
      type: Type.ARRAY,
      description: 'Exactly 3 scenario-based active recall questions testing genuine understanding.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          prompt: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exactly 4 distinct answer choices.',
          },
          correctIndex: { type: Type.INTEGER },
          explanation: { type: Type.STRING },
        },
        required: ['id', 'prompt', 'options', 'correctIndex', 'explanation'],
      },
    },
  },
  required: [
    'title',
    'subtitle',
    'domain',
    'readingTime',
    'visualArchetype',
    'summary',
    'keyTakeaways',
    'nodes',
    'edges',
    'stages',
    'simulationVariable',
    'quiz',
  ],
};

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

app.post('/api/illustrate', async (req, res) => {
  try {
    const rawContent = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
    const requestedArchetype =
      typeof req.body?.archetype === 'string' ? req.body.archetype : 'auto';
    const rawAttachments = Array.isArray(req.body?.attachments) ? req.body.attachments : [];

    const validAttachments: { name: string; mimeType: string; data: string }[] = [];
    for (const item of rawAttachments.slice(0, 3)) {
      if (
        item &&
        typeof item.mimeType === 'string' &&
        ALLOWED_MIME_TYPES.has(item.mimeType) &&
        typeof item.data === 'string' &&
        item.data.length > 0 &&
        item.data.length <= 14_000_000
      ) {
        validAttachments.push({
          name: typeof item.name === 'string' ? item.name : 'attachment',
          mimeType: item.mimeType,
          data: item.data,
        });
      }
    }

    if (rawContent.length < 10 && validAttachments.length === 0) {
      res.status(400).json({
        error:
          'Please enter a topic/notes (10+ characters) or attach a PDF, image, or text file to illustrate.',
      });
      return;
    }

    if (rawContent.length > 24000) {
      res.status(400).json({
        error: 'Input text is too long. Please keep pasted text under 24,000 characters.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in Settings > Secrets. Add a Gemini API key to generate custom knowledge illustrations.',
      });
      return;
    }

    const archetypeInstruction =
      requestedArchetype !== 'auto'
        ? `Use visualArchetype "${requestedArchetype}".`
        : 'Choose the most accurate visualArchetype (cycle, flow, layers, or network) for how this knowledge actually behaves.';

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
    for (const att of validAttachments) {
      parts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.data,
        },
      });
    }

    const textPrompt = rawContent
      ? `Transform the attached file(s) and/or source text into an interactive educational illustration blueprint faithfully grounded in the provided material.\n\n${archetypeInstruction}\n\nAdditional source text / focus:\n"""\n${rawContent}\n"""`
      : `Carefully read the attached file(s) and transform their core knowledge into an interactive educational illustration blueprint faithfully grounded in the material.\n\n${archetypeInstruction}`;

    parts.push({ text: textPrompt });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: { parts },
      config: {
        systemInstruction:
          'You are an expert scientific illustrator and instructional designer. Convert the provided documents, images, or notes into crystal-clear visual systems with 5 to 6 well-named concept nodes, accurate directional edges referencing exact node ids, 4 progressive learning stages with valid 0-based activeEdgeIndices, one meaningful interactive simulation variable (with min < lowThreshold < defaultValue < highThreshold < max), vivid everyday analogies, misconception-vs-reality pairs, and 3 high-signal active recall questions. Keep all labels concise so they render cleanly on a diagram canvas.',
        responseMimeType: 'application/json',
        responseSchema: blueprintSchema,
      },
    });

    const text = (response.text ?? '').trim();
    if (!text) {
      res.status(502).json({ error: 'The model returned an empty response. Please try again.' });
      return;
    }

    const parsed = JSON.parse(text);
    const validNodeIds = new Set<string>(
      Array.isArray(parsed.nodes) ? parsed.nodes.map((n: { id: string }) => n.id) : []
    );

    const sanitizedEdges = Array.isArray(parsed.edges)
      ? parsed.edges.filter(
          (e: { from: string; to: string }) =>
            validNodeIds.has(e.from) && validNodeIds.has(e.to) && e.from !== e.to
        )
      : [];

    const sanitizedStages = Array.isArray(parsed.stages)
      ? parsed.stages.map(
          (
            s: {
              stageNumber?: number;
              title?: string;
              narration?: string;
              activeNodeIds?: string[];
              activeEdgeIndices?: number[];
              principleFormula?: string;
              systemStateLabel?: string;
            },
            idx: number
          ) => ({
            stageNumber: idx + 1,
            title: s.title || `Stage ${idx + 1}`,
            narration: s.narration || '',
            activeNodeIds: Array.isArray(s.activeNodeIds)
              ? s.activeNodeIds.filter((id) => validNodeIds.has(id))
              : [],
            activeEdgeIndices: Array.isArray(s.activeEdgeIndices)
              ? s.activeEdgeIndices.filter(
                  (edgeIdx) =>
                    typeof edgeIdx === 'number' &&
                    edgeIdx >= 0 &&
                    edgeIdx < sanitizedEdges.length
                )
              : [],
            principleFormula: s.principleFormula || '',
            systemStateLabel: s.systemStateLabel || 'Active',
          })
        )
      : [];

    const sim = parsed.simulationVariable || {};
    const minVal = typeof sim.min === 'number' ? sim.min : 0;
    const maxVal = typeof sim.max === 'number' && sim.max > minVal ? sim.max : minVal + 100;
    const range = maxVal - minVal;
    const defaultVal =
      typeof sim.defaultValue === 'number' && sim.defaultValue >= minVal && sim.defaultValue <= maxVal
        ? sim.defaultValue
        : Math.round(minVal + range * 0.5);
    const lowThresh =
      typeof sim.lowThreshold === 'number' && sim.lowThreshold > minVal && sim.lowThreshold < maxVal
        ? sim.lowThreshold
        : Math.round(minVal + range * 0.3);
    const highThresh =
      typeof sim.highThreshold === 'number' && sim.highThreshold > lowThresh && sim.highThreshold < maxVal
        ? sim.highThreshold
        : Math.round(minVal + range * 0.75);

    const blueprint = {
      id: `custom-${Date.now()}`,
      title: parsed.title || 'Illustrated Concept',
      subtitle: parsed.subtitle || '',
      domain: parsed.domain || 'General',
      readingTime: parsed.readingTime || '4 min study',
      visualArchetype: ['cycle', 'flow', 'layers', 'network'].includes(parsed.visualArchetype)
        ? parsed.visualArchetype
        : 'flow',
      summary: parsed.summary || '',
      keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways.slice(0, 4) : [],
      createdAt: new Date().toISOString(),
      isBuiltIn: false,
      nodes: parsed.nodes || [],
      edges: sanitizedEdges,
      stages: sanitizedStages,
      simulationVariable: {
        name: sim.name || 'System Input',
        unit: sim.unit || '%',
        min: minVal,
        max: maxVal,
        step: typeof sim.step === 'number' && sim.step > 0 ? sim.step : Math.max(1, Math.round(range / 20)),
        defaultValue: defaultVal,
        lowThreshold: lowThresh,
        highThreshold: highThresh,
        lowLabel: sim.lowLabel || 'Constrained',
        nominalLabel: sim.nominalLabel || 'Nominal',
        highLabel: sim.highLabel || 'Elevated',
        lowEffect: sim.lowEffect || 'Reduced throughput across primary pathways.',
        nominalEffect: sim.nominalEffect || 'Balanced operation within optimal operating range.',
        highEffect: sim.highEffect || 'Accelerated feedback and elevated output demand.',
        outputMetricName: sim.outputMetricName || 'System Output',
        outputMetricUnit: sim.outputMetricUnit || '%',
        curveShape: ['saturating', 'exponential', 'bell', 'linear'].includes(sim.curveShape)
          ? sim.curveShape
          : 'saturating',
      },
      quiz: Array.isArray(parsed.quiz) ? parsed.quiz : [],
    };

    res.json({ blueprint });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate knowledge illustration.';
    console.error('[api/illustrate] Error:', message);
    res.status(500).json({
      error: message.includes('API_KEY')
        ? 'Invalid or missing Gemini API key. Please check Settings > Secrets.'
        : `Could not illustrate knowledge: ${message}`,
    });
  }
});

app.get('/api/plates', async (_req, res) => {
  const baseDir = resolveBundledPlatesDir();
  try {
    const entries = await fs.readdir(baseDir, { withFileTypes: true });
    const files: Array<{ fileName: string; url: string }> = [];

    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!BUNDLED_IMAGE_EXTS.has(ext)) continue;

      const resolved = path.resolve(baseDir, entry.name);
      if (!resolved.startsWith(baseDir + path.sep)) continue;

      files.push({
        fileName: entry.name,
        url: `/plates/${encodeURIComponent(entry.name)}`,
      });
    }

    res.json({ files });
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') {
      res.json({ files: [] });
      return;
    }
    console.error('[api/plates] Error listing bundled plates:', err);
    res.status(500).json({ error: 'Unable to list bundled visual plates.' });
  }
});

async function startServer() {
  const platesDir = resolveBundledPlatesDir();
  app.use('/plates', express.static(platesDir, { dotfiles: 'ignore', index: false }));

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*splat', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Clarion server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
