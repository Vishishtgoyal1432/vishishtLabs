import Image from "next/image";
import Hero from "@/components/sections/hero/Hero"
import Impression from "@/components/sections/Impression/Impression"
export default function Home() {
  return (<>
  <div className=" h-screen">
    <Hero/>
    <Impression/>


  </div>
  </>
 
  );
} 
