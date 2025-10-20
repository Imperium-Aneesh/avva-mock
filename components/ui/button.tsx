import * as React from "react"
export function Button({ className="", variant="default", ...props }: any) {
  const base = "btn " + (variant==="outline"?"":"btn-primary") + " " + className
  return <button className={base} {...props} />
}
