import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { ItemState } from "@/src/types/itemTypes";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const useItemCreate = () => {
  return useMutation({
    mutationFn: async (data: ItemState) => {
      const token = cookiesHelper.get("token");
      const response = await axios.post(
        "https://api.hidigimenu.com/Sale/v1/Item/test1/Create",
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
