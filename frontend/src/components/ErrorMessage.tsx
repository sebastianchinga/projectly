import type { PropsWithChildren } from "react";

export default function ErrorMessage({children}: PropsWithChildren) {
  return (
    <p className="text-red-500 font-bold text-xs mt-1">
        {children}
    </p>
  )
}
