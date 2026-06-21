export interface ItemState {
  // * ----  GeneralForm ---- * //
  itemCode: string;
  name: string;
  nameError?: string;
  price: number;
  discountPrice: number;
  discountPercent?: number;
  afterDiscount?: number;
  packagingCost: number;
  buyPrice: number;
  taxPercent: number;
  barcodes: string[];
  barcodeInput: string;
  printersId: number | null;
  categoriesId: number | null;
  categoriesIdError?: string;
  unitId: number;
  unitIdError?: string;
  groupTopping: number[];
  isProducts: boolean;
  isGoods: boolean;
  isTopping: boolean;
  status: 0 | 1;
  description: string;

  // * ---- Warehouse Form ---- * //
  dailyInventory: number;
  fixDailyInventory: number;
  isInventory: boolean;

  // * ---- Others Form ---- * //
  lable: number;
  displayStatus: number;
  mealType: number;
  weekday: {
    id: number;
    name: string;
  }[];
  weekdays: number[];
  priority: number;
  preparationTime: number;
  discountAble: boolean;
  btnDisplay: boolean;
  tags: string[];

  //   *
  id?: number;
  touchAble: boolean;
  itemFiles: { fileName: string; fileType: number }[];
  parentId: number | null;
}

export const initialItemState: ItemState = {
  // * ----  GeneralForm ---- * //
  itemCode: "0000",
  name: "",
  nameError: "",
  price: 0,
  discountPrice: 0,
  discountPercent: 0,
  afterDiscount: 0,
  packagingCost: 0,
  buyPrice: 0,
  taxPercent: 10,
  barcodes: [],
  barcodeInput: "",
  printersId: null,
  categoriesId: null,
  categoriesIdError: "",
  unitId: 0,
  unitIdError: "",
  groupTopping: [],
  isProducts: true,
  isGoods: true,
  isTopping: true,
  status: 1,
  description: "",

  // * ---- Warehouse Form ---- * //
  dailyInventory: 50,
  fixDailyInventory: 50,
  isInventory: true,

  // * ---- Others Form ---- * //
  lable: 0,
  displayStatus: 0,
  mealType: 0,
  weekday: [
    { id: 0, name: "شنبه" },
    { id: 1, name: "یکشنبه" },
    { id: 2, name: "دوشنبه" },
    { id: 3, name: "سه شنبه" },
    { id: 4, name: "چهارشنبه" },
    { id: 5, name: "پنجشنبه" },
    { id: 6, name: "جمعه" },
  ],
  weekdays: [0, 1, 2, 3, 4, 5, 6],
  priority: 20,
  preparationTime: 20,
  discountAble: true,
  btnDisplay: true,
  tags: [],

  // *
  id: 0,
  touchAble: true,
  itemFiles: [],
  parentId: null,
};
