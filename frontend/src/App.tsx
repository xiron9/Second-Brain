import {Button} from "./components/Button"
import { PlusIcon } from "./icons/plusicon"
import { Card } from "./components/Card"
import { Sidebar } from "./components/Sidebar"
//import { PlusIcon } from "./icons/plusicon"
const App = () => {
 return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 flex-1 p-4">
        <div className="flex justify-end gap-4 mb-4">
          <Button
            startIcon={<PlusIcon />}
            variant="primary"
            size="medium"
            title="Share"
          />

          <Button
            startIcon={<PlusIcon />}
            variant="secondary"
            size="medium"
            title="Add content"
          />
        </div>

        <Card title="My Card" />
      </div>
    </div>
  );
};
export default App
