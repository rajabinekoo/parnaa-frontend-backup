type Role = 'user' | 'assistant'

type ChatAction =
  | { type: 'SET'; payload: IChatHistory[] }
  | { type: 'ADD_USER_CHAT'; payload: IPromptReqDto }
  | { type: 'ADD_ASSISTANT_CHAT'; payload: IPromptResDto }

interface IChatHistory {
  role: Role
  content: string
}
