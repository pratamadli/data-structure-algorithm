import {
  createElement, Search, Compass, ChevronRight, ChevronLeft, Check, CircleCheck,
  Moon, Sun, List, ArrowRight, ArrowLeft, RotateCcw, Copy, Clock3, PanelLeft,
  BookOpen, MousePointerClick, Crosshair, X, Boxes, Layers, Network, GitBranch,
  ChartNoAxesColumn, Rows3, ListOrdered, Braces, Type, Hash, Binary, Waypoints,
  ListChecks, Split, LayoutGrid, Route, Blocks, Workflow, Circle
} from 'lucide'

const icons = {
  Search, Compass, ChevronRight, ChevronLeft, Check, CircleCheck, Moon, Sun,
  List, ArrowRight, ArrowLeft, RotateCcw, Copy, Clock3, PanelLeft, BookOpen,
  MousePointerClick, Crosshair, X, Boxes, Layers, Network, GitBranch,
  ChartNoAxesColumn, Rows3, ListOrdered, Braces, Type, Hash, Binary, Waypoints,
  ListChecks, Split, LayoutGrid, Route, Blocks, Workflow, Circle
}

export function icon(name) {
  const svg = createElement(icons[name])
  svg.setAttribute('aria-hidden', 'true')
  return svg.outerHTML
}
