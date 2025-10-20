"use client"
import * as React from "react"
const Ctx = React.createContext<any>(null)
export function Tabs({defaultValue, children, className=""}:any){
  const [value,setValue] = React.useState(defaultValue)
  return <Ctx.Provider value={{value,setValue}}><div className={className}>{children}</div></Ctx.Provider>
}
export function TabsList({children, className=""}:any){ return <div className={"tabs "+className}>{children}</div> }
export function TabsTrigger({value, children}:any){
  const ctx = React.useContext(Ctx)
  const active = ctx.value===value
  return <button className={"tab "+(active?"tab-active":"")} onClick={()=>ctx.setValue(value)}>{children}</button>
}
export function TabsContent({value, children}:any){
  const ctx = React.useContext(Ctx)
  if (ctx.value!==value) return null
  return <div>{children}</div>
}
