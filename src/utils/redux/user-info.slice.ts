'use client'

import { AxiosError } from 'axios'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface IUserInfoState {
  isLoading: boolean
  info: Partial<IUserDto>
  error?: AxiosError,
}
const initialState: IUserInfoState = {
  info: {},
  isLoading: true,
  error: undefined,
}

export const userInfoSlice = createSlice({
  name: 'user-info',
  initialState,
  reducers: {
    setError: (state, action: PayloadAction<AxiosError>) => {
      state.error = action.payload
      state.isLoading = false
    },
    setUserInfo: (state, action: PayloadAction<IUserDto>) => {
      state.info = action.payload
      state.isLoading = false
    },
    clear: (state) => {
      state.info = {}
      state.error = undefined
      state.isLoading = false
    }
  },
})

export const userInfoActions = userInfoSlice.actions
export const userInfoReducer = userInfoSlice.reducer
