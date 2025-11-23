interface IChatHistoryResDto {
  conversation_id: string
  initial_message: string
  history: Array<IChatHistory>
}

interface IChatHistoryReqDto {
  object_key: string
}

interface IPromptReqDto {
  query: string
  conversation_id: string
}

interface IPromptResDto {
  answer: string
  context: string
  conversation_id: string
  debug_query_type: string
  debug_chat_history: string
  debug_standalone_query: string
}

interface IChatRefreshDto {
  conversation_id: string
}
