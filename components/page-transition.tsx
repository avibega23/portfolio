import { ViewTransition, type ComponentProps, type ReactNode } from "react";
import { routeRiseEnter, routeRiseExit } from "@/lib/route-transition";

export function PageTransition({
  children,
  enter = routeRiseEnter,
  exit = routeRiseExit,
}: {
  children: ReactNode;
  enter?: ComponentProps<typeof ViewTransition>["enter"];
  exit?: ComponentProps<typeof ViewTransition>["exit"];
}) {
  return (
    <ViewTransition enter={enter} exit={exit} default="none">
      {children}
    </ViewTransition>
  );
}
