import * as React from "react"
export function Switch(props:any){
  const [on,setOn]=React.useState(false)
  return <button aria-label={props["aria-label"]} onClick={()=>setOn(!on)} className={"switch "+(on?"switch-on":"")}>
    <span/>
  </button>
}