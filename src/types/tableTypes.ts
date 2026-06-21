export interface TableState {
  name: string;
  nameError?: string;
  capacity: string;
  capacityError?: string;
  salonId: number | null;
  salonIdError?: string;
  description?: string;
  tableStatus: 0 | 1;
  isReservation: boolean;
  filesName: string | null;
}

export const initialTableState: TableState = {
  name: "",
  nameError: "",
  capacity: "",
  capacityError: "",
  salonId: null,
  salonIdError: "",
  description: "",
  tableStatus: 1,
  isReservation: true,
  filesName: null,
};
