"use client";

import React, { useEffect } from "react";
import Input from "@/src/components/Input/Input";
import CustomSelect from "@/src/components/CustomSelect/CustomSelect";
import { ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { usePrinter } from "@/src/hooks/useMutaion/usePrinter";
import ToggleSwitch from "@/src/components/ToggleSwitch/ToggleSwitch";
import { useUnits } from "@/src/hooks/useMutaion/useUnits";
import { useCategory } from "@/src/hooks/useMutaion/useCategory";
import { useToppings } from "@/src/hooks/useMutaion/useToppings";
import { updateSelectValue } from "@/src/helper/updaterHelper";
import { ItemState } from "@/src/types/itemTypes";

interface GeneralFormProps {
  formState: ItemState;
  setFormState: React.Dispatch<React.SetStateAction<ItemState>>;
}

function GeneralForm({ formState, setFormState }: GeneralFormProps) {
  const { mutate: printerM, data: printerD } = usePrinter();
  const printers: { name: string; id: number }[] =
    printerD?.result?.items ?? [];
  const { mutate: unitM, data: unitD } = useUnits();
  const units: { name: string; id: number }[] = unitD?.result?.items ?? [];
  const { mutate: categoryM, data: categoryD } = useCategory();
  const categories: { name: string; id: number }[] =
    categoryD?.result?.items ?? [];
  const { mutate: toppingM, data: toppingD } = useToppings();
  const toppings: { name: string; id: number }[] =
    toppingD?.result?.items ?? [];

  useEffect(() => {
    printerM({
      totalCount: 0,
      pageIndex: 0,
      itemsPerPage: 0,
      items: [],
      sortBy: "id",
      sortOrder: 0,
    });
  }, [printerM]);

  useEffect(() => {
    unitM({
      totalCount: 0,
      pageIndex: 0,
      itemsPerPage: 0,
      items: [],
      sortBy: "id",
      sortOrder: 0,
    });
  }, [unitM]);

  useEffect(() => {
    categoryM({
      totalCount: 0,
      pageIndex: 0,
      itemsPerPage: 0,
      items: [],
      sortBy: "id",
      sortOrder: 0,
    });
  }, [categoryM]);

  useEffect(() => {
    toppingM({
      totalCount: 0,
      pageIndex: 0,
      itemsPerPage: 0,
      items: [],
      sortBy: "id",
      sortOrder: 0,
    });
  }, [toppingM]);

  const calcPrice =
    (key: "price" | "discountPrice" | "discountPercent") => (value: number) => {
      setFormState((prev) => {
        const price = Math.max(key === "price" ? value : prev.price, 0);
        const percent = Math.min(
          Math.max(
            key === "discountPercent" ? value : (prev.discountPercent ?? 0),
            0,
          ),
          100,
        );

        const discountPrice =
          key === "discountPrice"
            ? Math.min(value, price)
            : Math.round((price * percent) / 100);

        const discountPercent =
          key === "discountPercent"
            ? percent
            : price === 0
              ? 0
              : Math.min(Math.round((discountPrice / price) * 100), 100);

        return {
          ...prev,
          price,
          discountPrice,
          discountPercent,
          afterDiscount: price - discountPrice,
        };
      });
    };

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <Input label="کد آیتم" mark=" *" disabled value={formState.itemCode} />

        <div className="lg:col-span-2">
          <Input
            label="نام آیتم"
            mark=" *"
            value={formState.name}
            onChange={(e) => {
              updateSelectValue(setFormState, "name", e.target.value);
              updateSelectValue(setFormState, "nameError", "");
            }}
            placeholder="نام آیتم را وارد کنید"
            error={formState.nameError}
          />
        </div>

        <CustomSelect
          label="چاپگر آشپزخانه"
          value={formState.printersId}
          icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
          onChange={(value) =>
            updateSelectValue(setFormState, "printersId", value)
          }
          placeholder="انتخاب کنید"
          options={printers.map((p) => ({
            label: p.name,
            value: p.id,
          }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <CustomSelect
          label="دسته بندی"
          mark=" *"
          icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
          value={formState.categoriesId}
          onChange={(value) => {
            updateSelectValue(setFormState, "categoriesId", value);
            setFormState((prev) => ({ ...prev, categoriesIdError: "" }));
          }}
          options={(categories || []).map((c) => ({
            label: c.name,
            value: c.id,
          }))}
          placeholder="انتخاب کنید"
          error={formState.categoriesIdError}
        />

        <CustomSelect
          label="واحد"
          mark=" *"
          icon={<XMarkIcon className="w-6 h-6 text-gray-500" />}
          value={formState.unitId}
          onChange={(value) => updateSelectValue(setFormState, "unitId", value)}
          options={(units || []).map((u) => ({
            label: u.name,
            value: u.id,
          }))}
        />

        <CustomSelect
          multiple
          label="انتخاب افزودنی"
          icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
          value={formState.groupTopping}
          onChange={(value) =>
            updateSelectValue(setFormState, "groupTopping", value)
          }
          options={toppings.map((t) => ({ label: t.name, value: t.id }))}
          placeholder="انتخاب کنید"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <Input
          label="قیمت فروش"
          icon="ریال"
          value={formState.price.toLocaleString()}
          onChange={(e) =>
            calcPrice("price")(+e.target.value.replace(/,/g, ""))
          }
        />
        <Input
          label="مبلغ تخفیف"
          icon="ریال"
          value={formState.discountPrice.toLocaleString()}
          onChange={(e) =>
            calcPrice("discountPrice")(+e.target.value.replace(/,/g, ""))
          }
        />
        <Input
          label="درصد تخفیف"
          icon={<span className="text-2xl">%</span>}
          value={formState.discountPercent?.toLocaleString()}
          onChange={(e) =>
            calcPrice("discountPercent")(+e.target.value.replace(/,/g, ""))
          }
        />
        <Input
          label="بعد از تخفیف"
          icon="ریال"
          value={formState.afterDiscount?.toLocaleString()}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <Input
          label="هزینه بسته بندی"
          icon="ریال"
          value={formState.packagingCost.toLocaleString()}
          onChange={(e) =>
            updateSelectValue(
              setFormState,
              "packagingCost",
              Number(e.target.value.replace(/,/g, "")),
            )
          }
        />
        <Input
          label="قیمت خرید"
          icon="ریال"
          value={formState.buyPrice.toLocaleString()}
          onChange={(e) =>
            updateSelectValue(
              setFormState,
              "buyPrice",
              Number(e.target.value.replace(/,/g, "")),
            )
          }
        />
        <Input
          label="درصد مالیات"
          icon={<span className="text-2xl">%</span>}
          value={formState.taxPercent.toLocaleString()}
          onChange={(e) =>
            updateSelectValue(
              setFormState,
              "taxPercent",
              Number(e.target.value.replace(/,/g, "")),
            )
          }
        />
      </div>

      <div>
        <Input
          label="بارکد"
          value={formState.barcodeInput}
          onChange={(e) =>
            updateSelectValue(setFormState, "barcodes", e.target.value)
          }
          placeholder="بارکد را وارد کنید"
        />
      </div>

      <div>
        <label htmlFor="description" className="font-semibold text-lg">
          توضیحات
        </label>
        <textarea
          id="description"
          value={formState.description}
          onChange={(e) =>
            updateSelectValue(setFormState, "description", e.target.value)
          }
          className="w-full h-40 p-4 rounded-xl resize-none border-2 border-gray-300 bg-gray-300 outline-none focus:border-blue-500"
          placeholder="توضیحات را وارد کنید"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <ToggleSwitch
          label="محصول"
          value={formState.isProducts}
          onChange={(val) => updateSelectValue(setFormState, "isProducts", val)}
        />
        <ToggleSwitch
          label="کالا"
          value={formState.isGoods}
          onChange={(val) => updateSelectValue(setFormState, "isGoods", val)}
        />
        <ToggleSwitch
          label="افزودنی"
          value={formState.isTopping}
          onChange={(val) => updateSelectValue(setFormState, "isTopping", val)}
        />
        <ToggleSwitch
          label="وضعیت"
          value={formState.status}
          onChange={(val) => updateSelectValue(setFormState, "status", val)}
        />
      </div>
    </div>
  );
}

export default GeneralForm;
