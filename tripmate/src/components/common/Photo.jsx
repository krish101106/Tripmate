import fallback from "../../assets/hills.svg";
export default function Photo(props) {
  return (
    <img
      {...props}
      onError={(e) => {
        if (e.currentTarget.getAttribute("src") !== fallback)
          e.currentTarget.src = fallback;
      }}
    />
  );
}
