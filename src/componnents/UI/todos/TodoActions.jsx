import { RiDeleteBack2Line } from "react-icons/ri";
import { TbRefresh } from "react-icons/tb";
import { Button } from "../Button";

export const TodoActions = () => {
  return (
    <div>
      <Button>
        <TbRefresh />
      </Button>
      <Button>
        <RiDeleteBack2Line />
      </Button>
    </div>
  );
};
