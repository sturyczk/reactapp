import { useState } from "react"
import { Button } from "../Components/Button"
import { StoreItem } from "../Components/StoreItem"

export function Page3() {
    
    const [showItem, setShowItem] = useState(false)

    const item1 = {title: "Bat", desc: "Baseball Bat", price: 50}

  return (
    <>
      <Button show = {showItem} setShow = {setShowItem}/>
      {showItem && <StoreItem item = {item1}/>}
    </>
  )
}