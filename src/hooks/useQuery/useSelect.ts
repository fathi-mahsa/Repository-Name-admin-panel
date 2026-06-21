import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useSelect = (itemId?: number) => {
  return useQuery({
    queryKey: ["select-item", itemId],
    queryFn: async () => {
      const token = cookiesHelper.get("token");
      const response = await axios.get(
        `https://api.hidigimenu.com/Sale/v1/Item/test1/Select/${itemId}`,
        {
          headers: {
            accept: "*/*",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.result;
    },
    enabled: !!itemId,
    refetchOnWindowFocus: false,
  });
};
