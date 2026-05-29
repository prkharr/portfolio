import { HeroScroll } from "@/components/hero-scroll";
import { ChatSection } from "@/components/chat-section";

export default function HeroPage() {
  return (
    <>
      <HeroScroll />
      <ChatSection id="chat" />
    </>
  );
}
