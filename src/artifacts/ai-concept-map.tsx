import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import dagre from 'dagre';
import {
  Home,
  Sparkles,
  Clock,
  ZoomIn,
  ZoomOut,
  Maximize2,
  BookOpen,
  ChevronRight,
  X,
  Network,
  Info,
  Target,
  Layers,
  GitBranch
} from 'lucide-react';

type ConceptNode = {
  id: string;
  label: string;
  category: 'doctrine' | 'heresy' | 'council' | 'person' | 'scripture' | 'concept';
  x: number;
  y: number;
  description: string;
  detail: string;
  assessmentScore?: number;
  connections: string[];
};

type ConceptNodeData = Omit<ConceptNode, 'x' | 'y'>;

type Connection = {
  from: string;
  to: string;
  label: string;
  type: 'affirms' | 'corrects' | 'develops' | 'opposes' | 'supports';
};

const nodeData: ConceptNodeData[] = [
  // Central doctrine
  {
    id: 'hypostatic-union',
    label: 'Hypostatic Union',
    category: 'doctrine',
    description: 'The union of two natures — divine and human — in the one Person (hypostasis) of the Logos.',
    detail: 'The central Christological doctrine: Jesus Christ is one Person possessing two complete, undiminished natures. The divine nature and human nature are united "without confusion, without change, without division, without separation" (Chalcedon, 451 AD). The single subject of both natures is the eternal Son of God.\n\nThis doctrine answers the fundamental question: Who is Jesus Christ? Neither merely God appearing as human, nor merely a human elevated to divine status, but the eternal God who genuinely became human while remaining fully God.',
    assessmentScore: 62,
    connections: ['chalcedon', 'communicatio', 'enhypostasis', 'two-natures', 'theotokos']
  },
  // Councils
  {
    id: 'chalcedon',
    label: 'Council of Chalcedon\n(451 AD)',
    category: 'council',

    description: 'Defined the hypostatic union with the "four fences" — four negative adverbs protecting the mystery.',
    detail: 'The Council of Chalcedon (451 AD) produced the definitive Christological formula: one Person "acknowledged in two natures, without confusion (ἀσυγχύτως), without change (ἀτρέπτως), without division (ἀδιαιρέτως), without separation (ἀχωρίστως)."\n\nChalcedon synthesized the strengths of both the Alexandrian (unity) and Antiochene (distinction) schools while rejecting the excesses of each. It built on Nicaea\'s affirmation of Christ\'s divinity, Ephesus\'s affirmation of personal unity, and added the definitive framework for understanding how the natures relate.',
    assessmentScore: 58,
    connections: ['hypostatic-union', 'ephesus', 'nicaea', 'nestorianism', 'monophysitism']
  },
  {
    id: 'ephesus',
    label: 'Council of Ephesus\n(431 AD)',
    category: 'council',
    description: 'Affirmed Theotokos and the unity of Christ\'s Person against Nestorius.',
    detail: 'The Council of Ephesus (431 AD) affirmed that Mary is rightly called Theotokos (God-bearer) because the Person born of her is the eternal Son of God. This was directed against Nestorius, who preferred "Christotokos" (Christ-bearer).\n\nThe underlying issue was not Marian devotion but Christological unity: if Mary bore only the "human part" of Christ, then Christ is two persons, not one. Ephesus established that there is one personal subject in Christ — the divine Logos — who is the subject of everything predicated of Christ, including birth, suffering, and death.',
    connections: ['theotokos', 'nestorianism', 'chalcedon', 'cyril']
  },
  {
    id: 'nicaea',
    label: 'Council of Nicaea\n(325 AD)',
    category: 'council',
    description: 'Affirmed Christ is homoousios (consubstantial) with the Father — truly God, not a creature.',
    detail: 'The Council of Nicaea (325 AD) addressed the Arian crisis by affirming that the Son is "of one substance" (homoousios) with the Father — not a creature, not a lesser deity, but truly and fully God.\n\nThis established the foundational premise on which all subsequent Christology depends: if the Son is not truly God, then the Incarnation is not God becoming human, and our salvation is not God\'s own work.',
    connections: ['arianism', 'chalcedon']
  },
  {
    id: 'constantinople3',
    label: 'Constantinople III\n(681 AD)',
    category: 'council',
    description: 'Affirmed Christ has two wills (dyothelitism) — divine and human — against Monothelitism.',
    detail: 'The Third Council of Constantinople (681 AD) affirmed that Christ possesses two wills — a divine will and a human will — because will belongs to nature, not to person. This corrected Monothelitism, which taught Christ had only one will.\n\nThe key scriptural anchor is Gethsemane: "Not my will but yours be done" (Luke 22:42). The "my will" is Christ\'s genuine human will; his freely choosing the Father\'s will is the soteriological heart of the Incarnation.',
    connections: ['two-wills', 'hypostatic-union']
  },
  // Key concepts
  {
    id: 'communicatio',
    label: 'Communicatio\nIdiomatum',
    category: 'concept',
    description: 'Properties of either nature can be attributed to the one Person of Christ.',
    detail: 'The communication of idioms (communicatio idiomatum) is the principle that properties of either nature — divine or human — can be truly predicated of the single Person of the Logos.\n\nThus: "God suffered" (human property attributed to divine Person) and "this man created the universe" (divine property attributed to the Person who is also human) are both true statements.\n\nThis principle safeguards the unity of Christ\'s Person. Without it, we would have to split statements about Christ between two subjects — which is Nestorianism.',
    assessmentScore: 78,
    connections: ['hypostatic-union', 'theotokos', 'nestorianism']
  },
  {
    id: 'enhypostasis',
    label: 'Enhypostasis',
    category: 'concept',
    description: 'Christ\'s human nature subsists in the Person of the Logos — personalized, not impersonal.',
    detail: 'Enhypostasis teaches that Christ\'s human nature does not exist as an independent entity but subsists "in" (en-) the hypostasis (person) of the Logos.\n\nThis answers the question: "If Christ\'s human nature has no human person, is his humanity incomplete?" No — because personhood is not a component of nature. A nature is always personalized in some hypostasis. Christ\'s human nature is personalized in the divine hypostasis of the Son.\n\nDeveloped by Leontius of Byzantium and refined by John of Damascus.',
    connections: ['hypostatic-union', 'apollinarianism']
  },
  {
    id: 'two-natures',
    label: 'Two Natures\nDoctrine',
    category: 'doctrine',
    description: 'Christ possesses a complete divine nature and a complete human nature — neither diminished.',
    detail: 'The two natures doctrine affirms that in the Incarnation, the divine Son took on a complete human nature — body, rational soul, human will, human emotions, human intellect — while retaining his complete divine nature.\n\nNeither nature is diminished by the union. The divine nature does not overwhelm the human (contra Monophysitism). The human nature does not lack any essential component (contra Apollinarianism). Both natures are "complete" and "unconfused."',
    connections: ['hypostatic-union', 'apollinarianism', 'monophysitism']
  },
  {
    id: 'two-wills',
    label: 'Dyothelitism\n(Two Wills)',
    category: 'doctrine',
    description: 'Christ has a divine will and a human will, since will belongs to nature, not person.',
    detail: 'Dyothelitism teaches that Christ possesses two wills — one belonging to each nature — because the faculty of will belongs to nature, not to person.\n\nChrist\'s human will always freely chose alignment with the divine will. This free choice is soteriologically essential: it is a genuinely human "yes" to God, spoken by God-made-man, healing our wills that turn away from God.\n\nThe paradigmatic expression is Gethsemane: "Not my will but yours" (Luke 22:42).',
    connections: ['constantinople3', 'hypostatic-union']
  },
  {
    id: 'theotokos',
    label: 'Theotokos\n(God-bearer)',
    category: 'doctrine',
    description: 'Mary is "God-bearer" because the Person she bore is the eternal Son — a Christological title.',
    detail: 'Theotokos (Θεοτόκος, "God-bearer") is the title affirmed for Mary at the Council of Ephesus (431 AD). It is primarily a Christological — not Mariological — title.\n\nThe logic: Mary gave birth to a Person, not a nature. The Person born of Mary is the eternal Son of God. Therefore, Mary is rightly called "God-bearer" — not because she created the divine nature, but because the Person she bore is God.\n\nNestorius\'s alternative "Christotokos" was rejected because it implies Mary bore only the "human component" — fracturing Christ into two persons.',
    connections: ['ephesus', 'communicatio', 'hypostatic-union', 'nestorianism']
  },
  // Heresies
  {
    id: 'arianism',
    label: 'Arianism',
    category: 'heresy',
    description: 'Christ is the greatest creature but not truly God — "there was when he was not."',
    detail: 'Arianism (Arius, c. 256–336): The Son is the first and greatest creature of God, but not truly divine — not "of one substance" with the Father. "There was [a time] when he was not."\n\nCondemnation: Council of Nicaea (325 AD) affirmed the Son is homoousios (consubstantial) with the Father.\n\nWhy it matters: If Christ is not truly God, then God did not become human, and our salvation is the work of a creature — which cannot bridge the infinite gap between Creator and creation.',
    connections: ['nicaea']
  },
  {
    id: 'apollinarianism',
    label: 'Apollinarianism',
    category: 'heresy',
    description: 'The divine Logos replaced Christ\'s human rational soul — "God in a body suit."',
    detail: 'Apollinarianism (Apollinaris of Laodicea, c. 310–390): In the Incarnation, the divine Logos replaced the human rational soul (nous) in Christ. Christ had a human body and animal soul but a divine mind.\n\nCondemnation: Council of Constantinople I (381 AD).\n\nGregory of Nazianzus\'s decisive refutation: "What is not assumed is not healed" (τὸ ἀπρόσληπτον ἀθεράπευτον). If Christ didn\'t have a human mind, the human mind is unredeemed.',
    connections: ['enhypostasis', 'two-natures']
  },
  {
    id: 'nestorianism',
    label: 'Nestorianism',
    category: 'heresy',
    description: 'Christ is two persons (subjects) loosely joined — fracturing the unity of the Incarnation.',
    detail: 'Nestorianism (attributed to Nestorius, Patriarch of Constantinople, d. 451): Christ is best understood as two subjects — a divine Person and a human person — joined in a moral or volitional union rather than a true personal unity.\n\nCondemnation: Council of Ephesus (431 AD), through Cyril of Alexandria\'s Twelve Anathemas.\n\nThe test case: Theotokos. If Mary bore only the "human person," then Christ is two persons. Nestorius preferred "Christotokos," revealing the underlying two-subject Christology.',
    connections: ['ephesus', 'theotokos', 'communicatio', 'chalcedon']
  },
  {
    id: 'monophysitism',
    label: 'Monophysitism',
    category: 'heresy',
    description: 'After the union, Christ has only one (divine) nature — the human nature absorbed or mixed.',
    detail: 'Monophysitism (from monos + physis, "one nature"): After the Incarnation, Christ possesses only one nature — a divine nature that has absorbed or transformed the human nature. Associated with Eutyches.\n\nCondemnation: Council of Chalcedon (451 AD) insisted on "two natures" after the union.\n\nThe danger: If Christ\'s humanity is absorbed into his divinity, then he is not truly human, his suffering is not genuine, and he cannot represent us. The reality of our salvation depends on the reality of his human experience.',
    connections: ['chalcedon', 'two-natures']
  },
  // Key person
  {
    id: 'cyril',
    label: 'Cyril of\nAlexandria',
    category: 'person',
    description: 'Champion of Christ\'s personal unity — "one incarnate nature of God the Word."',
    detail: 'Cyril of Alexandria (c. 376–444) was the chief theological architect of Ephesus and the most influential Christologist of the patristic era.\n\nHis formula — "one incarnate nature of God the Word" (mia physis tou theou logou sesarkomene) — emphasized the unity of Christ\'s Person. While Chalcedon would later clarify "two natures," Cyril\'s insistence on personal unity shaped all subsequent orthodox Christology.\n\nHis key contribution: it is the divine Logos who is the subject of Christ\'s human experiences, including birth, suffering, and death.',
    connections: ['ephesus', 'nestorianism']
  }
];

