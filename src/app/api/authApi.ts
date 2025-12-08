import {createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';


export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Me'],
  endpoints: (builder) => ({
    getMe: builder.query({
      queryFn: async () => {
        return { data: null };
      },
      providesTags: ['Me'],
    })
  }),
})