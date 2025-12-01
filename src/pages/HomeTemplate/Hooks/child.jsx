import {memo} from "react"

const Child = () => {
    console.log("child");
  return (
    <div>child</div>
  )
}

export default memo(Child);