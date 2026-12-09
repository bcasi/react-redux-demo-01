import { useDispatch, useSelector } from "react-redux";
import { buyCake } from "../redux/index";

function HooksCakeContainer() {
  const numOfCakes = useSelector((state) => state.numOfCakes);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Redux Hooks</h1>
      <h2>Number of cakes -{numOfCakes}</h2>
      <button onClick={() => dispatch(buyCake())}>Buy a cake</button>
    </div>
  );
}

export default HooksCakeContainer;
