import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";
import {mockSubjects} from '../constants/mockSubjects.ts'
export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({resource,}: GetListParams):
      Promise<GetListResponse<TData>> => {

    if (resource !== "subjects") {
      return { data: [] as TData[], total: 0 };
    }

    return {
      data: mockSubjects as unknown as TData[],
      total: mockSubjects.length
    };
  },

  getOne: async () => {
    throw new Error("This function is not present in rock");
  },
  create: async () => {
    throw new Error("This function is not present in rock");
  },update: async ()  => {
    throw new Error("This function is not present in rock");
  },
  deleteOne: async ()  => {
    throw new Error("This function is not present in rock");
  },
getApiUrl:()=>''
}