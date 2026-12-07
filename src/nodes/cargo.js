function Cargo() {
  this.addOutput("item", "string");
  this.properties = { item: "wood" };
  this.addWidget("string", "Cargo", "wood", "item");
}
Cargo.title = "Cargo Item";
Cargo.prototype.onExecute = function() {
  this.setOutputData(0, this.properties.item);
};

LiteGraph.registerNodeType("cargo/item", Cargo);