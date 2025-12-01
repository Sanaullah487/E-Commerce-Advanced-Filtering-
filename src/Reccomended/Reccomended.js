import { Buttons } from "../component/Buttons";
import "./Reccomended.css";
export const Reccomended = ({ handleClick }) => {
  return (
    <>
      <div>
        <h2 className="recommended-title">Recommended</h2>
        <div className="recommended-flex">
          <Buttons onClickHanlder={handleClick} value="" title="All Products" />
          <Buttons onClickHanlder={handleClick} value="Nike" title="Nike" />
          <Buttons onClickHanlder={handleClick} value="Adidas" title="Adidas" />
          <Buttons onClickHanlder={handleClick} value="Puma" title="Puma" />
          <Buttons onClickHanlder={handleClick} value="Vans" title="Vans" />
        </div>
      </div>
    </>
  );
};
