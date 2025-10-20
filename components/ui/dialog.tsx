"use client"
import * as React from "react"
export function Dialog({open,onOpenChange,children}:any){ return open? children: null }
export function DialogContent({children, className=""}:any){
  return <div>
    <div className="dialog-backdrop" onClick={()=>{}}/>
    <div className={"dialog-panel "+className}>{children}</div>
  </div>
}
export function DialogHeader({children}:any){ return <div className="mb-2">{children}</div> }
export function DialogTitle({children}:any){ return <h4 className="text-lg font-semibold">{children}</h4> }
export function DialogDescription({children, className=""}:any){ return <p className={"text-sm text-neutral-500 "+className}>{children}</p> }
export function DialogFooter({children}:any){ return <div className="mt-4 flex justify-end gap-2">{children}</div> }