const connections: Connection[] = [
  { from: 'hypostatic-union', to: 'chalcedon', label: 'defined at', type: 'affirms' },
  { from: 'hypostatic-union', to: 'communicatio', label: 'implies', type: 'develops' },
  { from: 'hypostatic-union', to: 'enhypostasis', label: 'explained by', type: 'develops' },
  { from: 'hypostatic-union', to: 'two-natures', label: 'presupposes', type: 'affirms' },
  { from: 'hypostatic-union', to: 'theotokos', label: 'grounds', type: 'supports' },
  { from: 'chalcedon', to: 'ephesus', label: 'builds on', type: 'develops' },
  { from: 'chalcedon', to: 'nicaea', label: 'builds on', type: 'develops' },
  { from: 'chalcedon', to: 'nestorianism', label: 'corrects', type: 'corrects' },
  { from: 'chalcedon', to: 'monophysitism', label: 'corrects', type: 'corrects' },
  { from: 'ephesus', to: 'theotokos', label: 'affirms', type: 'affirms' },
  { from: 'ephesus', to: 'nestorianism', label: 'condemns', type: 'opposes' },
  { from: 'nicaea', to: 'arianism', label: 'condemns', type: 'opposes' },
  { from: 'constantinople3', to: 'two-wills', label: 'defines', type: 'affirms' },
  { from: 'two-wills', to: 'hypostatic-union', label: 'extends', type: 'develops' },
  { from: 'communicatio', to: 'nestorianism', label: 'refutes', type: 'opposes' },
  { from: 'communicatio', to: 'theotokos', label: 'explains', type: 'supports' },
  { from: 'enhypostasis', to: 'apollinarianism', label: 'answers', type: 'corrects' },
  { from: 'two-natures', to: 'apollinarianism', label: 'refutes', type: 'opposes' },
  { from: 'two-natures', to: 'monophysitism', label: 'refutes', type: 'opposes' },
  { from: 'cyril', to: 'ephesus', label: 'architect of', type: 'affirms' },
  { from: 'cyril', to: 'nestorianism', label: 'opposed', type: 'opposes' },
];

