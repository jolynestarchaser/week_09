import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="bg-red-500">
      <div className="flex-row">
        <ul>
          <li>Home</li>
          <li>Products</li>
          <li>Docs</li>
        </ul>
      </div>
      <div className="bg-white">
        <Outlet />
      </div>
    </div>
  );
}
