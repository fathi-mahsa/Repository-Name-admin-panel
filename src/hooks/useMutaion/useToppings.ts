import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export interface ToppingsRequest {
  totalCount: number;
  pageIndex: number;
  itemsPerPage: number;
  items: string[] | null;
  sortBy: string;
  sortOrder: 0 | 1;
}

export const useToppings = () => {
  return useMutation({
    mutationFn: async (data: ToppingsRequest) => {
      const token = cookiesHelper.get("token");
      const response = await axios.post(
        "https://api.hidigimenu.com/Sale/v1/Topping/test1/List",
        data,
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
