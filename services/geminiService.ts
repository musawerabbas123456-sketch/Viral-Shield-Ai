
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, VideoFrame, AccountAnalysisResult, TrendIntel, GrowthLabResult } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeVideo(frames: VideoFrame[], duration: number, script?: string): Promise<AnalysisResult> {
    const model = 'gemini-3-flash-preview';
    const imageParts = frames.map(frame => ({
      inlineData: { mimeType: 'image/jpeg', data: frame.base64.split(',')[1] }
    }));

    const prompt = `Act as a Senior TikTok Policy Analyst. Analyze these ${frames.length} video frames and the script: "${script || 'No script provided'}".
    Assess:
    1. Safety violations (Community Guidelines).
    2. Ad-suitability for the Creator Rewards Program (CRP).
    3. Shadowban risks from specific vocabulary.
    
    Return the result in JSON format.`;

    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: prompt }, ...imageParts] }],
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallRiskScore: { type: Type.NUMBER },
              adSuitabilityScore: { type: Type.NUMBER },
              disqualificationChance: { type: Type.NUMBER },
              verdict: { type: Type.STRING },
              violations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    description: { type: Type.STRING },
                    riskLevel: { type: Type.STRING },
                    suggestion: { type: Type.STRING }
                  }
                }
              },
              scriptAudit: {
                type: Type.OBJECT,
                properties: {
                  flaggedWords: { type: Type.ARRAY, items: { type: Type.STRING } },
                  alternatives: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { original: { type: Type.STRING }, safe: { type: Type.STRING } } } }
                }
              }
            },
            required: ['overallRiskScore', 'adSuitabilityScore', 'disqualificationChance', 'verdict', 'violations']
          }
        }
      });
      return { 
        ...JSON.parse(response.text), 
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now() 
      };
    } catch (error) { throw new Error("Neural analysis failed. Ensure API key is valid."); }
  }

  async analyzeAccount(handle: string): Promise<AccountAnalysisResult> {
    const model = 'gemini-3-flash-preview';
    const prompt = `Deep-dive audit for TikTok handle: ${handle}. 
    Use Google Search to find current stats (followers, views, engagement). 
    Determine the "Golden Hours" for posting based on their specific niche audience and common peak activity times.`;
    
    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { 
          tools: [{ googleSearch: {} }],
          responseMimeType: 'application/json' 
        }
      });
      return JSON.parse(response.text);
    } catch (e) { throw new Error("Account audit inaccessible."); }
  }

  async fetchTrends(niche: string): Promise<TrendIntel> {
    const model = 'gemini-3-flash-preview';
    const prompt = `Trend analysis for "${niche}" on TikTok. Identify trending hashtags, viral hooks, and what top competitors are currently doing. Locate content gaps.`;
    
    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { tools: [{ googleSearch: {} }], responseMimeType: 'application/json' }
      });
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((c: any) => ({ title: c.web?.title || 'TikTok Intel', uri: c.web?.uri || '' })) || [];
      return { ...JSON.parse(response.text), sources };
    } catch (e) { throw new Error("Trend scan failed."); }
  }

  async generateGrowthPlan(niche: string, problem?: string): Promise<GrowthLabResult> {
    const model = 'gemini-3-pro-preview';
    const prompt = `Create a viral growth lab result for niche: "${niche}". Issue provided: "${problem || 'New creator / Low views'}".
    Include:
    1. 3 Retention-engineered scripts.
    2. Diagnosis for "200-view jail".
    3. Step-by-step recovery plan.
    4. Optimal technical phone config.
    5. A highly descriptive AI prompt for a thumbnail that would stop a scroll.`;

    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: { 
          responseMimeType: 'application/json',
          thinkingConfig: { thinkingBudget: 20000 } 
        }
      });
      const data = JSON.parse(response.text);

      const imageResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ text: `Masterpiece cinematic TikTok thumbnail for ${niche} niche: ${data.visualConceptPrompt}. Ultra high resolution, 9:16 aspect ratio.` }],
        config: { imageConfig: { aspectRatio: "9:16" } }
      });

      let base64Image = '';
      for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          base64Image = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      return { ...data, thumbnailUrl: base64Image };
    } catch (e) { throw new Error("Growth synthesis interrupted."); }
  }

  async generateOrientationVideo(onProgress: (step: string) => void): Promise<string> {
    onProgress("Initiating Veo 3.1 Fast Render...");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: 'A cinematic, futuristic montage of a digital shield, data streams, and viral video elements. High-tech, neon aesthetic, 16:9 aspect ratio.',
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      onProgress("Processing Neural Frames...");
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Video generation failed.");
    
    return `${downloadLink}&key=${process.env.API_KEY}`;
  }
}
