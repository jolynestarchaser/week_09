import { Link } from "react-router-dom";

export default function Docs() {
  return (
    <div className="text-center">
      <h1 className="font-bold mb-4 text-4xl">Docs Page</h1>
      <Link to="/docs">Go to Docs</Link>
    </div>
  );
}
