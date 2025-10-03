import { Link, Outlet } from "react-router-dom";
import MyNavbar from "../../components/navbar/Navbar";
import "./Articel.css";

function Articel() {
  return (
    <div className="articleWrapper">
      <MyNavbar />
      <h1>صفحه ی مقالات</h1>
      <hr />
      <div className="btnContainer">
       <Link to='/articel/php' className="linkBtn">php Articel</Link>
      <Link to='/articel/js' className="linkBtn">javascrept Articel</Link>
      <Link to='/articel/react' className="linkBtn">react Articel</Link>

      </div>
<hr />
<Outlet />
    </div>
  );
}
export default Articel;
