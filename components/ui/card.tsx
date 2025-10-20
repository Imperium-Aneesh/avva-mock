import * as React from "react"
export function Card({ className="", ...props }: any){ return <div className={"card "+className} {...props}/> }
export function CardHeader({ className="", ...props }: any){ return <div className={"p-4 pb-0 "+className} {...props}/> }
export function CardTitle({ className="", ...props }: any){ return <h3 className={"text-base font-semibold "+className} {...props}/> }
export function CardDescription({ className="", ...props }: any){ return <p className={"text-sm text-neutral-500 "+className} {...props}/> }
export function CardContent({ className="", ...props }: any){ return <div className={"p-4 "+className} {...props}/> }
export function CardFooter({ className="", ...props }: any){ return <div className={"p-4 pt-0 flex gap-2 "+className} {...props}/> }
