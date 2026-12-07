function NumberSource() {
  this.addOutput("value", "number");
  this.properties = { value: 0 };
  this.addWidget("number", "Value", 0, "value");
}
NumberSource.title = "Number";
NumberSource.prototype.onExecute = function() {
  this.setOutputData(0, this.properties.value);
};
LiteGraph.registerNodeType("io/number", NumberSource);

function Print() {
  this.addInput("value", 0); // 0 = any type
}
Print.title = "Print";
Print.prototype.onExecute = function() {
  console.log(this.getInputData(0));
};
LiteGraph.registerNodeType("io/print", Print);