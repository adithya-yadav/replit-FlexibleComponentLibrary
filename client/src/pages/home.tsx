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
    <div className="component-card bg-white rounded-lg border border-gray-200 p-6 transition-all duration-200 hover:transform hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <Typography variant="h3" className="text-lg font-semibold text-gray-900">
          {title}
        </Typography>
        <span className={`text-sm ${status === "implemented" ? "text-gray-500" : "text-primary"}`}>
          {status === "implemented" ? "✓ Implemented" : "Coming Soon"}
        </span>
      </div>
      <Typography variant="body2" className="text-sm text-gray-600 mb-4">
        {description}
      </Typography>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="bg-gray-50 font-sans min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="cube" className="text-white text-sm" />
                </div>
                <div>
                  <Typography variant="h1" className="text-xl font-bold text-gray-900">
                    React Component Library
                  </Typography>
                  <Typography variant="caption" className="text-sm text-gray-500">
                    70+ Production-Ready Components
                  </Typography>
                </div>
              </div>
            </div>
            <Space size="md">
              <Button variant="outline" leftIcon={<Icon name="github" />}>
                GitHub
              </Button>
              <Button variant="primary" leftIcon={<Icon name="download" />}>
                Install
              </Button>
            </Space>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeCategory === category.id
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="mb-8">
          <Grid cols={4} gap="md">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <Flex align="center">
                <div className="p-2 bg-primary-light rounded-lg">
                  <Icon name="puzzle-piece" className="text-primary" />
                </div>
                <div className="ml-4">
                  <Typography variant="h2" className="text-2xl font-bold text-gray-900">
                    70+
                  </Typography>
                  <Typography variant="caption" className="text-sm text-gray-500">
                    Components
                  </Typography>
                </div>
              </Flex>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <Flex align="center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Icon name="code" className="text-blue-600" />
                </div>
                <div className="ml-4">
                  <Typography variant="h2" className="text-2xl font-bold text-gray-900">
                    TypeScript
                  </Typography>
                  <Typography variant="caption" className="text-sm text-gray-500">
                    Full Support
                  </Typography>
                </div>
              </Flex>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <Flex align="center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Icon name="mobile-alt" className="text-purple-600" />
                </div>
                <div className="ml-4">
                  <Typography variant="h2" className="text-2xl font-bold text-gray-900">
                    Responsive
                  </Typography>
                  <Typography variant="caption" className="text-sm text-gray-500">
                    All Devices
                  </Typography>
                </div>
              </Flex>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <Flex align="center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Icon name="universal-access" className="text-green-600" />
                </div>
                <div className="ml-4">
                  <Typography variant="h2" className="text-2xl font-bold text-gray-900">
                    A11y
                  </Typography>
                  <Typography variant="caption" className="text-sm text-gray-500">
                    Accessible
                  </Typography>
                </div>
              </Flex>
            </div>
          </Grid>
        </div>

        {/* General Components Section */}
        <section className="mb-12">
          <Flex align="center" className="mb-6">
            <Typography variant="h2" className="text-2xl font-bold text-gray-900">
              General Components
            </Typography>
            <span className="ml-3 badge">4 Components</span>
          </Flex>
          
          <Grid cols={2} gap="md">
            {/* Button Component */}
            <ComponentCard
              title="Button"
              description="Versatile button component with multiple variants, sizes, and states."
              status="implemented"
            >
              <Space size="sm" wrap>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </Space>
              <Space size="sm" align="center">
                <Button variant="primary" isLoading>
                  Loading
                </Button>
                <Button variant="primary" leftIcon={<Icon name="plus" />}>
                  With Icon
                </Button>
              </Space>
            </ComponentCard>

            {/* Typography Component */}
            <ComponentCard
              title="Typography"
              description="Consistent text styling with multiple sizes and weights."
              status="implemented"
            >
              <div className="space-y-2">
                <Typography variant="h1" className="text-3xl font-bold text-gray-900">
                  Heading 1
                </Typography>
                <Typography variant="h2" className="text-2xl font-semibold text-gray-800">
                  Heading 2
                </Typography>
                <Typography variant="h3" className="text-xl font-medium text-gray-700">
                  Heading 3
                </Typography>
                <Typography variant="body1" className="text-base text-gray-600">
                  Body text with consistent styling
                </Typography>
                <Typography variant="caption" className="text-sm text-gray-500">
                  Small text for captions
                </Typography>
              </div>
            </ComponentCard>

            {/* Icon Component */}
            <ComponentCard
              title="Icon"
              description="Comprehensive icon library with consistent sizing."
              status="implemented"
            >
              <Flex gap="md" wrap>
                <Icon name="home" className="text-2xl text-gray-600" />
                <Icon name="user" className="text-2xl text-gray-600" />
                <Icon name="settings" className="text-2xl text-gray-600" />
                <Icon name="heart" className="text-2xl text-red-500" />
                <Icon name="star" className="text-2xl text-yellow-500" />
                <Icon name="check" className="text-2xl text-green-500" />
              </Flex>
            </ComponentCard>

            {/* FloatButton Component */}
            <ComponentCard
              title="FloatButton"
              description="Floating action button for quick actions."
              status="implemented"
            >
              <div className="relative h-24 bg-gray-50 rounded border">
                <FloatButton
                  icon={<Icon name="plus" />}
                  onClick={() => alert("FloatButton clicked!")}
                />
              </div>
            </ComponentCard>
          </Grid>
        </section>

        {/* Layout Components Section */}
        <section className="mb-12">
          <Flex align="center" className="mb-6">
            <Typography variant="h2" className="text-2xl font-bold text-gray-900">
              Layout Components
            </Typography>
            <span className="ml-3 badge">6 Components</span>
          </Flex>
          
          <Grid cols={3} gap="md">
            {/* Grid Component */}
            <ComponentCard
              title="Grid"
              description="Responsive grid system for layouts."
              status="implemented"
            >
              <Grid cols={3} gap="sm">
                <div className="h-8 bg-primary-light rounded"></div>
                <div className="h-8 bg-primary-light rounded"></div>
                <div className="h-8 bg-primary-light rounded"></div>
                <div className="h-8 bg-primary-light rounded col-span-2"></div>
                <div className="h-8 bg-primary-light rounded"></div>
              </Grid>
            </ComponentCard>

            {/* Flex Component */}
            <ComponentCard
              title="Flex"
              description="Flexible layout component."
              status="implemented"
            >
              <Flex gap="sm" justify="between">
                <div className="h-8 w-8 bg-primary-light rounded"></div>
                <div className="h-8 flex-1 bg-primary-light rounded"></div>
                <div className="h-8 w-8 bg-primary-light rounded"></div>
              </Flex>
            </ComponentCard>

            {/* Divider Component */}
            <ComponentCard
              title="Divider"
              description="Visual separator between content."
              status="implemented"
            >
              <div className="space-y-4">
                <Typography variant="body2" className="text-sm text-gray-600">
                  Content above
                </Typography>
                <Divider />
                <Typography variant="body2" className="text-sm text-gray-600">
                  Content below
                </Typography>
              </div>
            </ComponentCard>

            {/* Space Component */}
            <ComponentCard
              title="Space"
              description="Consistent spacing between elements."
              status="implemented"
            >
              <Space align="center" size="md">
                <div className="w-8 h-8 bg-primary rounded"></div>
                <div className="w-8 h-8 bg-primary rounded"></div>
                <div className="w-8 h-8 bg-primary rounded"></div>
              </Space>
            </ComponentCard>

            {/* Layout Component */}
            <ComponentCard
              title="Layout"
              description="Application layout structure."
              status="implemented"
            >
              <div className="border border-gray-200 rounded text-xs">
                <Layout>
                  <Layout.Header className="bg-gray-100 p-2 border-b text-center">
                    Header
                  </Layout.Header>
                  <Layout.Content className="flex">
                    <Layout.Sider className="bg-gray-50 p-2 w-1/4 border-r">
                      Sidebar
                    </Layout.Sider>
                    <Layout.Content className="p-2 flex-1">
                      Content
                    </Layout.Content>
                  </Layout.Content>
                </Layout>
              </div>
            </ComponentCard>

            {/* Splitter Component */}
            <ComponentCard
              title="Splitter"
              description="Resizable split panels."
              status="implemented"
            >
              <Splitter className="h-16 border border-gray-200 rounded">
                <Splitter.Panel className="bg-primary-light flex items-center justify-center text-sm">
                  Panel 1
                </Splitter.Panel>
                <Splitter.Panel className="bg-gray-50 flex items-center justify-center text-sm">
                  Panel 2
                </Splitter.Panel>
              </Splitter>
            </ComponentCard>
          </Grid>
        </section>

        {/* Getting Started Section */}
        <section className="mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <Typography variant="h2" className="text-2xl font-bold text-gray-900 mb-6">
              Getting Started
            </Typography>
            
            <Grid cols={2} gap="lg">
              <div>
                <Typography variant="h3" className="text-lg font-semibold text-gray-900 mb-4">
                  Installation
                </Typography>
                <div className="bg-gray-900 rounded-lg p-4 text-sm">
                  <code className="text-green-400">npm install @your-org/react-components</code>
                </div>
                <div className="mt-4 bg-gray-900 rounded-lg p-4 text-sm">
                  <code>
                    <span className="text-blue-400">import</span>{" "}
                    <span className="text-white">{"{ Button, Input, Card }"}</span>{" "}
                    <span className="text-blue-400">from</span>{" "}
                    <span className="text-yellow-400">'@your-org/react-components'</span>
                  </code>
                </div>
              </div>
              
              <div>
                <Typography variant="h3" className="text-lg font-semibold text-gray-900 mb-4">
                  Features
                </Typography>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <Icon name="check" className="text-green-500 mr-2" />
                    Full TypeScript support
                  </li>
                  <li className="flex items-center">
                    <Icon name="check" className="text-green-500 mr-2" />
                    CSS Modules for scoped styling
                  </li>
                  <li className="flex items-center">
                    <Icon name="check" className="text-green-500 mr-2" />
                    Responsive design system
                  </li>
                  <li className="flex items-center">
                    <Icon name="check" className="text-green-500 mr-2" />
                    Accessibility (WCAG 2.1)
                  </li>
                  <li className="flex items-center">
                    <Icon name="check" className="text-green-500 mr-2" />
                    Customizable theming
                  </li>
                  <li className="flex items-center">
                    <Icon name="check" className="text-green-500 mr-2" />
                    Tree-shakable imports
                  </li>
                </ul>
              </div>
            </Grid>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Grid cols={4} gap="lg">
            <div>
              <Flex align="center" className="mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="cube" className="text-white text-sm" />
                </div>
                <span className="ml-3 font-bold text-gray-900">React Components</span>
              </Flex>
              <Typography variant="body2" className="text-sm text-gray-600">
                A comprehensive library of 70+ production-ready React components.
              </Typography>
            </div>
            <div>
              <Typography variant="h4" className="font-semibold text-gray-900 mb-3">
                Documentation
              </Typography>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">Getting Started</a></li>
                <li><a href="#" className="hover:text-primary">Components</a></li>
                <li><a href="#" className="hover:text-primary">Themes</a></li>
                <li><a href="#" className="hover:text-primary">Examples</a></li>
              </ul>
            </div>
            <div>
              <Typography variant="h4" className="font-semibold text-gray-900 mb-3">
                Community
              </Typography>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">GitHub</a></li>
                <li><a href="#" className="hover:text-primary">Discord</a></li>
                <li><a href="#" className="hover:text-primary">Twitter</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
              </ul>
            </div>
            <div>
              <Typography variant="h4" className="font-semibold text-gray-900 mb-3">
                Support
              </Typography>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">Issues</a></li>
                <li><a href="#" className="hover:text-primary">Discussions</a></li>
                <li><a href="#" className="hover:text-primary">Contributing</a></li>
                <li><a href="#" className="hover:text-primary">Changelog</a></li>
              </ul>
            </div>
          </Grid>
          <Divider className="my-8" />
          <div className="text-center text-sm text-gray-500">
            <Typography variant="caption">
              © 2023 React Component Library. MIT License.
            </Typography>
          </div>
        </div>
      </footer>
      
      {/* FloatButton for demo */}
      <FloatButton
        icon={<Icon name="plus" />}
        onClick={() => alert("Add new component!")}
        className="fixed bottom-4 right-4"
      />
    </div>
  );
}
