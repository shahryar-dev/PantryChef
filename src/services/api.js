

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const SPOONACULAR_API_KEY = process.env.EXPO_PUBLIC_SPOONACULAR_API_KEY;


const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const processPantryImage = async (base64Image) => {
  try {
    console.log("1. Sending image to Gemini...");
    const ingredientsString = await getIngredientsFromGemini(base64Image);
    
    if (!ingredientsString) {
      throw new Error("Could not identify any ingredients.");
    }

    console.log("2. Ingredients found:", ingredientsString);
    console.log("3. Fetching recipes from Spoonacular...");
    const recipes = await getRecipesFromSpoonacular(ingredientsString);
    
    console.log("4. Recipes fetched successfully!");
    return recipes;
    
  } catch (error) {
    console.error("❌ Pipeline Error:", error.message || error);
    throw error; 
  }
};

const getIngredientsFromGemini = async (base64Image, retries = 3) => {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  
  const payload = {
    contents: [{
      parts: [
        { text: "Identify the raw food ingredients in this image. Return ONLY a comma-separated list of the ingredients. Do not include packaging, brands, or conversational text. Example: eggs, milk, tomatoes, cheddar cheese." },
        { inline_data: { mime_type: "image/jpeg", data: base64Image } }
      ]
    }]
  };


  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      
      if (data.error) {
       
        if (data.error.code === 503 || data.error.message.includes("high demand")) {
          console.log(`⚠️ Gemini busy. Retrying in 2 seconds... (Attempt ${i + 1} of ${retries})`);
          await delay(2000); 
          continue; 
        }
        
        throw new Error(`Gemini API Error: ${data.error.message}`);
      }

      if (!data.candidates || data.candidates.length === 0) {
        throw new Error("Gemini didn't return any data. Check your API key or the image.");
      }

      
      return data.candidates[0].content.parts[0].text.trim();
      
    } catch (err) {
      
      if (i === retries - 1) {
        throw new Error("Gemini API is currently overloaded. Please try again in a few minutes.");
      }
    }
  }
};

const getRecipesFromSpoonacular = async (ingredients) => {
  const endpoint = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${encodeURIComponent(ingredients)}&number=5&apiKey=${SPOONACULAR_API_KEY}`;
  
  const response = await fetch(endpoint);
  const data = await response.json();

  if (data.status === 'failure' || data.code === 401) {
    throw new Error(`Spoonacular API Error: ${data.message}`);
  }

  return data; 
};