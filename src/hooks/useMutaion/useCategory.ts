import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export interface CategoryRequest {
  totalCount: number;
  pageIndex: number;
  itemsPerPage: number;
  items: string[] | null;
  sortBy: string | null;
  sortOrder: 0 | 1;
}

export const useCategory = () => {
  return useMutation({
    mutationFn: async (data: CategoryRequest) => {
      const token = cookiesHelper.get("token");

      const response = await axios.post(
        "https://api.hidigimenu.com/Sale/v1/Category/test1/List",
        data,
        {
          headers: {
            Accept: "*/*",
            Authorization: `Bearer ${token}` ,
          },
        }
      );

      return response.data;
    },
  });
};
