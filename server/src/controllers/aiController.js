import askGPT from "../services/openaiService.js";
import askClaude from "../services/claudeService.js";

const generateAIResponse = async (req, res) => {
  const { prompt, model } = req.body;

  let response;

  if (model === "gpt") {
    response = await askGPT(prompt);
  } else if (model === "claude") {
    response = await askClaude(prompt);
  } else {
    return res.status(400).json({
      message: "Invalid model",
    });
  }

  res.json({
    success: true,
    model,
    response,
  });
};

export { generateAIResponse };