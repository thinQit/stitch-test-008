"use client";
import * as React from "react";

export function SpotlightCard({ children, className, ...props }: any) {
  return React.createElement("div", { className: className, ...props }, children);
}

