# LiteGraph Nodes — Quick Reference

## 1. How LiteGraph is structured

| Piece | What it is |
|-------|------------|
| `LiteGraph` | The global registry/factory. You register node types here and create instances from string names. |
| `LGraph` | The data/execution model. Holds nodes, links, and the run loop. |
| `LGraphCanvas` | The visual editor. Handles rendering, pan, zoom, and mouse/keyboard interaction. |
| `LGraphNode` | One node instance on a graph. Has inputs, outputs, properties, and execution callbacks. |

## 2. Graph touch points

```javascript
const graph = new LGraph();
const canvas = new LGraphCanvas("#mycanvas", graph);

graph.start();      // begin continuous execution
graph.runStep();    // execute a single frame
graph.stop();       // stop execution

const n = LiteGraph.createNode("basic/const");
n.pos = [100, 100];
graph.add(n);
graph.remove(n);

const json = graph.serialize();
graph.configure(json);
```

`LGraph` event hooks:

```javascript
graph.onBeforeChange = (g, node) => { /* ... */ };
graph.onAfterChange  = (g, node) => { /* ... */ };
graph.onNodeAdded    = (node)     => { /* ... */ };
graph.onNodeRemoved  = (node)     => { /* ... */ };
graph.onConnectionChange = (node) => { /* ... */ };
graph.onAfterExecute = ()         => { /* ... */ };
```

`LGraphCanvas` event hooks:

```javascript
canvas.onNodeSelected     = (node)  => { /* ... */ };
canvas.onNodeDeselected   = (node)  => { /* ... */ };
canvas.onShowNodePanel    = (node)  => { /* ... */ };
canvas.onSelectionChange  = (nodes) => { /* ... */ };
```

## 3. How to add a node

### Add a built-in node

```javascript
const c = LiteGraph.createNode("basic/const");
c.pos = [100, 100];
c.setValue(4.5);
graph.add(c);
```

### Create and register a custom node

1. Define a constructor.
2. Call `addInput()` and `addOutput()`.
3. Add `properties`, `title`, `desc`, `color` if you want.
4. Implement `onExecute()`.
5. Register the class with `LiteGraph.registerNodeType()`.

```javascript
function MySum() {
  this.addInput("A", "number");
  this.addInput("B", "number");
  this.addOutput("A+B", "number");
}

MySum.title = "Sum";
MySum.desc  = "Adds two numbers";

MySum.prototype.onExecute = function() {
  const a = this.getInputData(0) || 0;
  const b = this.getInputData(1) || 0;
  this.setOutputData(0, a + b);
};

LiteGraph.registerNodeType("math/my_sum", MySum);
```

Then create it the same way as built-in nodes:

```javascript
const n = LiteGraph.createNode("math/my_sum");
n.pos = [200, 200];
graph.add(n);
```

## 4. Common node types and use cases

### Input -> Output (transform)

This is the standard pattern: read inputs, compute, write outputs.

```javascript
function Multiply() {
  this.addInput("x", "number");
  this.addInput("y", "number");
  this.addOutput("out", "number");
}

Multiply.prototype.onExecute = function() {
  const x = this.getInputData(0) || 0;
  const y = this.getInputData(1) || 0;
  this.setOutputData(0, x * y);
};

LiteGraph.registerNodeType("math/multiply", Multiply);
```

### Only output (source / generator)

No inputs; produces data each frame. Useful for constants, time, random numbers, file reads.

```javascript
function MyTime() {
  this.addOutput("ms", "number");
}

MyTime.title = "Time";
MyTime.prototype.onExecute = function() {
  this.setOutputData(0, performance.now());
};

LiteGraph.registerNodeType("basic/my_time", MyTime);
```

### Only input (sink / logger)

No outputs; consumes data. Useful for displays, logging, writing to files, sending network messages.

```javascript
function MyLog() {
  this.addInput("value", 0); // 0 = accepts any type
}

MyLog.title = "Log";
MyLog.prototype.onExecute = function() {
  console.log(this.getInputData(0));
};

LiteGraph.registerNodeType("basic/my_log", MyLog);
```

### Event / trigger

Use `LiteGraph.ACTION` for inputs and `LiteGraph.EVENT` for outputs. `onAction` runs when the input trigger fires, and `triggerSlot(index)` fires an output.

```javascript
function MyGate() {
  this.addInput("in", LiteGraph.ACTION);
  this.addOutput("out", LiteGraph.EVENT);
  this.mode = LiteGraph.ON_EVENT; // do not run onExecute every frame
}

MyGate.title = "Gate";
MyGate.prototype.onAction = function(action, param) {
  if (action === "in") {
    this.triggerSlot(0, param);
  }
};

LiteGraph.registerNodeType("events/gate", MyGate);
```

### Widget / property

Use `addWidget` to expose a value editor inside the node body. Access it through `this.properties`.

```javascript
function Scale() {
  this.addInput("x", "number");
  this.addOutput("out", "number");
  this.properties = { factor: 1 };
  this.addWidget("number", "Factor", 1, "factor");
}

Scale.prototype.onExecute = function() {
  const x = this.getInputData(0) || 0;
  this.setOutputData(0, x * this.properties.factor);
};

LiteGraph.registerNodeType("math/scale", Scale);
```

## 5. Useful built-in node types

| Type | Purpose |
|------|---------|
| `basic/const` | Fixed number output (source) |
| `basic/string` | Fixed string output (source) |
| `basic/boolean` | Fixed boolean output (source) |
| `basic/time` | Elapsed time (source) |
| `basic/watch` | Display input value (sink) |
| `basic/console` | Log to browser console (sink) |
| `math/operation` | Two-number arithmetic (transform) |
| `math/formula` | Custom expression (transform) |
| `math/condition` | Compare two values (transform) |
| `logic/and`, `logic/or`, `logic/not` | Boolean logic (transform) |
| `events/trigger`, `events/queue` | Event flow (event) |
| `graph/input`, `graph/output` | Subgraph I/O (transform) |

## 6. Connecting nodes

```javascript
const a = LiteGraph.createNode("basic/const");
const b = LiteGraph.createNode("basic/watch");

a.pos = [100, 100];
b.pos = [400, 100];

graph.add(a);
graph.add(b);

a.connect(0, b, 0); // output 0 of a -> input 0 of b
```

## 7. Minimal working example

```javascript
const graph = new LGraph();
const canvas = new LGraphCanvas("#mycanvas", graph);

const c = LiteGraph.createNode("basic/const");
c.pos = [100, 100];
c.setValue(42);
graph.add(c);

const w = LiteGraph.createNode("basic/watch");
w.pos = [400, 100];
graph.add(w);

c.connect(0, w, 0);
graph.start();
```
