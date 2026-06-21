import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export interface SalonRequest {
  totalCount: number;
  pageIndex: number;
  itemsPerPage: number;
  items: string[] | null;
  sortBy: string | null;
  sortOrder: 0 | 1;
}

export const useSalon = () => {
  return useMutation({
    mutationFn: async (data: SalonRequest) => {
      const token = cookiesHelper.get("token");
      const response = await axios.post(
        "https://api.hidigimenu.com/Restaurant/v1/Salon/test1/List",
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
