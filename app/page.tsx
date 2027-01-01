import FloatingNav from "@/components/FloatingNav";
import Footer from "@/components/Footer";
import Rsvp from "@/components/Rsvp";
import DigitalGift from "@/components/DigitalGift";
import LoveStory from "@/components/LoveStory";
import EventDetail from "@/components/EventDetail";
import Countdown from "@/components/Countdown";
import Hero from "@/components/Hero";
import Cover from "@/components/Cover";
import InvitationProvider from "@/components/InvitationProvider";

export default function Home() {
  return (
    <InvitationProvider>
      <Cover />
      <main className="pb-28">
        <Hero />
        <Countdown />
        <EventDetail />
        <LoveStory />
        <DigitalGift />
        <Rsvp />
        <Footer />
      </main>
      <FloatingNav />
    </InvitationProvider>
  );
}
