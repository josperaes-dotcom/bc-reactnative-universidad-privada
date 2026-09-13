// src/navigation/types.ts

export type RootTabParamList = {
  Home: undefined;
  Enrollment: undefined;
};

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
  };
};
