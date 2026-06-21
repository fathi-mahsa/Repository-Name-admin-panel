import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useMealType = () => {
  return useQuery({
    queryKey: ["meal-type"],
    queryFn: async () => {
      const token = cookiesHelper.get("token");

      const response = await axios.get(
        "https://api.hidigimenu.com/Sale/v1/Item/test1/MealType",
        {
          headers: {
            Accept: "*/*",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;
    },
  });
};
