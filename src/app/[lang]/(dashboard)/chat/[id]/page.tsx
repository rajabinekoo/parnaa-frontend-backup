import { ChatProvider } from '@/providers/chat.provider'
import { ChatHistory } from '@/components/organisms/chat/history'

export default async function ChatPage({
  params,
}: IPageProps<ILangParam & { id: string }>) {
  const { id, lang } = await params

  return (
    <div className="container mx-auto max-w-[1300px] px-5pb-10">
      <ChatProvider fileId={id}>
        <ChatHistory />
      </ChatProvider>
    </div>
  )
}
