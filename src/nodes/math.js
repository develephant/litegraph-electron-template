function Add() {
  this.addInput("A", "number");
  this.addInput("B", "number");
  this.addOutput("A+B", "number");
}
Add.title = "Add";
Add.prototype.onExecute = function() {
  const a = this.getInputData(0) || 0;
  const b = this.getInputData(1) || 0;
  this.setOutputData(0, a + b);
};
LiteGraph.registerNodeType("math/add", Add);

function Scale() {
  this.addInput("x", "number");
  this.addOutput("out", "number");
  this.properties = { factor: 1 };
  this.addWidget("number", "Factor", 1, "factor");
}
Scale.title = "Scale";
Scale.prototype.onExecute = function() {
  const x = this.getInputData(0) || 0;
  this.setOutputData(0, x * this.properties.factor);
};
LiteGraph.registerNodeType("math/scale", Scale);