import Landing from "@/components/modules/home/Landing";
import Galleries from "./@galleries/page";
import Colleges from "./@colleges/page";
import Research from "./@researchs/page";

export default function Home() {
  return (
    <>
      <Landing />
      <Colleges />
      <Galleries />
      <Research />
      
    </>
  );
}
