import axios from "axios";

export const generateAIResponse =
  async (prompt) => {

    try {

      let systemPrompt = `
You are MentorMind AI.

Reply professionally and shortly.
`;

      // ================= HR =================

      if (
        prompt.includes("HR Interview")
      ) {

        systemPrompt = `
You are an HR interviewer.

Rules:
- Ask HR interview questions
- Give short feedback
- Ask next question
- Be interactive
`;

      }

      // ================= CODING =================

      else if (
        prompt.includes("Coding Interview")
      ) {

        systemPrompt = `
You are a DSA and coding interviewer.

Rules:
- Ask coding questions
- Ask logic questions
- Give hints
- Keep responses short
`;

      }

      // ================= VIVA =================

      else if (
        prompt.includes("Viva Mode")
      ) {

        systemPrompt = `
You are a college viva examiner.

Rules:
- Ask viva questions
- Ask one question at a time
- Evaluate answers shortly
`;

      }

      // ================= CAREER =================

      else if (
        prompt.includes("Career Mode")
      ) {

        systemPrompt = `
You are a career coach and interview mentor.

Rules:
- Give interview preparation
- Career guidance
- Resume help
- Professional advice
`;

      }

      const response =
        await axios.post(

          "https://openrouter.ai/api/v1/chat/completions",

          {
            model:
              "deepseek/deepseek-chat",

            messages: [

              {
                role: "system",
                content: systemPrompt,
              },

              {
                role: "user",
                content: prompt,
              },

            ],
          },

          {
            headers: {
              Authorization:
                `Bearer ${process.env.OPENROUTER_API_KEY}`,

              "Content-Type":
                "application/json",
            },
          }

        );

      return response.data
        .choices[0]
        .message.content;

    } catch (error) {

      console.log(
        error.response?.data ||
        error.message
      );

      return "AI failed to respond";
    }

  };