// Compute layout with dagre
function computeLayout(data: ConceptNodeData[], conns: Connection[]): ConceptNode[] {
  const g = new dagre.graphlib.Graph();
  g.setGraph({
    rankdir: 'TB',
    nodesep: 80,
    ranksep: 100,
    edgesep: 40,
    marginx: 60,
    marginy: 60,
  });
  g.setDefaultEdgeLabel(() => ({}));

  data.forEach(node => {
    const lines = node.label.split('\n');
    const width = Math.max(...lines.map(l => l.length)) * 9 + 40;
    const height = lines.length * 16 + 28;
    g.setNode(node.id, { width, height });
  });

  conns.forEach(conn => {
    g.setEdge(conn.from, conn.to);
  });

  dagre.layout(g);

  return data.map(node => {
    const dagreNode = g.node(node.id);
    return { ...node, x: dagreNode.x, y: dagreNode.y };
  });
}

export default function AIConceptMap() {
  const navigate = useNavigate();
  const nodes = useMemo(() => computeLayout(nodeData, connections), []);
  const [selectedNode, setSelectedNode] = useState<ConceptNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.75);
  const [pan, setPan] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  const getCategoryStyle = (cat: string) => {
    switch (cat) {
      case 'doctrine': return { fill: '#3b82f6', stroke: '#1d4ed8', text: '#ffffff', badge: 'bg-blue-100 text-blue-800' };
      case 'heresy': return { fill: '#ef4444', stroke: '#b91c1c', text: '#ffffff', badge: 'bg-red-100 text-red-800' };
      case 'council': return { fill: '#8b5cf6', stroke: '#6d28d9', text: '#ffffff', badge: 'bg-purple-100 text-purple-800' };
      case 'person': return { fill: '#f59e0b', stroke: '#d97706', text: '#ffffff', badge: 'bg-amber-100 text-amber-800' };
      case 'scripture': return { fill: '#10b981', stroke: '#059669', text: '#ffffff', badge: 'bg-emerald-100 text-emerald-800' };
      case 'concept': return { fill: '#06b6d4', stroke: '#0891b2', text: '#ffffff', badge: 'bg-cyan-100 text-cyan-800' };
      default: return { fill: '#64748b', stroke: '#475569', text: '#ffffff', badge: 'bg-slate-100 text-slate-800' };
    }
  };

  const getConnectionStyle = (type: string) => {
    switch (type) {
      case 'affirms': return '#22c55e';
      case 'corrects': return '#f59e0b';
      case 'develops': return '#3b82f6';
      case 'opposes': return '#ef4444';
      case 'supports': return '#8b5cf6';
      default: return '#94a3b8';
    }
  };

  const isNodeHighlighted = (nodeId: string) => {
    if (!hoveredNode && !selectedNode) return true;
    const activeId = hoveredNode || selectedNode?.id;
    if (nodeId === activeId) return true;
    return connections.some(c =>
      (c.from === activeId && c.to === nodeId) ||
      (c.to === activeId && c.from === nodeId)
    );
  };

  const isConnectionHighlighted = (conn: Connection) => {
    if (!hoveredNode && !selectedNode) return true;
    const activeId = hoveredNode || selectedNode?.id;
    return conn.from === activeId || conn.to === activeId;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === svgRef.current || (e.target as Element).tagName === 'rect') {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-growth-plan')}>
                <Home className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Network className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Concept Map Explorer</h1>
                  <p className="text-sm text-slate-600">Christology — Doctrinal Relationships</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <Button variant="ghost" size="sm" onClick={() => setZoom(z => Math.max(0.4, z - 0.1))} className="h-8 w-8 p-0">
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="text-xs font-mono w-12 text-center">{Math.round(zoom * 100)}%</span>
                <Button variant="ghost" size="sm" onClick={() => setZoom(z => Math.min(1.5, z + 0.1))} className="h-8 w-8 p-0">
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => { setZoom(0.85); setPan({ x: 0, y: 0 }); }} className="h-8 w-8 p-0">
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
              <Badge className="bg-cyan-100 text-cyan-800 border-cyan-300 px-3 py-1">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Generated
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="flex" style={{ height: 'calc(100vh - 73px)' }}>
        {/* Map Area */}
        <div className="flex-1 relative overflow-hidden bg-slate-50">
          {/* Legend */}
          <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur rounded-lg border shadow-sm p-3">
            <p className="text-xs font-semibold text-slate-600 mb-2">Legend</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {[
                { cat: 'doctrine', label: 'Doctrine' },
                { cat: 'heresy', label: 'Heresy' },
                { cat: 'council', label: 'Council' },
                { cat: 'concept', label: 'Concept' },
                { cat: 'person', label: 'Person' },
              ].map(({ cat, label }) => (
                <div key={cat} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getCategoryStyle(cat).fill }} />
                  <span className="text-xs text-slate-600">{label}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-2 pt-2">
              <p className="text-xs font-semibold text-slate-600 mb-1">Connections</p>
              <div className="space-y-0.5">
                {['affirms', 'develops', 'corrects', 'opposes', 'supports'].map(type => (
                  <div key={type} className="flex items-center gap-1.5">
                    <div className="w-4 h-0.5 rounded" style={{ backgroundColor: getConnectionStyle(type) }} />
                    <span className="text-[10px] text-slate-500 capitalize">{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <svg
            ref={svgRef}
            width="100%"
            height="100%"
            className={`${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <rect width="100%" height="100%" fill="transparent" />
            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              {/* Grid pattern */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="2000" height="1200" fill="url(#grid)" />

              {/* Connections */}
              {connections.map((conn, idx) => {
                const fromNode = nodes.find(n => n.id === conn.from);
                const toNode = nodes.find(n => n.id === conn.to);
                if (!fromNode || !toNode) return null;

                const highlighted = isConnectionHighlighted(conn);
                const midX = (fromNode.x + toNode.x) / 2;
                const midY = (fromNode.y + toNode.y) / 2;
                // Slight curve offset
                const dx = toNode.x - fromNode.x;
                const dy = toNode.y - fromNode.y;
                const cx = midX + dy * 0.1;
                const cy = midY - dx * 0.1;

                return (
                  <g key={idx} opacity={highlighted ? 1 : 0.15}>
                    <path
                      d={`M ${fromNode.x} ${fromNode.y} Q ${cx} ${cy} ${toNode.x} ${toNode.y}`}
                      fill="none"
                      stroke={getConnectionStyle(conn.type)}
                      strokeWidth={highlighted ? 2 : 1}
                      strokeDasharray={conn.type === 'opposes' ? '6,4' : 'none'}
                    />
                    {highlighted && (
                      <text
                        x={cx}
                        y={cy - 6}
                        textAnchor="middle"
                        fill={getConnectionStyle(conn.type)}
                        fontSize="9"
                        fontWeight="600"
                        className="pointer-events-none"
                      >
                        {conn.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const style = getCategoryStyle(node.category);
                const highlighted = isNodeHighlighted(node.id);
                const isSelected = selectedNode?.id === node.id;
                const isHovered = hoveredNode === node.id;
                const lines = node.label.split('\n');
                const width = Math.max(...lines.map(l => l.length)) * 8 + 30;
                const height = lines.length * 16 + 20;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    opacity={highlighted ? 1 : 0.25}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={(e) => { e.stopPropagation(); setSelectedNode(node); }}
                  >
                    {/* Shadow */}
                    <rect
                      x={-width / 2 + 2}
                      y={-height / 2 + 2}
                      width={width}
                      height={height}
                      rx={8}
                      fill="rgba(0,0,0,0.1)"
                    />
                    {/* Background */}
                    <rect
                      x={-width / 2}
                      y={-height / 2}
                      width={width}
                      height={height}
                      rx={8}
                      fill={style.fill}
                      stroke={isSelected ? '#ffffff' : style.stroke}
                      strokeWidth={isSelected || isHovered ? 3 : 1.5}
                    />
                    {/* Assessment score indicator */}
                    {node.assessmentScore !== undefined && (
                      <circle
                        cx={width / 2 - 4}
                        cy={-height / 2 + 4}
                        r={10}
                        fill={node.assessmentScore >= 75 ? '#22c55e' : node.assessmentScore >= 60 ? '#f59e0b' : '#ef4444'}
                        stroke="white"
                        strokeWidth={1.5}
                      />
                    )}
                    {node.assessmentScore !== undefined && (
                      <text
                        x={width / 2 - 4}
                        y={-height / 2 + 8}
                        textAnchor="middle"
                        fill="white"
                        fontSize="8"
                        fontWeight="700"
                      >
                        {node.assessmentScore}
                      </text>
                    )}
                    {/* Label */}
                    {lines.map((line, i) => (
                      <text
                        key={i}
                        x={0}
                        y={-height / 2 + 18 + i * 16}
                        textAnchor="middle"
                        fill={style.text}
                        fontSize="11"
                        fontWeight="600"
                        className="pointer-events-none select-none"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Detail Panel */}
        <div className="w-[380px] bg-white border-l-2 overflow-y-auto">
          {selectedNode ? (
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <Badge className={getCategoryStyle(selectedNode.category).badge}>
                  {selectedNode.category}
                </Badge>
                <Button variant="ghost" size="sm" onClick={() => setSelectedNode(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <h2 className="text-xl font-bold text-slate-900 mb-2">{selectedNode.label.replace('\n', ' ')}</h2>
              <p className="text-sm text-slate-600 mb-4">{selectedNode.description}</p>

              {selectedNode.assessmentScore !== undefined && (
                <div className={`p-3 rounded-lg border mb-4 ${
                  selectedNode.assessmentScore >= 75 ? 'bg-green-50 border-green-200' :
                  selectedNode.assessmentScore >= 60 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-slate-600">Your Assessment Score</span>
                    <span className={`text-lg font-bold ${
                      selectedNode.assessmentScore >= 75 ? 'text-green-600' :
                      selectedNode.assessmentScore >= 60 ? 'text-amber-600' : 'text-red-600'
                    }`}>{selectedNode.assessmentScore}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full">
                    <div
                      className={`h-full rounded-full ${
                        selectedNode.assessmentScore >= 75 ? 'bg-green-500' :
                        selectedNode.assessmentScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${selectedNode.assessmentScore}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="border-t pt-4 mb-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Detailed Explanation</p>
                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {selectedNode.detail}
                </div>
              </div>

              {/* Connected Concepts */}
              <div className="border-t pt-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Connected Concepts</p>
                <div className="space-y-2">
                  {connections
                    .filter(c => c.from === selectedNode.id || c.to === selectedNode.id)
                    .map((conn, idx) => {
                      const otherId = conn.from === selectedNode.id ? conn.to : conn.from;
                      const otherNode = nodes.find(n => n.id === otherId);
                      if (!otherNode) return null;
                      const direction = conn.from === selectedNode.id ? '→' : '←';
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                          onClick={() => setSelectedNode(otherNode)}
                        >
                          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: getCategoryStyle(otherNode.category).fill }} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-800 truncate">{otherNode.label.replace('\n', ' ')}</p>
                            <p className="text-xs text-slate-500">
                              {direction} {conn.label}
                              <span className="ml-2 px-1.5 py-0.5 rounded text-[10px]" style={{ backgroundColor: getConnectionStyle(conn.type) + '20', color: getConnectionStyle(conn.type) }}>
                                {conn.type}
                              </span>
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-5">
              <div className="text-center pt-12">
                <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Info className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Explore the Map</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Click any node to view its full explanation, assessment scores, and connections to other concepts.
                </p>

                <div className="text-left space-y-4">
                  <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-cyan-800 mb-1">
                      <Target className="h-3 w-3 inline mr-1" />
                      Assessment-Linked
                    </p>
                    <p className="text-xs text-cyan-700">
                      Nodes with score badges show your performance on that topic. Amber/red scores highlight areas for focused study.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-slate-700 mb-1">
                      <Layers className="h-3 w-3 inline mr-1" />
                      Map Overview
                    </p>
                    <div className="space-y-1 text-xs text-slate-600">
                      <p>{nodes.filter(n => n.category === 'doctrine').length} doctrines</p>
                      <p>{nodes.filter(n => n.category === 'heresy').length} heresies</p>
                      <p>{nodes.filter(n => n.category === 'council').length} councils</p>
                      <p>{nodes.filter(n => n.category === 'concept').length} concepts</p>
                      <p>{connections.length} relationships</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-slate-700 mb-1">
                      <GitBranch className="h-3 w-3 inline mr-1" />
                      Navigation Tips
                    </p>
                    <ul className="space-y-1 text-xs text-slate-600">
                      <li>• Hover to highlight connections</li>
                      <li>• Click nodes for details</li>
                      <li>• Drag to pan the map</li>
                      <li>• Zoom with controls above</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Button variant="outline" className="w-full text-sm" onClick={() => navigate('/student-growth-plan')}>
                  <Home className="h-4 w-4 mr-2" />
                  Back to Growth Plan
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
