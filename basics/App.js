const parent = React.createElement("div", { className: "parent" }, [
  React.createElement("div", { className: "children" }, [
    React.createElement("h1", {}, "i am h1"),
    React.createElement("h2", {}, "i am h2"),
  ]),
  React.createElement("div", { className: "children2" }, [
    React.createElement("h1", {}, "i am h1"),
    React.createElement("h2", {}, "i am h2"),
  ]),
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
