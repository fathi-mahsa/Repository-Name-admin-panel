import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export interface RequestItemList {
  totalCount: number;
  pageIndex: number;
  itemsPerPage: number;
  items: string[] | null;
  sortBy: string | null;
  sortOrder: 0 | 1;
  menusId: number | null;
  categoriesId: number | null;
  barcodes: string | null;
  filter: string | null;
  isGoods: boolean | null;
  isProducts: boolean | null;
  isTopping: boolean | null;
  ids: number | null;
}

export const useItemList = () => {
  return useMutation({
    mutationFn: async (data: RequestItemList) => {
      const token = cookiesHelper.get("token");
      const response = await axios.post(
        "https://api.hidigimenu.com/Sale/v1/Item/test1/List",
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
