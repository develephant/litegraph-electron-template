const graph = new LGraph();
const canvas = new LGraphCanvas("#mycanvas", graph);

function resize() {
  canvas.resize(window.innerWidth, window.innerHeight);
}
resize();
window.addEventListener("resize", resize);

// Build a tiny demo graph
const src = LiteGraph.createNode("io/number");
src.pos = [100, 100];
graph.add(src);

const scale = LiteGraph.createNode("math/scale");
scale.pos = [350, 100];
graph.add(scale);

const out = LiteGraph.createNode("io/print");
out.pos = [600, 100];
graph.add(out);

src.connect(0, scale, 0);
scale.connect(0, out, 0);

graph.start();