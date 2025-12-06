import OpenAI from 'openai';
import * as chrono from 'chrono-node';

// Lazy-load Groq client to ensure env vars are loaded
let groq = null;
const getGroqClient = () => {
  if (!groq) {
    groq = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: 'https://api.groq.com/openai/v1',
    });
  }
  return groq;
};

/**
 * Parse voice transcript into structured task data using Groq AI
 * @param {string} transcript - The voice transcript to parse
 * @returns {Promise<Object>} Parsed task data
 */
export const parseVoiceInput = async (transcript) => {
  try {
    const systemPrompt = `You are an AI assistant that extracts structured task information from natural language input.

Extract the following information from the user's input:
1. title: The main task description (required, string, max 200 chars)
2. description: Any additional details (optional, string)
3. priority: One of "Low", "Medium", "High", or "Urgent" (default: "Medium")
4. dueDate: Extract date/time information (return as ISO 8601 string, or null if not mentioned)
5. status: One of "To Do", "In Progress", or "Done" (default: "To Do")

Priority keywords:
- "urgent", "critical", "asap" -> Urgent
- "high priority", "important" -> High
- "low priority", "when possible" -> Low
- default -> Medium

Return ONLY a valid JSON object with these exact keys: title, description, priority, dueDate, status.
Do not include any markdown formatting or code blocks, just the raw JSON.`;

    const userPrompt = `Extract task information from this input: "${transcript}"`;

    const completion = await getGroqClient().chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const aiResponse = completion.choices[0].message.content.trim();

    // Remove markdown code blocks if present
    const jsonString = aiResponse
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    let parsedData = JSON.parse(jsonString);

    // If AI couldn't extract a due date, try chrono-node as fallback
    if (!parsedData.dueDate) {
      const chronoResults = chrono.parse(transcript);
      if (chronoResults.length > 0) {
        parsedData.dueDate = chronoResults[0].start.date().toISOString();
      }
    }

    // Ensure required fields
    if (!parsedData.title || parsedData.title.trim() === '') {
      parsedData.title = transcript.substring(0, 200);
    }

    // Set defaults
    parsedData.description = parsedData.description || '';
    parsedData.priority = parsedData.priority || 'Medium';
    parsedData.status = parsedData.status || 'To Do';
    parsedData.dueDate = parsedData.dueDate || null;

    return {
      success: true,
      data: parsedData,
    };
  } catch (error) {
    console.error('Error parsing voice input:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      status: error.status,
      code: error.code,
    });

    // Fallback: return basic structure with transcript as title
    return {
      success: false,
      error: error.message,
      data: {
        title: transcript.substring(0, 200),
        description: '',
        priority: 'Medium',
        status: 'To Do',
        dueDate: null,
      },
    };
  }
};
