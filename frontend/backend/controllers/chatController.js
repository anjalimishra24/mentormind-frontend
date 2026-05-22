import Chat from "../models/Chat.js";

import { generateAIResponse } from "../services/aiService.js";



// SEND MESSAGE

export const sendMessage = async (
  req,
  res
) => {

  try {

    const { message, chatId } = req.body;

    let chat;

    // EXISTING CHAT
    if (chatId) {

      chat = await Chat.findById(chatId);

    }

    // NEW CHAT
    if (!chat) {

      chat = await Chat.create({
        user: req.user._id,
        title: message.substring(0, 30),
        messages: [],
      });

    }

    // SAVE USER MESSAGE
    chat.messages.push({
      sender: "user",
      text: message.replace(
  /Mode:.*?User Question:/,
  ""
),
    });

    // AI RESPONSE
    const aiReply =
      await generateAIResponse(message);

    // SAVE AI MESSAGE
    chat.messages.push({
      sender: "ai",
      text: aiReply,
    });

    await chat.save();

    res.status(200).json({
      reply: aiReply,
      chatId: chat._id,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};



// GET USER CHATS

export const getUserChats = async (
  req,
  res
) => {

  try {

    const chats = await Chat.find({
      user: req.user._id,
    }).sort({ updatedAt: -1 });

    res.status(200).json(chats);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};



// GET SINGLE CHAT

export const getSingleChat = async (
  req,
  res
) => {

  try {

    const chat = await Chat.findById(
      req.params.id
    );

    if (!chat) {

      return res.status(404).json({
        message: "Chat not found",
      });

    }

    res.status(200).json(chat);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

export const deleteChat = async (
  req,
  res
) => {

  try {

    await Chat.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Chat deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};