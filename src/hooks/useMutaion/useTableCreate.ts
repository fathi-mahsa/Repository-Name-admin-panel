import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { TableState } from "@/src/types/tableTypes";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const useTableCreate = () => {
  return useMutation({
    mutationFn: async (data: TableState) => {
      const token = cookiesHelper.get("token");
      const response = await axios.post(
        "https://api.hidigimenu.com/Restaurant/v1/Table/test1/Create",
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
