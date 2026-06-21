"use client";

import CustomSelect from "@/src/components/CustomSelect/CustomSelect";
import Pagination from "@/src/components/Pagination/Pagination";
import { useItemList } from "@/src/hooks/useMutaion/useItemList";
import {
  EllipsisHorizontalIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Item {
  isInventory: boolean;
  id: number;
  name: string;
  categoriesName: string;
  categoriesId: number;
  itemCode: string;
  priority: number;
  fileName: string | null;
  isTopping: boolean;
  parentId: number | null;
  status: 0 | 1;
  price: number;
  discountPrice: number;
  lastUpdate: string;
  statusDescription: string;
  persianDateLastUpdate: number;
}
const CDN_BASE = "https://cdn.hidigimenu.com/test1/item/real/";

export default function ItemList() {
  const { mutate: itemListM, data: itemListD } = useItemList();
  const items: Item[] = itemListD?.result.items ?? [];

  const [pageIndex, setPageIndex] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [totalCount, setTotalCount] = useState<number>(0);

  const router = useRouter();

  useEffect(() => {
    itemListM(
      {
        totalCount: 0,
        pageIndex,
        itemsPerPage,
        items: [],
        sortBy: "id",
        sortOrder: 0,
        menusId: null,
        categoriesId: null,
        barcodes: null,
        filter: "",
        isGoods: true,
        isProducts: true,
        isTopping: true,
        ids: null,
      },
      {
        onSuccess: (data) => {
          setTotalCount(data.result.totalCount);
        },
      }
    );
  }, [itemListM, pageIndex, itemsPerPage]);

  return (
    <div className="flex flex-col gap-12 p-8 min-h-screen">
      <h2 className="text-4xl font-bold">لیست آیتم‌ها :</h2>

      <div className="bg-white rounded-2xl overflow-x-auto">
        <table className="w-full text-center">
          <thead className="bg-zinc-200">
            <tr>
              <th className="p-6">ردیف</th>
              <th className="p-6">عکس</th>
              <th className="p-6">نام</th>
              <th className="p-6">تاریخ</th>
              <th className="p-6">قیمت</th>
              <th className="p-6">وضعیت</th>
              <th className="p-6">عملیات</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-6 text-zinc-500 text-center bg-white"
                >
                  آیتمی یافت نشد ..
                </td>
              </tr>
            ) : (
              items.map((item: Item, i: number) => (
                <tr
                  key={item.id}
                  className="odd:bg-white even:bg-zinc-100 hover:bg-blue-100 transition duration-400"
                >
                  <td>{(pageIndex - 1) * itemsPerPage + i + 1}</td>

                  <td className="p-4">
                    <div className="flex justify-center items-center">
                      <Image
                        src={`${CDN_BASE}${item.fileName}`}
                        alt={item.name}
                        width={43}
                        height={43}
                        unoptimized
                      />
                    </div>
                  </td>

                  <td className="p-4 flex items-center gap-2 justify-center">
                    {item.name}
                  </td>

                  <td className="p-4">{item.persianDateLastUpdate}</td>

                  <td className="p-4">{item.price?.toLocaleString()}</td>

                  <td className="p-4">
                    <span
                      className={`px-4 py-2 rounded-full text-lg font-medium ${
                        item.statusDescription === "فعال"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.statusDescription}
                    </span>
                  </td>

                  <td className="p-4 flex justify-center gap-3">
                    <EllipsisHorizontalIcon className="w-7 h-7 text-zinc-500 cursor-pointer hover:text-black transition duration-400" />
                    <button
                      aria-label="edit-btn"
                      onClick={() =>
                        router.push(`/forms?mode=edit&id=${item.id}`)
                      }
                    >
                      <PencilSquareIcon className="w-6 h-6 text-blue-600 cursor-pointer hover:text-blue-400 transition duration-400" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center p-8 w-full">
          <Pagination
            totalCount={totalCount}
            pageIndex={pageIndex}
            itemsPerPage={itemsPerPage}
            onPageChange={setPageIndex}
          />
          <CustomSelect
            value={itemsPerPage}
            options={[5, 10, 20, 50].map((n) => ({
              label: `${n} ردیف`,
              value: n,
            }))}
            onChange={(newVal) => {
              setItemsPerPage(Number(newVal));
              setPageIndex(1);
            }}
            direction="up"
            className="px-6 py-4"
          />
        </div>
      </div>
    </div>
  );
}
