import axios from "axios";
const BASE_URL = "https://dit205-midterm.melivecode.com/api/";
export const request = async (url: string, method: string, data?: any) => {
  try {
    let contentType = "application/json";
    if (data instanceof FormData) {
      contentType = "multipart/form-data";
    }
    const res = await axios({
      url: BASE_URL + url,
      method: method,
      data: data,
      headers: {
        Accept: "application/json",
        "Content-Type": contentType,
      },
    });
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
