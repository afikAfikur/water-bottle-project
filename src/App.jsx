import { Suspense } from "react";
import "./App.css";
import Bottles from "./component/bottles/bottles";
const loaddata=async()=>{
const res=await fetch('botles.json');
return res.json()
}
const value=loaddata()
function App() {
  
  return <>
  <Suspense fallback="bottles are loading..">
    <Bottles value={value}></Bottles>
  </Suspense>
  </>;
}

export default App;
