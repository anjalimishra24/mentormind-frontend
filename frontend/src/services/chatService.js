import api from "./api";



export const sendMessageToAI = async (
  message,
  chatId
) => {

  const token = localStorage.getItem("token");

  const response = await api.post(
    "/chat/send",
    {
      message,
      chatId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;

};



export const getChatHistory = async () => {

  const token = localStorage.getItem("token");

  const response = await api.get(
    "/chat/history",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;

};



export const getSingleChat = async (
  chatId
) => {

  const token = localStorage.getItem("token");

  const response = await api.get(
    `/chat/${chatId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;

};
export const uploadResume = async (
  file
) => {

  const token = localStorage.getItem("token");

  const formData = new FormData();

  formData.append("resume", file);

  const response = await api.post(
    "/resume/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type":
          "multipart/form-data",
      },
    }
  );

  return response.data;

};

export const deleteChat = async (
  chatId
) => {

  const token =
    localStorage.getItem("token");

  const response =
    await api.delete(
      `/chat/${chatId}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

  return response.data;

};