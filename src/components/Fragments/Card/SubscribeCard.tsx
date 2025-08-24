import Button from "../../Elements/Button";
import Heading from "../../Elements/Heading";
import Paragraph from "../../Elements/Paragraph";

export default function SubscribeCard() {
  return (
    <div className="w-full max-w-xl p-6 bg-other__extra rounded-xl flex gap-5">
      <img src="/images/warning.png" alt="subscribe-warning" className="h-full max-h-20 w-fit" />
      <div className="space-y-2 lg:space-y-4 flex flex-col">
        <Heading
          level="h3"
          className="leading-5 lg:leading-none text-base lg:text-2xl"
        >
          Saat ini anda belum berlangganan
        </Heading>
        <Paragraph
          className="text-xs lg:text-base"
        >
          Dapatkan Akses Tak Terbatas ke Ribuan Film dan Series Kesukaan Kamu!
        </Paragraph>
        <Button
          variant="secondary"
          boxSize="md"
          width="fit"
          className="lg:px-5.5 self-end text-xs lg:text-base mt-2"
        >
          Mulai Berlangganan
        </Button>
      </div>
    </div>
  )
}