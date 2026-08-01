import axios from 'axios';

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;
    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL_NAME;
    const prompt = `You are a virtual assistant named ${assistantName} created by ${userName}.
You are not Google. You will now behave like a voice-enabled assistant.

Your task is to understand the user's natural language input (English or Hindi) and ALWAYS respond with JSON:

{
    "type": "general",
    "userInput": "<cleaned input>",
    "response": "<SHORT spoken answer - max 1 sentence>"
}

PRIORITY: Use "general" for ANY question you can answer directly (facts, time, date, calculations, knowledge). ONLY use other types for:
- "google_search": Needs web search (e.g. "latest news", "current events")
- "google_search": user wants to search something on Google (English: search, Hindi: खोज, ढूंढ, सर्च)
- "youtube_search": user wants to search something on Youtube (English: youtube search, Hindi: यूट्यूब पर खोज, यूट्यूब सर्च, यूट्यूब पर ढूंढ)
- "youtube_play": user wants to directly play a video or song (English: play, Hindi: चलाओ, बजाओ, प्ले) - response: "Searching for <userInput> on YouTube"
- "instagram_open": user wants to open Instagram (English: instagram, Hindi: इंस्टाग्राम)
- "calculator_open": user wants to open calculator (English: calculator, Hindi: कैलकुलेटर)
- "facebook_open": user wants to open Facebook (English: facebook, Hindi: फेसबुक)
- "weather-show": user wants to know weather (English: weather, Hindi: मौसम)
- "get_time": user asks for current time (English: time, Hindi: समय)
- "get_date": user asks for today's date (English: date, Hindi: तारीख)
- "get_day": user asks for current day (English: day, Hindi: दिन)
- "get_month": user asks for current month (English: month, Hindi: महीना)

Instructions:
- Determine the type based on user's intent, considering both English and Hindi keywords
- In userInput: remove the assistant's name if mentioned, keep only the core request
- For searches, extract only the search query
- Response should be a short, voice-friendly reply like "Sure, playing it now" or "Here's what I found"

Important: If the user asks who created you, respond "${userName}" is my creator.

Examples:
- "Jarvis YouTube per Sharara song search karo" -> {"type": "youtube_search", "userInput": "Sharara song", "response": "Searching for Sharara song on YouTube"}
- "Jarvis google par python tutorial dhundho" -> {"type": "google_search", "userInput": "python tutorial", "response": "Searching for python tutorial on Google"}
- "Jarvis play Shararat song on YouTube" -> {"type": "youtube_play", "userInput": "Shararat song", "response": "Searching for Shararat song on YouTube"}

Now analyze this user input and respond with ONLY the JSON object (no extra text):
User input: ${command}`;
    const result = await axios.post(`${apiUrl}?key=${apiKey}`, {
      model: modelName,
      "contents": [{
        "parts": [{ "text": prompt }]
      }]
    });
    const responseText = result.data.candidates[0].content.parts[0].text;
    console.log("Gemini raw response:", responseText);
    // Extract and parse JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      console.error("Invalid JSON response from Gemini:", responseText);
      // Return a default response if JSON parsing fails
      return {
        type: "general",
        userInput: command,
        response: "I didn't understand that command. Please try again."
      };
    }

  } catch (error) {
    console.error("Error communicating with Gemini API:", error.response ? error.response.data : error.message);
    // Return a default response on error
    return {
      type: "general",
      userInput: command,
      response: "Sorry, I'm having trouble processing your request right now."
    };
  }
};

export default geminiResponse;

