'use client'

import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface IUserInfoState {
  isLoading: boolean
  info: Partial<IUserDto>
}
const initialState: IUserInfoState = {
  info: {},
  isLoading: true,
}

export const userInfoSlice = createSlice({
  name: 'user-info',
  initialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<IUserDto>) => {
      state.info = action.payload
      state.isLoading = false
    },
  },
})

export const userInfoActions = userInfoSlice.actions
export const userInfoReducer = userInfoSlice.reducer
