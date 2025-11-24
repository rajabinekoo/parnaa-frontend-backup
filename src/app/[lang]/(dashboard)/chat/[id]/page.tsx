import { ChatProvider } from '@/providers/chat.provider'
import { ChatPrompt } from '@/components/organisms/chat/prompt'
import { ChatHistory } from '@/components/organisms/chat/history'

export default async function ChatPage({
  params,
}: IPageProps<ILangParam & { id: string }>) {
  const { id, lang } = await params

  return (
    <div className="container mx-auto max-w-[900px] px-5 pb-10">
      <ChatProvider fileId={id}>
        <ChatHistory />
        <ChatPrompt />
      </ChatProvider>
    </div>
  )
}
