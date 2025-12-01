export const Buttons = ({ onClickHanlder, value, title }) => {
  return (
    <button onClick={onClickHanlder} value={value} className="btns">
      {title}
    </button>
  );
};
