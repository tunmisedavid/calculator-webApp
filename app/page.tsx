
import Calculator from "@/component/Calculator";
import History from "@/component/History";
import ModeToggle from "@/component/ModeToggle";

import { ToastContainer } from "react-toastify";

export default function Home() {
  
  return (
    <div className=" bg-background h-screen ">
      <ToastContainer />
      <h1 className=" text-foreground text-2xl xl:text-4xl text-center pt-25 xl:pt-15 font-bold">Welcome to the Calculator Web App</h1>
      <Calculator />
      <ModeToggle />
      <History />
    </div>
  );
}
