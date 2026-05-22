import fs from "fs";

import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

import { generateAIResponse } from "../services/aiService.js";



export const uploadResume = async (
  req,
  res
) => {

  try {

    const filePath = req.file.path;

    const data = new Uint8Array(
      fs.readFileSync(filePath)
    );

    const pdf = await pdfjsLib.getDocument({
      data,
    }).promise;

    let text = "";

    for (
      let i = 1;
      i <= pdf.numPages;
      i++
    ) {

      const page = await pdf.getPage(i);

      const content =
        await page.getTextContent();

      const strings = content.items.map(
        (item) => item.str
      );

      text += strings.join(" ");
console.log(text);
    }

    const prompt = `
You are an expert AI Resume Analyzer and Interview Coach.

Analyze the following resume carefully.

Give response in this exact format:

# Candidate Summary
Write a short professional summary.

# Technical Skills
List detected technical skills.

# Strengths
Mention strong points in the resume.

# Weaknesses
Mention areas to improve.

# Interview Questions
Generate 5 personalized interview questions based on projects and skills.

# Career Suggestions
Give career improvement advice.

Resume Content:
${text}
`;

    const aiResponse =
      await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      response: aiResponse,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Resume processing failed",
    });

  }

};