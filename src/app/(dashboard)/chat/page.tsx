const ChatPage: React.FC = () => {
  return (
    <main className="mx-auto container w-full h-[calc(100vh-72px)] flex flex-col items-center justify-center">
      <section className="text-center space-y-4">
        <p className="sm:text-lg md:text-xl font-semibold md:font-bold">
          سلام فلانی، چجوری میتونم کمکت کنم؟
        </p>
        <p className="text-small sm:text-md md:text-lg md:font-medium text-gray-600">
          سوالات خود را همینجا بپرسید. همچنین میتوانید با انتخاب یکی از گزینه
          های زیر سریع تر به پاسخ مورد نظر خود برسید.
        </p>
      </section>
    </main>
  )
}

export default ChatPage
