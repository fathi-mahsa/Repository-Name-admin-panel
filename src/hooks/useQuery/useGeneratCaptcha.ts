import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useGenerateCaptcha = () => {
  return useQuery({
    queryKey: ["generateCaptcha"],
    queryFn: async () => {
      const response = await axios.get(
        "https://api.hidigimenu.com/Authentication/v1/Authentication/GenerateCaptcha",
        {
          headers: {
            accept: "*/*",
          },
        }
      );
      return response.data;
    },
    refetchOnWindowFocus: false,
  });
};
