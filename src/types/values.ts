export type Reference = {
  name: string;
  id: number | null;
};

export type Keybind =
  | "UP"
  | "DOWN"
  | "LEFT"
  | "RIGHT"
  | "SPACE"
  | "CTRL"
  | "ALT"
  | "SHIFT";
export type ShortRepeatInterval =
  | 50
  | 100
  | 150
  | 200
  | 250
  | 300
  | 350
  | 400
  | 450
  | 500;
export type LongRepeatInterval =
  | 0.5
  | 1
  | 1.5
  | 2
  | 2.5
  | 3
  | 3.5
  | 4
  | 4.5
  | 5
  | 5.5
  | 6
  | 6.5
  | 7
  | 7.5
  | 8
  | 8.5
  | 9
  | 9.5
  | 10
  | 10.5
  | 11
  | 11.5
  | 12
  | 12.5
  | 13
  | 13.5
  | 14
  | 14.5
  | 15
  | 15.5
  | 16
  | 16.5
  | 17
  | 17.5
  | 18
  | 18.5
  | 19
  | 19.5
  | 20
  | 20.5
  | 21
  | 21.5
  | 22
  | 22.5
  | 23
  | 23.5
  | 24
  | 24.5
  | 25
  | 25.5
  | 26
  | 26.5
  | 27
  | 27.5
  | 28
  | 28.5
  | 29
  | 29.5
  | 30;

export type ActionDelay =
  | 0.5
  | 1
  | 1.5
  | 2
  | 2.5
  | 3
  | 3.5
  | 4
  | 4.5
  | 5
  | 5.5
  | 6
  | 6.5
  | 7
  | 7.5
  | 8
  | 8.5
  | 9
  | 9.5
  | 10;
/*
0 : Acenar
1 : Mandar beijo
2 : Rir
3 : Curti!
4 : Desperto
5 : Inativo
6 : Sentar
7 : Levantar
8 : Deitar
10: Sinais
11: Dançar
*/
export type UserAction =
  | "wave"
  | "kiss"
  | "laugh"
  | "like"
  | "wakeUp"
  | "sleep"
  | "sit"
  | "stand"
  | "lay"
  | "sign"
  | "dance";

export type UserVariableAvailability =
  | "while_in_room"
  | "permanent"
  | "permanent_shared";

export type FurniVariableAvailability =
  | "while_room_active"
  | "permanent";

export type GlobalVariableAvailability =
  | "while_room_active"
  | "permanent"
  | "permanent_shared";
