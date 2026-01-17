"use client";

import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

const History = () => {
  const history = useSelector((state: RootState) => state.calculator.history);

  return (
    <Drawer>
      <DrawerTrigger className="text-foreground font-semibold border-2 p-1 px-6 absolute top-10 right-20">History</DrawerTrigger>
      <DrawerContent className="text-foreground">
        <DrawerHeader>
          <DrawerTitle>Calculation history</DrawerTitle>
        </DrawerHeader>
        {history.map((hist, i) => (
          <div key={i} className="pl-10 mb-1">
            <p>
              {hist.expression} = {hist.ans}
            </p>
          </div>
        ))}
      </DrawerContent>
    </Drawer>
  );
};

export default History;
