import { useState } from "react";
import { Button } from "@/components/library";
import { Typography } from "@/components/library";
import { Icon } from "@/components/library";
import { FloatButton } from "@/components/library";
import { Grid } from "@/components/library";
import { Flex } from "@/components/library";
import { Divider } from "@/components/library";
import { Space } from "@/components/library";
import { Layout } from "@/components/library";
import { Splitter } from "@/components/library";
import "./home.css";

const categories = [
  { id: "all", name: "All Components", count: 70 },
  { id: "general", name: "General", count: 4 },
  { id: "layout", name: "Layout", count: 6 },
  { id: "navigation", name: "Navigation", count: 7 },
  { id: "data-entry", name: "Data Entry", count: 18 },
  { id: "data-display", name: "Data Display", count: 20 },
  { id: "feedback", name: "Feedback", count: 11 },
];

interface ComponentCardProps {
  title: string;
  description: string;
  status: "implemented" | "coming-soon";
  children: React.ReactNode;
}

function ComponentCard({ title, description, status, children }: ComponentCardProps) {
  return (
    <div className="component-card">
      <div className="component-card-header">
        <h3 className="component-card-title">
          {title}
        </h3>
        <span className={`component-card-status ${status === "implemented" ? "implemented" : "coming-soon"}`}>
          {status === "implemented" ? "✓ Implemented" : "Coming Soon"}
        </span>
      </div>
      <p className="component-card-description">
        {description}
      </p>
      <div className="component-card-examples">
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-content">
            <div className="header-left">
              <div className="header-brand">
                <div className="header-logo">
                  <Icon name="cube" />
                </div>
                <div>
                  <h1 className="header-title">
                    React Component Library
                  </h1>
                  <p className="header-subtitle">
                    70+ Production-Ready Components
                  </p>
                </div>
              </div>
            </div>
            <div className="header-actions">
              <Button variant="outline" leftIcon={<Icon name="github" />}>
                GitHub
              </Button>
              <Button variant="primary" leftIcon={<Icon name="download" />}>
                Install
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="navigation">
        <div className="navigation-container">
          <div className="navigation-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`navigation-tab ${
                  activeCategory === category.id ? "active" : ""
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="main-content">
        {/* Overview Stats */}
        <div className="stats-grid">
          <div className="stats-card">
            <div className="stats-content">
              <div className="stats-icon primary">
                <Icon name="puzzle-piece" />
              </div>
              <div>
                <div className="stats-number">70+</div>
                <div className="stats-label">Components</div>
              </div>
            </div>
          </div>
          <div className="stats-card">
            <div className="stats-content">
              <div className="stats-icon blue">
                <Icon name="code" />
              </div>
              <div>
                <div className="stats-number">TypeScript</div>
                <div className="stats-label">Full Support</div>
              </div>
            </div>
          </div>
          <div className="stats-card">
            <div className="stats-content">
              <div className="stats-icon purple">
                <Icon name="mobile-alt" />
              </div>
              <div>
                <div className="stats-number">Responsive</div>
                <div className="stats-label">All Devices</div>
              </div>
            </div>
          </div>
          <div className="stats-card">
            <div className="stats-content">
              <div className="stats-icon green">
                <Icon name="universal-access" />
              </div>
              <div>
                <div className="stats-number">A11y</div>
                <div className="stats-label">Accessible</div>
              </div>
            </div>
          </div>
        </div>

        {/* General Components Section */}
        <section className="getting-started">
          <div className="section-header">
            <h2 className="section-title">General Components</h2>
            <span className="section-badge badge">4 Components</span>
          </div>
          
          <div className="component-grid">
            {/* Button Component */}
            <ComponentCard
              title="Button"
              description="Versatile button component with multiple variants, sizes, and states."
              status="implemented"
            >
              <div className="button-examples">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="button-examples">
                <Button variant="primary" isLoading>
                  Loading
                </Button>
                <Button variant="primary" leftIcon={<Icon name="plus" />}>
                  With Icon
                </Button>
              </div>
            </ComponentCard>

            {/* Typography Component */}
            <ComponentCard
              title="Typography"
              description="Consistent text styling with multiple sizes and weights."
              status="implemented"
            >
              <div className="typography-examples">
                <div className="typography-h1">Heading 1</div>
                <div className="typography-h2">Heading 2</div>
                <div className="typography-h3">Heading 3</div>
                <div className="typography-body">Body text with consistent styling</div>
                <div className="typography-caption">Small text for captions</div>
              </div>
            </ComponentCard>

            {/* Icon Component */}
            <ComponentCard
              title="Icon"
              description="Comprehensive icon library with consistent sizing."
              status="implemented"
            >
              <div className="icon-examples">
                <i className="fas fa-home"></i>
                <i className="fas fa-user"></i>
                <i className="fas fa-cog"></i>
                <i className="fas fa-heart text-red"></i>
                <i className="fas fa-star text-yellow"></i>
                <i className="fas fa-check text-green"></i>
              </div>
            </ComponentCard>

            {/* FloatButton Component */}
            <ComponentCard
              title="FloatButton"
              description="Floating action button for quick actions."
              status="implemented"
            >
              <div className="float-button-demo">
                <FloatButton
                  icon={<Icon name="plus" />}
                  onClick={() => alert("FloatButton clicked!")}
                />
              </div>
            </ComponentCard>
          </div>
        </section>

        {/* Layout Components Section */}
        <section className="getting-started">
          <div className="section-header">
            <h2 className="section-title">Layout Components</h2>
            <span className="section-badge badge">6 Components</span>
          </div>
          
          <div className="component-grid three-cols">
            {/* Grid Component */}
            <ComponentCard
              title="Grid"
              description="Responsive grid system for layouts."
              status="implemented"
            >
              <div className="grid-demo">
                <div className="grid-demo-item"></div>
                <div className="grid-demo-item"></div>
                <div className="grid-demo-item"></div>
                <div className="grid-demo-item span-2"></div>
                <div className="grid-demo-item"></div>
              </div>
            </ComponentCard>

            {/* Flex Component */}
            <ComponentCard
              title="Flex"
              description="Flexible layout component."
              status="implemented"
            >
              <div className="flex-demo">
                <div className="flex-demo-item small"></div>
                <div className="flex-demo-item large"></div>
                <div className="flex-demo-item small"></div>
              </div>
            </ComponentCard>

            {/* Divider Component */}
            <ComponentCard
              title="Divider"
              description="Visual separator between content."
              status="implemented"
            >
              <div className="divider-demo">
                <div className="divider-demo-text">Content above</div>
                <Divider />
                <div className="divider-demo-text">Content below</div>
              </div>
            </ComponentCard>

            {/* Space Component */}
            <ComponentCard
              title="Space"
              description="Consistent spacing between elements."
              status="implemented"
            >
              <div className="space-demo">
                <div className="space-demo-item"></div>
                <div className="space-demo-item"></div>
                <div className="space-demo-item"></div>
              </div>
            </ComponentCard>

            {/* Layout Component */}
            <ComponentCard
              title="Layout"
              description="Application layout structure."
              status="implemented"
            >
              <div className="layout-demo">
                <div className="layout-demo-header">Header</div>
                <div className="layout-demo-content">
                  <div className="layout-demo-sidebar">Sidebar</div>
                  <div className="layout-demo-main">Content</div>
                </div>
              </div>
            </ComponentCard>

            {/* Splitter Component */}
            <ComponentCard
              title="Splitter"
              description="Resizable split panels."
              status="implemented"
            >
              <div className="splitter-demo">
                <div className="splitter-panel-1">Panel 1</div>
                <div className="splitter-panel-2">Panel 2</div>
              </div>
            </ComponentCard>
          </div>
        </section>

        {/* Getting Started Section */}
        <section className="getting-started">
          <div className="getting-started-card">
            <h2 className="getting-started-title">Getting Started</h2>
            
            <div className="getting-started-grid">
              <div className="getting-started-section">
                <h3>Installation</h3>
                <div className="code-block">
                  <code>npm install @your-org/react-components</code>
                </div>
                <div className="code-block" style={{marginTop: '1rem'}}>
                  <code>
                    <span className="blue">import</span>{" "}
                    <span className="white">{"{ Button, Input, Card }"}</span>{" "}
                    <span className="blue">from</span>{" "}
                    <span style={{color: 'rgb(245, 158, 11)'}}>'@your-org/react-components'</span>
                  </code>
                </div>
              </div>
              
              <div className="getting-started-section">
                <h3>Features</h3>
                <ul className="features-list">
                  <li>Full TypeScript support</li>
                  <li>CSS Modules for scoped styling</li>
                  <li>Responsive design system</li>
                  <li>Accessibility (WCAG 2.1)</li>
                  <li>Customizable theming</li>
                  <li>Tree-shakable imports</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
