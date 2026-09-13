// src/navigation/types.ts

export type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
    program: string;
    creditCost: number;
    availableSeats: number;
    active: boolean;
  };
};
