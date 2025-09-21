// userReducer.ts
export interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}

const initialState: User[] = [
  {
    id: 1,
    userName: "Nguyễn Văn Nam",
    gender: "Nam",
    dateBirth: "20/03/2003",
    address: "Thanh Xuân, Hà Nội",
  },
  {
    id: 2,
    userName: "Trần Thị Lan",
    gender: "Nữ",
    dateBirth: "15/05/2002",
    address: "Đống Đa, Hà Nội",
  },
];

interface Action {
  type: string;
  payload?: User;
}

export default function userReducer(
  state = initialState,
  action: Action
): User[] {
  switch (action.type) {
    case "ADD_USER":
      return [...state, action.payload!];
    default:
      return state;
  }
}
